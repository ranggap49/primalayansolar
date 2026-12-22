export const OFFICIAL_CONTACT_RECIPIENT = 'primasolarenergy@datascrip.co.id';

export type ContactSystemType = 'on-grid' | 'hybrid' | 'off-grid';

export interface ValidatedContactEmailPayload {
  fullName: string;
  companyOrHome: string;
  phone: string;
  email: string;
  city: string;
  systemType: ContactSystemType;
  monthlyBillIdr: number;
  recommendedKwp: number;
  estimatedInvestmentIdr: number;
  notes: string;
}

export type ContactValidationResult =
  | { ok: true; data: ValidatedContactEmailPayload }
  | { ok: false; error: string };

export interface BuiltContactEmailMessage {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

const VALID_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function stripHeaderControlChars(value: string, maxLength = 160): string {
  return value.replace(/[\r\n\t\0]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function sanitizeMultilineText(value: string, maxLength = 1500): string {
  return value.replace(/\0/g, '').replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

export function escapeHtmlForEmail(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function resolveOfficialRecipient(configuredRecipient?: string): string {
  const candidate = stripHeaderControlChars(configuredRecipient || '', 160);
  if (candidate && VALID_EMAIL_REGEX.test(candidate)) {
    return candidate;
  }
  return OFFICIAL_CONTACT_RECIPIENT;
}

export function validateAndSanitizeContactPayload(body: unknown): ContactValidationResult {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Payload formulir tidak valid.' };
  }

  const raw = body as Record<string, unknown>;
  const fullName = stripHeaderControlChars(typeof raw.fullName === 'string' ? raw.fullName : '', 120);
  const phone = stripHeaderControlChars(typeof raw.phone === 'string' ? raw.phone : '', 40);

  if (!fullName || fullName.length < 2) {
    return { ok: false, error: 'Nama lengkap wajib diisi minimal 2 karakter.' };
  }
  if (!phone || phone.length < 6) {
    return { ok: false, error: 'Nomor WhatsApp/telepon wajib diisi.' };
  }

  const rawEmail = stripHeaderControlChars(typeof raw.email === 'string' ? raw.email : '', 160);
  if (rawEmail && !VALID_EMAIL_REGEX.test(rawEmail)) {
    return { ok: false, error: 'Format alamat email tidak valid.' };
  }

  const companyOrHome =
    stripHeaderControlChars(typeof raw.companyOrHome === 'string' ? raw.companyOrHome : '', 140) ||
    'Hunian / Perusahaan';
  const city =
    stripHeaderControlChars(typeof raw.city === 'string' ? raw.city : '', 100) ||
    'Jakarta Utara (Kantor Pusat)';

  const rawSystemType = typeof raw.systemType === 'string' ? raw.systemType : 'hybrid';
  const systemType: ContactSystemType =
    rawSystemType === 'on-grid' || rawSystemType === 'off-grid' || rawSystemType === 'hybrid'
      ? rawSystemType
      : 'hybrid';

  const monthlyBillRaw = Number(raw.monthlyBillIdr);
  const monthlyBillIdr =
    Number.isFinite(monthlyBillRaw) && monthlyBillRaw >= 0
      ? Math.min(Math.round(monthlyBillRaw), 10_000_000_000)
      : 0;

  const recommendedKwpRaw = Number(raw.recommendedKwp);
  const recommendedKwp =
    Number.isFinite(recommendedKwpRaw) && recommendedKwpRaw > 0
      ? Number(Math.min(recommendedKwpRaw, 50_000).toFixed(1))
      : 2.2;

  const estimatedInvestmentRaw = Number(raw.estimatedInvestmentIdr);
  const estimatedInvestmentIdr =
    Number.isFinite(estimatedInvestmentRaw) && estimatedInvestmentRaw >= 0
      ? Math.min(Math.round(estimatedInvestmentRaw), 500_000_000_000)
      : 0;

  const notes =
    sanitizeMultilineText(typeof raw.notes === 'string' ? raw.notes : '', 1500) ||
    'Permintaan konsultasi & survei dari halaman Kontak Kami.';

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

export function buildDirectContactEmailMessage(
  payload: ValidatedContactEmailPayload,
  configuredRecipient?: string
): BuiltContactEmailMessage {
  const to = resolveOfficialRecipient(configuredRecipient);
  const systemLabel =
    payload.systemType === 'hybrid'
      ? 'PLTS Hybrid (+ Baterai)'
      : payload.systemType === 'off-grid'
      ? 'PLTS Off-Grid Mandiri'
      : 'PLTS On-Grid';
  const formattedBill = new Intl.NumberFormat('id-ID').format(payload.monthlyBillIdr);
  const formattedInvestment = new Intl.NumberFormat('id-ID').format(payload.estimatedInvestmentIdr);

  const subject = stripHeaderControlChars(
    `[Konsultasi PLTS Website] ${payload.fullName} - ${payload.companyOrHome} (${payload.city})`,
    200
  );

  const text = [
    'Permintaan Konsultasi & Survei PLTS Baru - Prima Solar Energi',
    '============================================================',
    `Nama Lengkap       : ${payload.fullName}`,
    `Perusahaan/Hunian  : ${payload.companyOrHome}`,
    `Nomor WhatsApp     : ${payload.phone}`,
    `Email Klien        : ${payload.email || '-'}`,
    `Cabang Tujuan      : ${payload.city}`,
    `Tipe Sistem PLTS   : ${systemLabel}`,
    `Est. Kapasitas     : ${payload.recommendedKwp} kWp`,
    `Tagihan PLN / Bln  : Rp ${formattedBill}`,
    `Est. Investasi     : Rp ${formattedInvestment}`,
    '',
    'Pesan / Kebutuhan Khusus:',
    payload.notes
  ].join('\n');

  const html = `
<!DOCTYPE html>
<html lang="id">
<body style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 640px; margin: 0 auto; padding: 20px;">
  <div style="background: #0b1528; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
    <div style="font-size: 12px; font-weight: bold; color: #fbbf24; text-transform: uppercase;">Prima Solar Energi — PT. Primalayan Citra Mandiri</div>
    <h2 style="margin: 6px 0 0; font-size: 18px;">Permintaan Konsultasi &amp; Survei PLTS Baru</h2>
  </div>
  <div style="border: 1px solid #cbd5e1; border-top: none; padding: 20px 24px; border-radius: 0 0 12px 12px; background: #ffffff;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 8px 0; color: #475569; width: 170px;"><strong>Nama Lengkap</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.fullName)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Perusahaan / Hunian</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.companyOrHome)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Nomor WhatsApp</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.phone)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Email Klien</strong></td><td style="padding: 8px 0;">${escapeHtmlForEmail(payload.email || '-')}</td></tr>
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
    replyTo: payload.email ? stripHeaderControlChars(payload.email, 160) : undefined,
    subject,
    text,
    html
  };
}
