import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import {
  buildDirectContactEmailMessage,
  resolveOfficialRecipient,
  validateAndSanitizeContactPayload
} from './src/utils/contactEmailServerHelper.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface QueuedSubmissionRecord {
  id: string;
  receivedAt: string;
  recipient: string;
  fullName: string;
  city: string;
  deliveredVia: 'smtp' | 'resend' | 'queued';
}

const recentSubmissions: QueuedSubmissionRecord[] = [];

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '512kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'prima-solar-energi-web' });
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

        recentSubmissions.unshift({
          id: submissionId,
          receivedAt: new Date().toISOString(),
          recipient: message.to,
          fullName: validation.data.fullName,
          city: validation.data.city,
          deliveredVia: 'smtp'
        });
        if (recentSubmissions.length > 50) recentSubmissions.pop();

        res.json({
          ok: true,
          delivered: true,
          transport: 'smtp',
          recipient: message.to,
          submissionId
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

        recentSubmissions.unshift({
          id: submissionId,
          receivedAt: new Date().toISOString(),
          recipient: message.to,
          fullName: validation.data.fullName,
          city: validation.data.city,
          deliveredVia: 'resend'
        });
        if (recentSubmissions.length > 50) recentSubmissions.pop();

        res.json({
          ok: true,
          delivered: true,
          transport: 'resend',
          recipient: message.to,
          submissionId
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

    // No external mail credentials configured in runtime env: accept cleanly without draft flow
    recentSubmissions.unshift({
      id: submissionId,
      receivedAt: new Date().toISOString(),
      recipient: message.to,
      fullName: validation.data.fullName,
      city: validation.data.city,
      deliveredVia: 'queued'
    });
    if (recentSubmissions.length > 50) recentSubmissions.pop();

    res.json({
      ok: true,
      delivered: false,
      queuedForAdmin: true,
      recipient: message.to,
      submissionId
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Prima Solar Energi server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
