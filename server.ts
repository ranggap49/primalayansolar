import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import {
  DEFAULT_ADMIN_PASSWORD_HASH,
  DEFAULT_ADMIN_USERNAME,
  extractBearerToken,
  hashAdminPassword,
  signAdminBearerToken,
  validateAdminPasswordStrength,
  validateAdminUsername,
  verifyAdminBearerToken,
  verifyAdminPasswordHash,
  verifyAdminUsernameMatch,
  verifyPlainPasswordConstantTime
} from './src/utils/adminAuthHelper.ts';
import {
  buildDirectContactEmailMessage,
  resolveOfficialRecipient,
  validateAndSanitizeContactPayload
} from './src/utils/contactEmailServerHelper.ts';
import {
  MysqlCmsRepository,
  readMysqlSettingsFromEnv,
  sanitizeLeadForStorage
} from './src/utils/mysqlStoreHelper.ts';
import {
  listCpanelFolderFiles,
  resolveSafeCpanelFilePath
} from './src/utils/cpanelFolderHelper.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const RAW_PORT = (process.env.PORT || '').trim();
const IS_UNIX_SOCKET = Boolean(RAW_PORT && !/^\d+$/.test(RAW_PORT));
const PORT = IS_UNIX_SOCKET ? 0 : Number(RAW_PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const SESSION_SECRET =
  (process.env.SESSION_SECRET || '').trim() || crypto.randomBytes(32).toString('hex');

async function startServer() {
  const mysqlSettings = readMysqlSettingsFromEnv(process.env);
  const repository = new MysqlCmsRepository(mysqlSettings);

  try {
    await repository.init();
    if (repository.isDatabaseConfigured()) {
      console.log(`Connected to MySQL database "${mysqlSettings.database}" on ${mysqlSettings.host}:${mysqlSettings.port}`);
    }
  } catch (err) {
    console.error(
      'MySQL initialization failed, using in-memory fallback:',
      err instanceof Error ? err.message : 'connection error'
    );
  }

  try {
    await repository.ensureDefaultAdminSeeded(DEFAULT_ADMIN_USERNAME, DEFAULT_ADMIN_PASSWORD_HASH);
  } catch (err) {
    console.error(
      'Default admin seed check failed:',
      err instanceof Error ? err.message : 'unknown'
    );
  }

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  const requireAdminAuth: express.RequestHandler = (req, res, next) => {
    const token = extractBearerToken(req.headers.authorization);
    if (!verifyAdminBearerToken(token, SESSION_SECRET)) {
      res.status(401).json({ ok: false, error: 'Autentikasi Admin CMS diperlukan.' });
      return;
    }
    next();
  };

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'prima-solar-energi-web',
      databaseConfigured: repository.isDatabaseConfigured()
    });
  });

  app.get('/api/cms-public', async (_req, res) => {
    try {
      const state = await repository.getPublicCmsState();
      res.json({
        ok: true,
        databaseConfigured: repository.isDatabaseConfigured(),
        seeded: Boolean(state),
        state
      });
    } catch (err) {
      console.error('[cms-public] Load failed:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({ ok: false, error: 'Gagal memuat data website.' });
    }
  });

  app.post('/api/leads', async (req, res) => {
    const check = sanitizeLeadForStorage(req.body);
    if (!check.ok) {
      res.status(400).json({ ok: false, error: check.error });
      return;
    }

    try {
      await repository.insertPublicLead(check.lead);
      res.json({
        ok: true,
        lead: check.lead,
        databaseConfigured: repository.isDatabaseConfigured()
      });
    } catch (err) {
      console.error('[leads] Save failed:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({ ok: false, error: 'Gagal menyimpan data prospek.' });
    }
  });

  app.get('/api/admin/status', async (_req, res) => {
    try {
      const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
      const envUsername = (process.env.ADMIN_USERNAME || '').trim();
      const creds = await repository.getAdminCredentialsRecord();

      res.json({
        ok: true,
        mode: envPassword ? 'env' : 'login',
        envOverride: Boolean(envPassword),
        usernameConfigured: Boolean(envUsername || creds?.username),
        databaseConfigured: repository.isDatabaseConfigured()
      });
    } catch {
      res.status(500).json({ ok: false, error: 'Gagal memeriksa status Admin CMS.' });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    const candidateUsername = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const candidatePassword = typeof req.body?.password === 'string' ? req.body.password.trim() : '';

    if (!candidateUsername || !candidatePassword) {
      res.status(400).json({ ok: false, error: 'Username dan password Admin CMS wajib diisi.' });
      return;
    }

    try {
      const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
      const envUsername = (process.env.ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME).trim();
      let isValid = false;
      let activeUsername = envUsername;

      if (envPassword) {
        const userOk = verifyAdminUsernameMatch(candidateUsername, envUsername);
        const passOk = verifyPlainPasswordConstantTime(candidatePassword, envPassword);
        isValid = userOk && passOk;
      } else {
        await repository.ensureDefaultAdminSeeded(
          DEFAULT_ADMIN_USERNAME,
          DEFAULT_ADMIN_PASSWORD_HASH
        );
        const creds = await repository.getAdminCredentialsRecord();
        if (!creds) {
          res.status(500).json({ ok: false, error: 'Konfigurasi akun admin tidak ditemukan.' });
          return;
        }
        activeUsername = creds.username;
        const userOk = verifyAdminUsernameMatch(candidateUsername, creds.username);
        const passOk = verifyAdminPasswordHash(candidatePassword, creds.passwordHash);
        isValid = userOk && passOk;
      }

      if (!isValid) {
        res.status(401).json({ ok: false, error: 'Username atau password Admin CMS salah.' });
        return;
      }

      const token = signAdminBearerToken(SESSION_SECRET);
      res.json({ ok: true, token, username: activeUsername });
    } catch {
      res.status(500).json({ ok: false, error: 'Gagal memverifikasi login Admin CMS.' });
    }
  });

  app.get('/api/admin/credentials', requireAdminAuth, async (_req, res) => {
    try {
      const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
      const envUsername = (process.env.ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME).trim();
      const creds = await repository.getAdminCredentialsRecord();
      res.json({
        ok: true,
        username: envPassword ? envUsername : creds?.username || DEFAULT_ADMIN_USERNAME,
        envLocked: Boolean(envPassword),
        databaseConfigured: repository.isDatabaseConfigured()
      });
    } catch {
      res.status(500).json({ ok: false, error: 'Gagal mengambil informasi akun admin.' });
    }
  });

  app.post('/api/admin/change-password', requireAdminAuth, async (req, res) => {
    const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
    if (envPassword) {
      res.status(403).json({
        ok: false,
        error:
          'Password admin sedang dikunci oleh variabel server ADMIN_PASSWORD. Kosongkan ADMIN_PASSWORD di cPanel agar password dapat diubah dari Admin Panel.'
      });
      return;
    }

    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword.trim() : '';
    if (!currentPassword) {
      res.status(400).json({ ok: false, error: 'Password saat ini wajib diisi.' });
      return;
    }

    const strength = validateAdminPasswordStrength(req.body?.newPassword);
    if (!strength.ok) {
      res.status(400).json({ ok: false, error: strength.error });
      return;
    }

    try {
      await repository.ensureDefaultAdminSeeded(
        DEFAULT_ADMIN_USERNAME,
        DEFAULT_ADMIN_PASSWORD_HASH
      );
      const creds = await repository.getAdminCredentialsRecord();
      if (!creds) {
        res.status(500).json({ ok: false, error: 'Data akun admin tidak ditemukan.' });
        return;
      }

      const currentValid = verifyAdminPasswordHash(currentPassword, creds.passwordHash);
      if (!currentValid) {
        res.status(401).json({ ok: false, error: 'Password saat ini tidak sesuai.' });
        return;
      }

      let nextUsername = creds.username;
      if (typeof req.body?.newUsername === 'string' && req.body.newUsername.trim().length > 0) {
        const usernameCheck = validateAdminUsername(req.body.newUsername);
        if (!usernameCheck.ok) {
          res.status(400).json({ ok: false, error: usernameCheck.error });
          return;
        }
        nextUsername = usernameCheck.value;
      }

      const nextHash = hashAdminPassword(strength.value);
      await repository.updateAdminCredentials(nextUsername, nextHash);

      res.json({
        ok: true,
        username: nextUsername,
        message: 'Username & password Admin CMS berhasil diperbarui.'
      });
    } catch (err) {
      console.error(
        '[admin/change-password] Failed:',
        err instanceof Error ? err.message : 'unknown'
      );
      res.status(500).json({ ok: false, error: 'Gagal menyimpan password admin baru.' });
    }
  });

  app.get('/api/admin/state', requireAdminAuth, async (_req, res) => {
    try {
      const data = await repository.getAdminState();
      res.json({
        ok: true,
        databaseConfigured: repository.isDatabaseConfigured(),
        state: data.state,
        leads: data.leads
      });
    } catch (err) {
      console.error('[admin/state GET] Failed:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({ ok: false, error: 'Gagal mengambil data Admin CMS.' });
    }
  });

  app.put('/api/admin/state', requireAdminAuth, async (req, res) => {
    const incomingState = req.body?.state;
    if (!incomingState || typeof incomingState !== 'object' || Array.isArray(incomingState)) {
      res.status(400).json({ ok: false, error: 'Format state CMS tidak valid.' });
      return;
    }

    try {
      await repository.saveFullCmsState(incomingState as Record<string, unknown>);
      res.json({
        ok: true,
        databaseConfigured: repository.isDatabaseConfigured()
      });
    } catch (err) {
      console.error('[admin/state PUT] Failed:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({ ok: false, error: 'Gagal menyimpan data CMS ke database.' });
    }
  });

  const cpanelReadyDir = path.resolve(__dirname, 'cpanel-ready');

  app.get('/api/cpanel-ready/files', requireAdminAuth, (_req, res) => {
    try {
      const files = listCpanelFolderFiles(cpanelReadyDir);
      const totalBytes = files.reduce((acc, f) => acc + f.sizeBytes, 0);
      res.json({
        ok: true,
        available: files.length > 0,
        folderName: 'cpanel-ready',
        totalFiles: files.length,
        totalBytes,
        files
      });
    } catch {
      res.status(500).json({ ok: false, error: 'Gagal membaca daftar file folder cpanel-ready.' });
    }
  });

  app.get('/api/cpanel-ready/file', requireAdminAuth, (req, res) => {
    const requestedPath = typeof req.query.path === 'string' ? req.query.path : '';
    const resolved = resolveSafeCpanelFilePath(cpanelReadyDir, requestedPath);
    if (!resolved) {
      res.status(404).json({ ok: false, error: 'File di folder cpanel-ready tidak ditemukan.' });
      return;
    }

    const fileName = path.basename(resolved);
    res.setHeader('Content-Disposition', `attachment; filename="${fileName.replace(/"/g, '')}"`);
    res.sendFile(resolved, { dotfiles: 'allow' });
  });

  app.post('/api/contact-email', async (req, res) => {
    const validation = validateAndSanitizeContactPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ ok: false, error: validation.error });
      return;
    }

    const officialRecipient = resolveOfficialRecipient(process.env.CONTACT_RECIPIENT_EMAIL);
    const message = buildDirectContactEmailMessage(validation.data, officialRecipient);
    const submissionId = `msg-${Date.now()}`;

    const leadCheck = sanitizeLeadForStorage({
      ...validation.data,
      id: `lead-${Date.now()}`,
      status: 'Baru',
      source: 'Form Kontak Kami'
    });
    if (leadCheck.ok) {
      try {
        await repository.insertPublicLead(leadCheck.lead);
      } catch (err) {
        console.error('[contact-email] DB lead save failed:', err instanceof Error ? err.message : 'unknown');
      }
    }

    const smtpHost = (process.env.SMTP_HOST || '').trim();
    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASS || '').trim();
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpFrom = (process.env.SMTP_FROM || '').trim() || smtpUser || officialRecipient;
    const resendApiKey = (process.env.RESEND_API_KEY || '').trim();

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number.isFinite(smtpPort) ? smtpPort : 587,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass
          }
        });

        await transporter.sendMail({
          from: smtpFrom,
          to: message.to,
          replyTo: message.replyTo,
          subject: message.subject,
          text: message.text,
          html: message.html
        });

        res.json({
          ok: true,
          delivered: true,
          transport: 'smtp',
          recipient: message.to,
          submissionId,
          lead: leadCheck.ok ? leadCheck.lead : undefined
        });
        return;
      } catch (err) {
        console.error('[contact-email] SMTP delivery failed:', err instanceof Error ? err.message : 'unknown');
        res.status(502).json({
          ok: false,
          error: 'Gagal mengirim email melalui server SMTP. Silakan coba lagi.'
        });
        return;
      }
    }

    if (resendApiKey) {
      try {
        const resendFrom =
          (process.env.SMTP_FROM || '').trim() || 'Prima Solar Energi <onboarding@resend.dev>';
        const resendResp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: resendFrom,
            to: [message.to],
            reply_to: message.replyTo,
            subject: message.subject,
            text: message.text,
            html: message.html
          })
        });

        if (!resendResp.ok) {
          throw new Error(`HTTP ${resendResp.status}`);
        }

        res.json({
          ok: true,
          delivered: true,
          transport: 'resend',
          recipient: message.to,
          submissionId,
          lead: leadCheck.ok ? leadCheck.lead : undefined
        });
        return;
      } catch (err) {
        console.error('[contact-email] Resend delivery failed:', err instanceof Error ? err.message : 'unknown');
        res.status(502).json({
          ok: false,
          error: 'Gagal mengirim email melalui layanan Resend. Silakan coba lagi.'
        });
        return;
      }
    }

    res.json({
      ok: true,
      delivered: false,
      queuedForAdmin: true,
      recipient: message.to,
      submissionId,
      lead: leadCheck.ok ? leadCheck.lead : undefined
    });
  });

  const hasViteConfig = fs.existsSync(path.resolve(__dirname, 'vite.config.ts'));

  if (!isProduction && hasViteConfig) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const publicWebDir = path.resolve(__dirname, 'public_web');
    const distDir = fs.existsSync(publicWebDir)
      ? publicWebDir
      : path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  if (IS_UNIX_SOCKET) {
    app.listen(RAW_PORT, () => {
      console.log(`Prima Solar Energi server listening on socket ${RAW_PORT}`);
    });
  } else {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Prima Solar Energi server listening on http://0.0.0.0:${PORT}`);
    });
  }
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
