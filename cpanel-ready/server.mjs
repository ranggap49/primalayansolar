// server.ts
import "dotenv/config";
import express from "express";
import crypto2 from "node:crypto";
import fs2 from "node:fs";
import path2 from "node:path";
import { fileURLToPath } from "node:url";
import nodemailer from "nodemailer";

// src/utils/adminAuthHelper.ts
import crypto from "node:crypto";
var DEFAULT_TOKEN_TTL_MS = 12 * 60 * 60 * 1e3;
var DEFAULT_ADMIN_USERNAME = "adminprimalayan";
var DEFAULT_ADMIN_PASSWORD_HASH = "1bbdd44a44c3b1c884f6eada1cf757d1:2c1b34c6acc8521d68d59956792fbd48816879da7e40ad2721144aac8d835b5bf2e8f2607fcd217ec8d5eb32639f63737344d8aa89534e18efb22a66d6cb89c2";
function normalizeAdminUsername(username) {
  return typeof username === "string" ? username.trim().toLowerCase() : "";
}
function validateAdminUsername(username) {
  if (typeof username !== "string") {
    return { ok: false, error: "Username admin harus berupa teks." };
  }
  const normalized = normalizeAdminUsername(username);
  if (normalized.length < 4 || normalized.length > 60) {
    return { ok: false, error: "Username admin harus 4 hingga 60 karakter." };
  }
  if (!/^[a-z0-9._-]+$/.test(normalized)) {
    return {
      ok: false,
      error: "Username admin hanya boleh menggunakan huruf kecil, angka, titik (.), garis bawah (_), atau tanda hubung (-)."
    };
  }
  return { ok: true, value: normalized };
}
function verifyAdminUsernameMatch(candidate, expected) {
  const normCandidate = normalizeAdminUsername(candidate);
  const normExpected = normalizeAdminUsername(expected);
  if (!normCandidate || !normExpected) return false;
  const a = crypto.createHash("sha256").update(normCandidate).digest();
  const b = crypto.createHash("sha256").update(normExpected).digest();
  return crypto.timingSafeEqual(a, b);
}
function hashAdminPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyAdminPasswordHash(password, storedHash) {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}
function verifyPlainPasswordConstantTime(candidate, expected) {
  if (!candidate || !expected) return false;
  const a = crypto.createHash("sha256").update(candidate).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}
function signAdminBearerToken(secret, ttlMs = DEFAULT_TOKEN_TTL_MS) {
  const payload = {
    role: "admin",
    iat: Date.now(),
    exp: Date.now() + ttlMs
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(encodedPayload).digest("base64url");
  return `${encodedPayload}.${signature}`;
}
function verifyAdminBearerToken(token, secret) {
  if (!token || !secret) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return false;
  const expectedSig = crypto.createHmac("sha256", secret).update(encodedPayload).digest("base64url");
  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    if (parsed.role !== "admin") return false;
    if (typeof parsed.exp !== "number" || Date.now() > parsed.exp) return false;
    return true;
  } catch {
    return false;
  }
}
function extractBearerToken(authHeader) {
  if (!authHeader || typeof authHeader !== "string") return "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}
function validateAdminPasswordStrength(password) {
  if (typeof password !== "string") {
    return { ok: false, error: "Password admin harus berupa teks." };
  }
  const trimmed = password.trim();
  if (trimmed.length < 8) {
    return { ok: false, error: "Password admin minimal 8 karakter." };
  }
  if (trimmed.length > 128) {
    return { ok: false, error: "Password admin maksimal 128 karakter." };
  }
  return { ok: true, value: trimmed };
}

// src/utils/contactEmailServerHelper.ts
var OFFICIAL_CONTACT_RECIPIENT = "primasolarenergy@datascrip.co.id";
var VALID_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function stripHeaderControlChars(value, maxLength = 160) {
  return value.replace(/[\r\n\t\0]+/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}
function sanitizeMultilineText(value, maxLength = 1500) {
  return value.replace(/\0/g, "").replace(/\r\n/g, "\n").trim().slice(0, maxLength);
}
function escapeHtmlForEmail(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function resolveOfficialRecipient(configuredRecipient) {
  const candidate = stripHeaderControlChars(configuredRecipient || "", 160);
  if (candidate && VALID_EMAIL_REGEX.test(candidate)) {
    return candidate;
  }
  return OFFICIAL_CONTACT_RECIPIENT;
}
function validateAndSanitizeContactPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Payload formulir tidak valid." };
  }
  const raw = body;
  const fullName = stripHeaderControlChars(typeof raw.fullName === "string" ? raw.fullName : "", 120);
  const phone = stripHeaderControlChars(typeof raw.phone === "string" ? raw.phone : "", 40);
  if (!fullName || fullName.length < 2) {
    return { ok: false, error: "Nama lengkap wajib diisi minimal 2 karakter." };
  }
  if (!phone || phone.length < 6) {
    return { ok: false, error: "Nomor WhatsApp/telepon wajib diisi." };
  }
  const rawEmail = stripHeaderControlChars(typeof raw.email === "string" ? raw.email : "", 160);
  if (rawEmail && !VALID_EMAIL_REGEX.test(rawEmail)) {
    return { ok: false, error: "Format alamat email tidak valid." };
  }
  const companyOrHome = stripHeaderControlChars(typeof raw.companyOrHome === "string" ? raw.companyOrHome : "", 140) || "Hunian / Perusahaan";
  const city = stripHeaderControlChars(typeof raw.city === "string" ? raw.city : "", 100) || "Jakarta Utara (Kantor Pusat)";
  const rawSystemType = typeof raw.systemType === "string" ? raw.systemType : "hybrid";
  const systemType = rawSystemType === "on-grid" || rawSystemType === "off-grid" || rawSystemType === "hybrid" ? rawSystemType : "hybrid";
  const monthlyBillRaw = Number(raw.monthlyBillIdr);
  const monthlyBillIdr = Number.isFinite(monthlyBillRaw) && monthlyBillRaw >= 0 ? Math.min(Math.round(monthlyBillRaw), 1e10) : 0;
  const recommendedKwpRaw = Number(raw.recommendedKwp);
  const recommendedKwp = Number.isFinite(recommendedKwpRaw) && recommendedKwpRaw > 0 ? Number(Math.min(recommendedKwpRaw, 5e4).toFixed(1)) : 2.2;
  const estimatedInvestmentRaw = Number(raw.estimatedInvestmentIdr);
  const estimatedInvestmentIdr = Number.isFinite(estimatedInvestmentRaw) && estimatedInvestmentRaw >= 0 ? Math.min(Math.round(estimatedInvestmentRaw), 5e11) : 0;
  const notes = sanitizeMultilineText(typeof raw.notes === "string" ? raw.notes : "", 1500) || "Permintaan konsultasi & survei dari halaman Kontak Kami.";
  return {
    ok: true,
    data: {
      fullName,
      companyOrHome,
      phone,
      email: rawEmail,
      city,
      systemType,
      monthlyBillIdr,
      recommendedKwp,
      estimatedInvestmentIdr,
      notes
    }
  };
}
function buildDirectContactEmailMessage(payload, configuredRecipient) {
  const to = resolveOfficialRecipient(configuredRecipient);
  const systemLabel = payload.systemType === "hybrid" ? "PLTS Hybrid (+ Baterai)" : payload.systemType === "off-grid" ? "PLTS Off-Grid Mandiri" : "PLTS On-Grid";
  const formattedBill = new Intl.NumberFormat("id-ID").format(payload.monthlyBillIdr);
  const formattedInvestment = new Intl.NumberFormat("id-ID").format(payload.estimatedInvestmentIdr);
  const subject = stripHeaderControlChars(
    `[Konsultasi PLTS Website] ${payload.fullName} - ${payload.companyOrHome} (${payload.city})`,
    200
  );
  const text = [
    "Permintaan Konsultasi & Survei PLTS Baru - Prima Solar Energi",
    "============================================================",
    `Nama Lengkap       : ${payload.fullName}`,
    `Perusahaan/Hunian  : ${payload.companyOrHome}`,
    `Nomor WhatsApp     : ${payload.phone}`,
    `Email Klien        : ${payload.email || "-"}`,
    `Cabang Tujuan      : ${payload.city}`,
    `Tipe Sistem PLTS   : ${systemLabel}`,
    `Est. Kapasitas     : ${payload.recommendedKwp} kWp`,
    `Tagihan PLN / Bln  : Rp ${formattedBill}`,
    `Est. Investasi     : Rp ${formattedInvestment}`,
    "",
    "Pesan / Kebutuhan Khusus:",
    payload.notes
  ].join("\n");
  const html = `
<!DOCTYPE html>
<html lang="id">
<body style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 640px; margin: 0 auto; padding: 20px;">
  <div style="background: #0b1528; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
    <div style="font-size: 12px; font-weight: bold; color: #fbbf24; text-transform: uppercase;">Prima Solar Energi \u2014 PT. Primalayan Citra Mandiri</div>
    <h2 style="margin: 6px 0 0; font-size: 18px;">Permintaan Konsultasi &amp; Survei PLTS Baru</h2>
  </div>
  <div style="border: 1px solid #cbd5e1; border-top: none; padding: 20px 24px; border-radius: 0 0 12px 12px; background: #ffffff;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 8px 0; color: #475569; width: 170px;"><strong>Nama Lengkap</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.fullName)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Perusahaan / Hunian</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.companyOrHome)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Nomor WhatsApp</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.phone)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Email Klien</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.email || "-")}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Cabang Tujuan</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.city)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Tipe Sistem PLTS</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(systemLabel)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Estimasi Kapasitas</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(String(payload.recommendedKwp))} kWp</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Tagihan PLN / Bulan</strong></td><td style="padding: 8px 0;">Rp ${escapeHtmlForEmail(formattedBill)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Estimasi Investasi</strong></td><td style="padding: 8px 0;">Rp ${escapeHtmlForEmail(formattedInvestment)}</td></tr>
    </table>
    <div style="margin-top: 16px; padding: 14px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
      <div style="font-size: 12px; font-weight: bold; color: #334155; margin-bottom: 4px;">Catatan / Kebutuhan Khusus:</div>
      <div style="font-size: 14px; white-space: pre-wrap;">${escapeHtmlForEmail(payload.notes)}</div>
    </div>
  </div>
</body>
</html>`.trim();
  return {
    to,
    replyTo: payload.email ? stripHeaderControlChars(payload.email, 160) : void 0,
    subject,
    text,
    html
  };
}

// src/utils/mysqlStoreHelper.ts
import mysql from "mysql2/promise";
var ALLOWED_STATUSES = /* @__PURE__ */ new Set([
  "Baru",
  "Sudah Dihubungi",
  "Survei Dijadwalkan",
  "Penawaran Dikirim",
  "Deal",
  "Batal"
]);
var ALLOWED_CHANNELS = /* @__PURE__ */ new Set(["WhatsApp", "Telepon", "Email", "Survei Lokasi"]);
function readMysqlSettingsFromEnv(env) {
  const host = (env.DB_HOST || "").trim() || "127.0.0.1";
  const database = (env.DB_NAME || "").trim();
  const user = (env.DB_USER || "").trim();
  const password = env.DB_PASS || "";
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
function stripLeadsFromPublicCmsState(state) {
  const copy = { ...state };
  delete copy.leads;
  return copy;
}
function sanitizeLeadForStorage(rawInput) {
  if (!rawInput || typeof rawInput !== "object" || Array.isArray(rawInput)) {
    return { ok: false, error: "Data lead tidak valid." };
  }
  const raw = rawInput;
  const fullName = stripHeaderControlChars(typeof raw.fullName === "string" ? raw.fullName : "", 120);
  const phone = stripHeaderControlChars(typeof raw.phone === "string" ? raw.phone : "", 40);
  if (!fullName || fullName.length < 2) {
    return { ok: false, error: "Nama lengkap wajib diisi minimal 2 karakter." };
  }
  if (!phone || phone.length < 6) {
    return { ok: false, error: "Nomor WhatsApp/telepon wajib diisi." };
  }
  const rawId = stripHeaderControlChars(typeof raw.id === "string" ? raw.id : "", 60);
  const id = rawId && /^[a-zA-Z0-9_-]+$/.test(rawId) ? rawId : `lead-${Date.now()}`;
  const rawStatus = typeof raw.status === "string" ? raw.status : "Baru";
  const status = ALLOWED_STATUSES.has(rawStatus) ? rawStatus : "Baru";
  const rawSys = typeof raw.systemType === "string" ? raw.systemType : "hybrid";
  const systemType = rawSys === "on-grid" || rawSys === "off-grid" || rawSys === "hybrid" ? rawSys : "hybrid";
  const now = /* @__PURE__ */ new Date();
  const defaultDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const createdAt = stripHeaderControlChars(typeof raw.createdAt === "string" ? raw.createdAt : "", 40) || defaultDate;
  const monthlyBillRaw = Number(raw.monthlyBillIdr);
  const monthlyBillIdr = Number.isFinite(monthlyBillRaw) && monthlyBillRaw >= 0 ? Math.min(Math.round(monthlyBillRaw), 1e10) : 0;
  const kwpRaw = Number(raw.recommendedKwp);
  const recommendedKwp = Number.isFinite(kwpRaw) && kwpRaw > 0 ? Number(Math.min(kwpRaw, 5e4).toFixed(2)) : 2.2;
  const invRaw = Number(raw.estimatedInvestmentIdr);
  const estimatedInvestmentIdr = Number.isFinite(invRaw) && invRaw >= 0 ? Math.min(Math.round(invRaw), 5e11) : 0;
  const followUpLogsRaw = Array.isArray(raw.followUpLogs) ? raw.followUpLogs : [];
  const followUpLogs = followUpLogsRaw.slice(0, 50).map((entry, idx) => {
    const item = entry && typeof entry === "object" ? entry : {};
    const rawChannel = typeof item.channel === "string" ? item.channel : "WhatsApp";
    const channel = ALLOWED_CHANNELS.has(rawChannel) ? rawChannel : "WhatsApp";
    return {
      id: stripHeaderControlChars(typeof item.id === "string" ? item.id : "", 60) || `fu-${idx}-${Date.now()}`,
      date: stripHeaderControlChars(typeof item.date === "string" ? item.date : "", 40) || createdAt,
      note: sanitizeMultilineText(typeof item.note === "string" ? item.note : "", 500),
      channel,
      by: stripHeaderControlChars(typeof item.by === "string" ? item.by : "", 80) || "Admin Sales"
    };
  });
  return {
    ok: true,
    lead: {
      id,
      fullName,
      companyOrHome: stripHeaderControlChars(typeof raw.companyOrHome === "string" ? raw.companyOrHome : "", 140) || "Hunian / Perusahaan",
      phone,
      email: stripHeaderControlChars(typeof raw.email === "string" ? raw.email : "", 160),
      city: stripHeaderControlChars(typeof raw.city === "string" ? raw.city : "", 100) || "Jakarta Utara (Kantor Pusat)",
      monthlyBillIdr,
      recommendedKwp,
      systemType,
      estimatedInvestmentIdr,
      status,
      source: stripHeaderControlChars(typeof raw.source === "string" ? raw.source : "", 80) || "Form Website",
      notes: sanitizeMultilineText(typeof raw.notes === "string" ? raw.notes : "", 1500),
      followUpLogs,
      createdAt
    }
  };
}
var MysqlCmsRepository = class {
  constructor(settings) {
    this.settings = settings;
    this.pool = null;
    this.memoryCmsState = null;
    this.memoryLeads = [];
    this.memoryAdminUsername = "";
    this.memoryAdminHash = "";
  }
  isDatabaseConfigured() {
    return this.settings.configured && this.pool !== null;
  }
  async init() {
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
      charset: "utf8mb4"
    });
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
    const [usernameCols] = await pool.query(
      "SHOW COLUMNS FROM `cms_admin_auth` LIKE 'username'"
    );
    if (!usernameCols.length) {
      await pool.query(
        "ALTER TABLE `cms_admin_auth` ADD COLUMN `username` VARCHAR(80) NOT NULL DEFAULT 'adminprimalayan' AFTER `id`"
      );
    }
    this.pool = pool;
  }
  async getPublicCmsState() {
    if (!this.pool) {
      return this.memoryCmsState ? stripLeadsFromPublicCmsState(this.memoryCmsState) : null;
    }
    const [rows] = await this.pool.execute(
      "SELECT state_json FROM cms_site_state WHERE id = 1 LIMIT 1"
    );
    if (!rows.length) return null;
    const rawJson = String(rows[0].state_json || "");
    if (!rawJson) return null;
    const parsed = JSON.parse(rawJson);
    return stripLeadsFromPublicCmsState(parsed);
  }
  async getAdminState() {
    const publicState = await this.getPublicCmsState();
    const leads = await this.listLeads();
    return { state: publicState, leads };
  }
  async saveFullCmsState(incomingState) {
    const leadsRaw = Array.isArray(incomingState.leads) ? incomingState.leads : [];
    const sanitizedLeads = [];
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
      if (sanitizedLeads.length === 0) {
        await conn.execute("DELETE FROM customer_leads");
      } else {
        const placeholders = sanitizedLeads.map(() => "?").join(", ");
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
  async insertPublicLead(lead) {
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
  async listLeads() {
    if (!this.pool) {
      return [...this.memoryLeads];
    }
    const [rows] = await this.pool.execute(
      `SELECT id, full_name, company_or_home, phone, email, city,
              monthly_bill_idr, recommended_kwp, system_type, estimated_investment_idr,
              status, source, notes, follow_up_logs_json, created_at
       FROM customer_leads
       ORDER BY created_at DESC, updated_at DESC`
    );
    return rows.map((row) => {
      let logs = [];
      try {
        const parsedLogs = JSON.parse(String(row.follow_up_logs_json || "[]"));
        if (Array.isArray(parsedLogs)) logs = parsedLogs;
      } catch {
        logs = [];
      }
      return {
        id: String(row.id),
        fullName: String(row.full_name),
        companyOrHome: String(row.company_or_home),
        phone: String(row.phone),
        email: String(row.email || ""),
        city: String(row.city),
        monthlyBillIdr: Number(row.monthly_bill_idr || 0),
        recommendedKwp: Number(row.recommended_kwp || 0),
        systemType: row.system_type || "hybrid",
        estimatedInvestmentIdr: Number(row.estimated_investment_idr || 0),
        status: row.status || "Baru",
        source: String(row.source || "Form Website"),
        notes: String(row.notes || ""),
        followUpLogs: logs,
        createdAt: String(row.created_at)
      };
    });
  }
  async ensureDefaultAdminSeeded(defaultUsername, defaultPasswordHash) {
    if (!this.pool) {
      if (!this.memoryAdminHash) {
        this.memoryAdminUsername = defaultUsername;
        this.memoryAdminHash = defaultPasswordHash;
      }
      return;
    }
    await this.pool.execute(
      "INSERT IGNORE INTO cms_admin_auth (id, username, password_hash) VALUES (1, ?, ?)",
      [defaultUsername, defaultPasswordHash]
    );
  }
  async getAdminCredentialsRecord() {
    if (!this.pool) {
      if (!this.memoryAdminHash) return null;
      return {
        username: this.memoryAdminUsername || "adminprimalayan",
        passwordHash: this.memoryAdminHash
      };
    }
    const [rows] = await this.pool.execute(
      "SELECT username, password_hash FROM cms_admin_auth WHERE id = 1 LIMIT 1"
    );
    if (!rows.length) return null;
    const passwordHash = String(rows[0].password_hash || "");
    if (!passwordHash) return null;
    return {
      username: String(rows[0].username || "adminprimalayan").trim() || "adminprimalayan",
      passwordHash
    };
  }
  async updateAdminCredentials(username, passwordHash) {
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
  async getClaimedAdminPasswordHash() {
    const creds = await this.getAdminCredentialsRecord();
    return creds?.passwordHash || "";
  }
  async claimFirstRunAdminPassword(passwordHash) {
    if (!this.pool) {
      if (this.memoryAdminHash) return false;
      this.memoryAdminUsername = "adminprimalayan";
      this.memoryAdminHash = passwordHash;
      return true;
    }
    const [result] = await this.pool.execute(
      "INSERT IGNORE INTO cms_admin_auth (id, username, password_hash) VALUES (1, ?, ?)",
      ["adminprimalayan", passwordHash]
    );
    return result.affectedRows > 0;
  }
};

// src/utils/cpanelFolderHelper.ts
import fs from "node:fs";
import path from "node:path";
function listCpanelFolderFiles(rootDir) {
  if (!rootDir || !fs.existsSync(rootDir)) {
    return [];
  }
  const stat = fs.statSync(rootDir);
  if (!stat.isDirectory()) {
    return [];
  }
  const entries = [];
  const walk = (currentDir) => {
    const dirents = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const dirent of dirents) {
      if (dirent.name === "node_modules") continue;
      const fullPath = path.join(currentDir, dirent.name);
      if (dirent.isDirectory()) {
        walk(fullPath);
      } else if (dirent.isFile()) {
        const fileStat = fs.statSync(fullPath);
        const rel = path.relative(rootDir, fullPath).split(path.sep).join("/");
        entries.push({
          relativePath: rel,
          sizeBytes: fileStat.size
        });
      }
    }
  };
  walk(rootDir);
  entries.sort((a, b) => a.relativePath.localeCompare(b.relativePath));
  return entries;
}
function resolveSafeCpanelFilePath(rootDir, requestedRelativePath) {
  const cleaned = requestedRelativePath.trim().replace(/^\/+/, "");
  if (!cleaned || cleaned.includes("\0")) {
    return null;
  }
  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = path.resolve(resolvedRoot, cleaned);
  if (resolvedTarget !== resolvedRoot && !resolvedTarget.startsWith(`${resolvedRoot}${path.sep}`)) {
    return null;
  }
  if (!fs.existsSync(resolvedTarget) || !fs.statSync(resolvedTarget).isFile()) {
    return null;
  }
  return resolvedTarget;
}

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path2.dirname(__filename);
var RAW_PORT = (process.env.PORT || "").trim();
var IS_UNIX_SOCKET = Boolean(RAW_PORT && !/^\d+$/.test(RAW_PORT));
var PORT = IS_UNIX_SOCKET ? 0 : Number(RAW_PORT || 3e3);
var isProduction = process.env.NODE_ENV === "production";
var SESSION_SECRET = (process.env.SESSION_SECRET || "").trim() || crypto2.randomBytes(32).toString("hex");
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
      "MySQL initialization failed, using in-memory fallback:",
      err instanceof Error ? err.message : "connection error"
    );
  }
  try {
    await repository.ensureDefaultAdminSeeded(DEFAULT_ADMIN_USERNAME, DEFAULT_ADMIN_PASSWORD_HASH);
  } catch (err) {
    console.error(
      "Default admin seed check failed:",
      err instanceof Error ? err.message : "unknown"
    );
  }
  const app = express();
  app.set("trust proxy", 1);
  app.use(express.json({ limit: "6mb" }));
  const requireAdminAuth = (req, res, next) => {
    const token = extractBearerToken(req.headers.authorization);
    if (!verifyAdminBearerToken(token, SESSION_SECRET)) {
      res.status(401).json({ ok: false, error: "Autentikasi Admin CMS diperlukan." });
      return;
    }
    next();
  };
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "prima-solar-energi-web",
      databaseConfigured: repository.isDatabaseConfigured()
    });
  });
  app.get("/api/cms-public", async (_req, res) => {
    try {
      const state = await repository.getPublicCmsState();
      res.json({
        ok: true,
        databaseConfigured: repository.isDatabaseConfigured(),
        seeded: Boolean(state),
        state
      });
    } catch (err) {
      console.error("[cms-public] Load failed:", err instanceof Error ? err.message : "unknown");
      res.status(500).json({ ok: false, error: "Gagal memuat data website." });
    }
  });
  app.post("/api/leads", async (req, res) => {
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
      console.error("[leads] Save failed:", err instanceof Error ? err.message : "unknown");
      res.status(500).json({ ok: false, error: "Gagal menyimpan data prospek." });
    }
  });
  app.get("/api/admin/status", async (_req, res) => {
    try {
      const envPassword = (process.env.ADMIN_PASSWORD || "").trim();
      const envUsername = (process.env.ADMIN_USERNAME || "").trim();
      const creds = await repository.getAdminCredentialsRecord();
      res.json({
        ok: true,
        mode: envPassword ? "env" : "login",
        envOverride: Boolean(envPassword),
        usernameConfigured: Boolean(envUsername || creds?.username),
        databaseConfigured: repository.isDatabaseConfigured()
      });
    } catch {
      res.status(500).json({ ok: false, error: "Gagal memeriksa status Admin CMS." });
    }
  });
  app.post("/api/admin/login", async (req, res) => {
    const candidateUsername = typeof req.body?.username === "string" ? req.body.username.trim() : "";
    const candidatePassword = typeof req.body?.password === "string" ? req.body.password.trim() : "";
    if (!candidateUsername || !candidatePassword) {
      res.status(400).json({ ok: false, error: "Username dan password Admin CMS wajib diisi." });
      return;
    }
    try {
      const envPassword = (process.env.ADMIN_PASSWORD || "").trim();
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
          res.status(500).json({ ok: false, error: "Konfigurasi akun admin tidak ditemukan." });
          return;
        }
        activeUsername = creds.username;
        const userOk = verifyAdminUsernameMatch(candidateUsername, creds.username);
        const passOk = verifyAdminPasswordHash(candidatePassword, creds.passwordHash);
        isValid = userOk && passOk;
      }
      if (!isValid) {
        res.status(401).json({ ok: false, error: "Username atau password Admin CMS salah." });
        return;
      }
      const token = signAdminBearerToken(SESSION_SECRET);
      res.json({ ok: true, token, username: activeUsername });
    } catch {
      res.status(500).json({ ok: false, error: "Gagal memverifikasi login Admin CMS." });
    }
  });
  app.get("/api/admin/credentials", requireAdminAuth, async (_req, res) => {
    try {
      const envPassword = (process.env.ADMIN_PASSWORD || "").trim();
      const envUsername = (process.env.ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME).trim();
      const creds = await repository.getAdminCredentialsRecord();
      res.json({
        ok: true,
        username: envPassword ? envUsername : creds?.username || DEFAULT_ADMIN_USERNAME,
        envLocked: Boolean(envPassword),
        databaseConfigured: repository.isDatabaseConfigured()
      });
    } catch {
      res.status(500).json({ ok: false, error: "Gagal mengambil informasi akun admin." });
    }
  });
  app.post("/api/admin/change-password", requireAdminAuth, async (req, res) => {
    const envPassword = (process.env.ADMIN_PASSWORD || "").trim();
    if (envPassword) {
      res.status(403).json({
        ok: false,
        error: "Password admin sedang dikunci oleh variabel server ADMIN_PASSWORD. Kosongkan ADMIN_PASSWORD di cPanel agar password dapat diubah dari Admin Panel."
      });
      return;
    }
    const currentPassword = typeof req.body?.currentPassword === "string" ? req.body.currentPassword.trim() : "";
    if (!currentPassword) {
      res.status(400).json({ ok: false, error: "Password saat ini wajib diisi." });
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
        res.status(500).json({ ok: false, error: "Data akun admin tidak ditemukan." });
        return;
      }
      const currentValid = verifyAdminPasswordHash(currentPassword, creds.passwordHash);
      if (!currentValid) {
        res.status(401).json({ ok: false, error: "Password saat ini tidak sesuai." });
        return;
      }
      let nextUsername = creds.username;
      if (typeof req.body?.newUsername === "string" && req.body.newUsername.trim().length > 0) {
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
        message: "Username & password Admin CMS berhasil diperbarui."
      });
    } catch (err) {
      console.error(
        "[admin/change-password] Failed:",
        err instanceof Error ? err.message : "unknown"
      );
      res.status(500).json({ ok: false, error: "Gagal menyimpan password admin baru." });
    }
  });
  app.get("/api/admin/state", requireAdminAuth, async (_req, res) => {
    try {
      const data = await repository.getAdminState();
      res.json({
        ok: true,
        databaseConfigured: repository.isDatabaseConfigured(),
        state: data.state,
        leads: data.leads
      });
    } catch (err) {
      console.error("[admin/state GET] Failed:", err instanceof Error ? err.message : "unknown");
      res.status(500).json({ ok: false, error: "Gagal mengambil data Admin CMS." });
    }
  });
  app.put("/api/admin/state", requireAdminAuth, async (req, res) => {
    const incomingState = req.body?.state;
    if (!incomingState || typeof incomingState !== "object" || Array.isArray(incomingState)) {
      res.status(400).json({ ok: false, error: "Format state CMS tidak valid." });
      return;
    }
    try {
      await repository.saveFullCmsState(incomingState);
      res.json({
        ok: true,
        databaseConfigured: repository.isDatabaseConfigured()
      });
    } catch (err) {
      console.error("[admin/state PUT] Failed:", err instanceof Error ? err.message : "unknown");
      res.status(500).json({ ok: false, error: "Gagal menyimpan data CMS ke database." });
    }
  });
  const cpanelReadyDir = path2.resolve(__dirname, "cpanel-ready");
  app.get("/api/cpanel-ready/files", requireAdminAuth, (_req, res) => {
    try {
      const files = listCpanelFolderFiles(cpanelReadyDir);
      const totalBytes = files.reduce((acc, f) => acc + f.sizeBytes, 0);
      res.json({
        ok: true,
        available: files.length > 0,
        folderName: "cpanel-ready",
        totalFiles: files.length,
        totalBytes,
        files
      });
    } catch {
      res.status(500).json({ ok: false, error: "Gagal membaca daftar file folder cpanel-ready." });
    }
  });
  app.get("/api/cpanel-ready/file", requireAdminAuth, (req, res) => {
    const requestedPath = typeof req.query.path === "string" ? req.query.path : "";
    const resolved = resolveSafeCpanelFilePath(cpanelReadyDir, requestedPath);
    if (!resolved) {
      res.status(404).json({ ok: false, error: "File di folder cpanel-ready tidak ditemukan." });
      return;
    }
    const fileName = path2.basename(resolved);
    res.setHeader("Content-Disposition", `attachment; filename="${fileName.replace(/"/g, "")}"`);
    res.sendFile(resolved, { dotfiles: "allow" });
  });
  app.post("/api/contact-email", async (req, res) => {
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
      status: "Baru",
      source: "Form Kontak Kami"
    });
    if (leadCheck.ok) {
      try {
        await repository.insertPublicLead(leadCheck.lead);
      } catch (err) {
        console.error("[contact-email] DB lead save failed:", err instanceof Error ? err.message : "unknown");
      }
    }
    const smtpHost = (process.env.SMTP_HOST || "").trim();
    const smtpUser = (process.env.SMTP_USER || "").trim();
    const smtpPass = (process.env.SMTP_PASS || "").trim();
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpFrom = (process.env.SMTP_FROM || "").trim() || smtpUser || officialRecipient;
    const resendApiKey = (process.env.RESEND_API_KEY || "").trim();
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
          transport: "smtp",
          recipient: message.to,
          submissionId,
          lead: leadCheck.ok ? leadCheck.lead : void 0
        });
        return;
      } catch (err) {
        console.error("[contact-email] SMTP delivery failed:", err instanceof Error ? err.message : "unknown");
        res.status(502).json({
          ok: false,
          error: "Gagal mengirim email melalui server SMTP. Silakan coba lagi."
        });
        return;
      }
    }
    if (resendApiKey) {
      try {
        const resendFrom = (process.env.SMTP_FROM || "").trim() || "Prima Solar Energi <onboarding@resend.dev>";
        const resendResp = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json"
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
          transport: "resend",
          recipient: message.to,
          submissionId,
          lead: leadCheck.ok ? leadCheck.lead : void 0
        });
        return;
      } catch (err) {
        console.error("[contact-email] Resend delivery failed:", err instanceof Error ? err.message : "unknown");
        res.status(502).json({
          ok: false,
          error: "Gagal mengirim email melalui layanan Resend. Silakan coba lagi."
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
      lead: leadCheck.ok ? leadCheck.lead : void 0
    });
  });
  const hasViteConfig = fs2.existsSync(path2.resolve(__dirname, "vite.config.ts"));
  if (!isProduction && hasViteConfig) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const publicWebDir = path2.resolve(__dirname, "public_web");
    const distDir = fs2.existsSync(publicWebDir) ? publicWebDir : path2.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexFile = path2.join(distDir, "index.html");
      if (fs2.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build output not found.");
      }
    });
  }
  if (IS_UNIX_SOCKET) {
    app.listen(RAW_PORT, () => {
      console.log(`Prima Solar Energi server listening on socket ${RAW_PORT}`);
    });
  } else {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Prima Solar Energi server listening on http://0.0.0.0:${PORT}`);
    });
  }
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
