import mysql from 'mysql2/promise';
import {
  sanitizeMultilineText,
  stripHeaderControlChars
} from './contactEmailServerHelper.ts';

export interface MysqlConnectionSettings {
  configured: boolean;
  host: string;
  port: number;
  database: string;
  user: string;
  password: string;
}

export interface PersistedLeadRecord {
  id: string;
  fullName: string;
  companyOrHome: string;
  phone: string;
  email: string;
  city: string;
  monthlyBillIdr: number;
  recommendedKwp: number;
  systemType: 'on-grid' | 'hybrid' | 'off-grid';
  estimatedInvestmentIdr: number;
  status: 'Baru' | 'Sudah Dihubungi' | 'Survei Dijadwalkan' | 'Penawaran Dikirim' | 'Deal' | 'Batal';
  source: string;
  notes: string;
  followUpLogs: Array<{
    id: string;
    date: string;
    note: string;
    channel: 'WhatsApp' | 'Telepon' | 'Email' | 'Survei Lokasi';
    by: string;
  }>;
  createdAt: string;
}

const ALLOWED_STATUSES = new Set([
  'Baru',
  'Sudah Dihubungi',
  'Survei Dijadwalkan',
  'Penawaran Dikirim',
  'Deal',
  'Batal'
]);

const ALLOWED_CHANNELS = new Set(['WhatsApp', 'Telepon', 'Email', 'Survei Lokasi']);

export function readMysqlSettingsFromEnv(env: Record<string, string | undefined>): MysqlConnectionSettings {
  const host = (env.DB_HOST || '').trim() || '127.0.0.1';
  const database = (env.DB_NAME || '').trim();
  const user = (env.DB_USER || '').trim();
  const password = env.DB_PASS || '';
  const rawPort = Number(env.DB_PORT || 3306);
  const port = Number.isFinite(rawPort) && rawPort > 0 && rawPort <= 65535 ? rawPort : 3306;

  return {
    configured: Boolean(database && user),
    host,
    port,
    database,
    user,
    password
  };
}

export function stripLeadsFromPublicCmsState(state: Record<string, unknown>): Record<string, unknown> {
  const copy = { ...state };
  delete copy.leads;
  return copy;
}

export function sanitizeLeadForStorage(rawInput: unknown): { ok: true; lead: PersistedLeadRecord } | { ok: false; error: string } {
  if (!rawInput || typeof rawInput !== 'object' || Array.isArray(rawInput)) {
    return { ok: false, error: 'Data lead tidak valid.' };
  }
  const raw = rawInput as Record<string, unknown>;
  const fullName = stripHeaderControlChars(typeof raw.fullName === 'string' ? raw.fullName : '', 120);
  const phone = stripHeaderControlChars(typeof raw.phone === 'string' ? raw.phone : '', 40);

  if (!fullName || fullName.length < 2) {
    return { ok: false, error: 'Nama lengkap wajib diisi minimal 2 karakter.' };
  }
  if (!phone || phone.length < 6) {
    return { ok: false, error: 'Nomor WhatsApp/telepon wajib diisi.' };
  }

  const rawId = stripHeaderControlChars(typeof raw.id === 'string' ? raw.id : '', 60);
  const id = rawId && /^[a-zA-Z0-9_-]+$/.test(rawId) ? rawId : `lead-${Date.now()}`;

  const rawStatus = typeof raw.status === 'string' ? raw.status : 'Baru';
  const status = (ALLOWED_STATUSES.has(rawStatus)
    ? rawStatus
    : 'Baru') as PersistedLeadRecord['status'];

  const rawSys = typeof raw.systemType === 'string' ? raw.systemType : 'hybrid';
  const systemType: PersistedLeadRecord['systemType'] =
    rawSys === 'on-grid' || rawSys === 'off-grid' || rawSys === 'hybrid' ? rawSys : 'hybrid';

  const now = new Date();
  const defaultDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const createdAt =
    stripHeaderControlChars(typeof raw.createdAt === 'string' ? raw.createdAt : '', 40) || defaultDate;

  const monthlyBillRaw = Number(raw.monthlyBillIdr);
  const monthlyBillIdr =
    Number.isFinite(monthlyBillRaw) && monthlyBillRaw >= 0
      ? Math.min(Math.round(monthlyBillRaw), 10_000_000_000)
      : 0;

  const kwpRaw = Number(raw.recommendedKwp);
  const recommendedKwp =
    Number.isFinite(kwpRaw) && kwpRaw > 0 ? Number(Math.min(kwpRaw, 50_000).toFixed(2)) : 2.2;

  const invRaw = Number(raw.estimatedInvestmentIdr);
  const estimatedInvestmentIdr =
    Number.isFinite(invRaw) && invRaw >= 0
      ? Math.min(Math.round(invRaw), 500_000_000_000)
      : 0;

  const followUpLogsRaw = Array.isArray(raw.followUpLogs) ? raw.followUpLogs : [];
  const followUpLogs = followUpLogsRaw.slice(0, 50).map((entry, idx) => {
    const item = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
    const rawChannel = typeof item.channel === 'string' ? item.channel : 'WhatsApp';
    const channel = (ALLOWED_CHANNELS.has(rawChannel)
      ? rawChannel
      : 'WhatsApp') as PersistedLeadRecord['followUpLogs'][number]['channel'];

    return {
      id: stripHeaderControlChars(typeof item.id === 'string' ? item.id : '', 60) || `fu-${idx}-${Date.now()}`,
      date: stripHeaderControlChars(typeof item.date === 'string' ? item.date : '', 40) || createdAt,
      note: sanitizeMultilineText(typeof item.note === 'string' ? item.note : '', 500),
      channel,
      by: stripHeaderControlChars(typeof item.by === 'string' ? item.by : '', 80) || 'Admin Sales'
    };
  });

  return {
    ok: true,
    lead: {
      id,
      fullName,
      companyOrHome:
        stripHeaderControlChars(typeof raw.companyOrHome === 'string' ? raw.companyOrHome : '', 140) ||
        'Hunian / Perusahaan',
      phone,
      email: stripHeaderControlChars(typeof raw.email === 'string' ? raw.email : '', 160),
      city:
        stripHeaderControlChars(typeof raw.city === 'string' ? raw.city : '', 100) ||
        'Jakarta Utara (Kantor Pusat)',
      monthlyBillIdr,
      recommendedKwp,
      systemType,
      estimatedInvestmentIdr,
      status,
      source:
        stripHeaderControlChars(typeof raw.source === 'string' ? raw.source : '', 80) ||
        'Form Website',
      notes: sanitizeMultilineText(typeof raw.notes === 'string' ? raw.notes : '', 1500),
      followUpLogs,
      createdAt
    }
  };
}

export class MysqlCmsRepository {
  private pool: mysql.Pool | null = null;
  private memoryCmsState: Record<string, unknown> | null = null;
  private memoryLeads: PersistedLeadRecord[] = [];
  private memoryAdminUsername = '';
  private memoryAdminHash = '';

  constructor(private readonly settings: MysqlConnectionSettings) {}

  isDatabaseConfigured(): boolean {
    return this.settings.configured && this.pool !== null;
  }

  async init(): Promise<void> {
    if (!this.settings.configured) {
      return;
    }

    const pool = mysql.createPool({
      host: this.settings.host,
      port: this.settings.port,
      user: this.settings.user,
      password: this.settings.password,
      database: this.settings.database,
      waitForConnections: true,
      connectionLimit: 10,
      charset: 'utf8mb4'
    });

    // Verify connection and auto-provision tables safely
    await pool.query(`
      CREATE TABLE IF NOT EXISTS \`cms_site_state\` (
        \`id\` INT UNSIGNED NOT NULL,
        \`state_json\` LONGTEXT NOT NULL,
        \`updated_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS \`customer_leads\` (
        \`id\` VARCHAR(64) NOT NULL,
        \`full_name\` VARCHAR(150) NOT NULL,
        \`company_or_home\` VARCHAR(180) NOT NULL,
        \`phone\` VARCHAR(50) NOT NULL,
        \`email\` VARCHAR(160) NOT NULL DEFAULT '',
        \`city\` VARCHAR(120) NOT NULL,
        \`monthly_bill_idr\` BIGINT UNSIGNED NOT NULL DEFAULT 0,
        \`recommended_kwp\` DECIMAL(8,2) NOT NULL DEFAULT 0.00,
        \`system_type\` VARCHAR(30) NOT NULL DEFAULT 'hybrid',
        \`estimated_investment_idr\` BIGINT UNSIGNED NOT NULL DEFAULT 0,
        \`status\` VARCHAR(40) NOT NULL DEFAULT 'Baru',
        \`source\` VARCHAR(80) NOT NULL DEFAULT 'Form Website',
        \`notes\` TEXT,
        \`follow_up_logs_json\` LONGTEXT,
        \`created_at\` VARCHAR(40) NOT NULL,
        \`updated_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS \`cms_admin_auth\` (
        \`id\` INT UNSIGNED NOT NULL,
        \`username\` VARCHAR(80) NOT NULL DEFAULT 'adminprimalayan',
        \`password_hash\` VARCHAR(255) NOT NULL,
        \`updated_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    const [usernameCols] = await pool.query<mysql.RowDataPacket[]>(
      "SHOW COLUMNS FROM `cms_admin_auth` LIKE 'username'"
    );
    if (!usernameCols.length) {
      await pool.query(
        "ALTER TABLE `cms_admin_auth` ADD COLUMN `username` VARCHAR(80) NOT NULL DEFAULT 'adminprimalayan' AFTER `id`"
      );
    }

    this.pool = pool;
  }

  async getPublicCmsState(): Promise<Record<string, unknown> | null> {
    if (!this.pool) {
      return this.memoryCmsState ? stripLeadsFromPublicCmsState(this.memoryCmsState) : null;
    }

    const [rows] = await this.pool.execute<mysql.RowDataPacket[]>(
      'SELECT state_json FROM cms_site_state WHERE id = 1 LIMIT 1'
    );
    if (!rows.length) return null;
    const rawJson = String(rows[0].state_json || '');
    if (!rawJson) return null;
    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    return stripLeadsFromPublicCmsState(parsed);
  }

  async getAdminState(): Promise<{ state: Record<string, unknown> | null; leads: PersistedLeadRecord[] }> {
    const publicState = await this.getPublicCmsState();
    const leads = await this.listLeads();
    return { state: publicState, leads };
  }

  async saveFullCmsState(incomingState: Record<string, unknown>): Promise<void> {
    const leadsRaw = Array.isArray(incomingState.leads) ? incomingState.leads : [];
    const sanitizedLeads: PersistedLeadRecord[] = [];
    for (const item of leadsRaw) {
      const check = sanitizeLeadForStorage(item);
      if (check.ok) sanitizedLeads.push(check.lead);
    }

    const publicState = stripLeadsFromPublicCmsState(incomingState);

    if (!this.pool) {
      this.memoryCmsState = publicState;
      this.memoryLeads = sanitizedLeads;
      return;
    }

    const conn = await this.pool.getConnection();
    try {
      await conn.beginTransaction();
      await conn.execute(
        `INSERT INTO cms_site_state (id, state_json) VALUES (1, ?)
         ON DUPLICATE KEY UPDATE state_json = VALUES(state_json)`,
        [JSON.stringify(publicState)]
      );

      // Sync relational customer_leads table with current admin CRM state
      if (sanitizedLeads.length === 0) {
        await conn.execute('DELETE FROM customer_leads');
      } else {
        const placeholders = sanitizedLeads.map(() => '?').join(', ');
        await conn.execute(
          `DELETE FROM customer_leads WHERE id NOT IN (${placeholders})`,
          sanitizedLeads.map((l) => l.id)
        );

        for (const lead of sanitizedLeads) {
          await conn.execute(
            `INSERT INTO customer_leads (
              id, full_name, company_or_home, phone, email, city,
              monthly_bill_idr, recommended_kwp, system_type, estimated_investment_idr,
              status, source, notes, follow_up_logs_json, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              full_name = VALUES(full_name),
              company_or_home = VALUES(company_or_home),
              phone = VALUES(phone),
              email = VALUES(email),
              city = VALUES(city),
              monthly_bill_idr = VALUES(monthly_bill_idr),
              recommended_kwp = VALUES(recommended_kwp),
              system_type = VALUES(system_type),
              estimated_investment_idr = VALUES(estimated_investment_idr),
              status = VALUES(status),
              source = VALUES(source),
              notes = VALUES(notes),
              follow_up_logs_json = VALUES(follow_up_logs_json)`,
            [
              lead.id,
              lead.fullName,
              lead.companyOrHome,
              lead.phone,
              lead.email,
              lead.city,
              lead.monthlyBillIdr,
              lead.recommendedKwp,
              lead.systemType,
              lead.estimatedInvestmentIdr,
              lead.status,
              lead.source,
              lead.notes,
              JSON.stringify(lead.followUpLogs),
              lead.createdAt
            ]
          );
        }
      }

      await conn.commit();
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  }

  async insertPublicLead(lead: PersistedLeadRecord): Promise<void> {
    if (!this.pool) {
      this.memoryLeads = [lead, ...this.memoryLeads.filter((l) => l.id !== lead.id)];
      return;
    }

    await this.pool.execute(
      `INSERT INTO customer_leads (
        id, full_name, company_or_home, phone, email, city,
        monthly_bill_idr, recommended_kwp, system_type, estimated_investment_idr,
        status, source, notes, follow_up_logs_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        notes = VALUES(notes),
        updated_at = CURRENT_TIMESTAMP`,
      [
        lead.id,
        lead.fullName,
        lead.companyOrHome,
        lead.phone,
        lead.email,
        lead.city,
        lead.monthlyBillIdr,
        lead.recommendedKwp,
        lead.systemType,
        lead.estimatedInvestmentIdr,
        lead.status,
        lead.source,
        lead.notes,
        JSON.stringify(lead.followUpLogs),
        lead.createdAt
      ]
    );
  }

  async listLeads(): Promise<PersistedLeadRecord[]> {
    if (!this.pool) {
      return [...this.memoryLeads];
    }

    const [rows] = await this.pool.execute<mysql.RowDataPacket[]>(
      `SELECT id, full_name, company_or_home, phone, email, city,
              monthly_bill_idr, recommended_kwp, system_type, estimated_investment_idr,
              status, source, notes, follow_up_logs_json, created_at
       FROM customer_leads
       ORDER BY created_at DESC, updated_at DESC`
    );

    return rows.map((row) => {
      let logs: PersistedLeadRecord['followUpLogs'] = [];
      try {
        const parsedLogs = JSON.parse(String(row.follow_up_logs_json || '[]'));
        if (Array.isArray(parsedLogs)) logs = parsedLogs;
      } catch {
        logs = [];
      }

      return {
        id: String(row.id),
        fullName: String(row.full_name),
        companyOrHome: String(row.company_or_home),
        phone: String(row.phone),
        email: String(row.email || ''),
        city: String(row.city),
        monthlyBillIdr: Number(row.monthly_bill_idr || 0),
        recommendedKwp: Number(row.recommended_kwp || 0),
        systemType: (row.system_type as PersistedLeadRecord['systemType']) || 'hybrid',
        estimatedInvestmentIdr: Number(row.estimated_investment_idr || 0),
        status: (row.status as PersistedLeadRecord['status']) || 'Baru',
        source: String(row.source || 'Form Website'),
        notes: String(row.notes || ''),
        followUpLogs: logs,
        createdAt: String(row.created_at)
      };
    });
  }

  async ensureDefaultAdminSeeded(defaultUsername: string, defaultPasswordHash: string): Promise<void> {
    if (!this.pool) {
      if (!this.memoryAdminHash) {
        this.memoryAdminUsername = defaultUsername;
        this.memoryAdminHash = defaultPasswordHash;
      }
      return;
    }

    await this.pool.execute(
      'INSERT IGNORE INTO cms_admin_auth (id, username, password_hash) VALUES (1, ?, ?)',
      [defaultUsername, defaultPasswordHash]
    );
  }

  async getAdminCredentialsRecord(): Promise<{ username: string; passwordHash: string } | null> {
    if (!this.pool) {
      if (!this.memoryAdminHash) return null;
      return {
        username: this.memoryAdminUsername || 'adminprimalayan',
        passwordHash: this.memoryAdminHash
      };
    }

    const [rows] = await this.pool.execute<mysql.RowDataPacket[]>(
      'SELECT username, password_hash FROM cms_admin_auth WHERE id = 1 LIMIT 1'
    );
    if (!rows.length) return null;
    const passwordHash = String(rows[0].password_hash || '');
    if (!passwordHash) return null;
    return {
      username: String(rows[0].username || 'adminprimalayan').trim() || 'adminprimalayan',
      passwordHash
    };
  }

  async updateAdminCredentials(username: string, passwordHash: string): Promise<void> {
    if (!this.pool) {
      this.memoryAdminUsername = username;
      this.memoryAdminHash = passwordHash;
      return;
    }

    await this.pool.execute(
      `INSERT INTO cms_admin_auth (id, username, password_hash) VALUES (1, ?, ?)
       ON DUPLICATE KEY UPDATE
         username = VALUES(username),
         password_hash = VALUES(password_hash)`,
      [username, passwordHash]
    );
  }

  async getClaimedAdminPasswordHash(): Promise<string> {
    const creds = await this.getAdminCredentialsRecord();
    return creds?.passwordHash || '';
  }

  async claimFirstRunAdminPassword(passwordHash: string): Promise<boolean> {
    if (!this.pool) {
      if (this.memoryAdminHash) return false;
      this.memoryAdminUsername = 'adminprimalayan';
      this.memoryAdminHash = passwordHash;
      return true;
    }

    const [result] = await this.pool.execute<mysql.ResultSetHeader>(
      'INSERT IGNORE INTO cms_admin_auth (id, username, password_hash) VALUES (1, ?, ?)',
      ['adminprimalayan', passwordHash]
    );
    return result.affectedRows > 0;
  }
}
