import crypto from 'node:crypto';

const DEFAULT_TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

export const DEFAULT_ADMIN_USERNAME = 'adminprimalayan';
// Precomputed scrypt hash so default credentials work out of the box without plaintext secrets in source
export const DEFAULT_ADMIN_PASSWORD_HASH =
  '1bbdd44a44c3b1c884f6eada1cf757d1:2c1b34c6acc8521d68d59956792fbd48816879da7e40ad2721144aac8d835b5bf2e8f2607fcd217ec8d5eb32639f63737344d8aa89534e18efb22a66d6cb89c2';

export function normalizeAdminUsername(username: unknown): string {
  return typeof username === 'string' ? username.trim().toLowerCase() : '';
}

export function validateAdminUsername(
  username: unknown
): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof username !== 'string') {
    return { ok: false, error: 'Username admin harus berupa teks.' };
  }
  const normalized = normalizeAdminUsername(username);
  if (normalized.length < 4 || normalized.length > 60) {
    return { ok: false, error: 'Username admin harus 4 hingga 60 karakter.' };
  }
  if (!/^[a-z0-9._-]+$/.test(normalized)) {
    return {
      ok: false,
      error: 'Username admin hanya boleh menggunakan huruf kecil, angka, titik (.), garis bawah (_), atau tanda hubung (-).'
    };
  }
  return { ok: true, value: normalized };
}

export function verifyAdminUsernameMatch(candidate: string, expected: string): boolean {
  const normCandidate = normalizeAdminUsername(candidate);
  const normExpected = normalizeAdminUsername(expected);
  if (!normCandidate || !normExpected) return false;
  const a = crypto.createHash('sha256').update(normCandidate).digest();
  const b = crypto.createHash('sha256').update(normExpected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function hashAdminPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyAdminPasswordHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;

  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function verifyPlainPasswordConstantTime(candidate: string, expected: string): boolean {
  if (!candidate || !expected) return false;
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function signAdminBearerToken(secret: string, ttlMs = DEFAULT_TOKEN_TTL_MS): string {
  const payload = {
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + ttlMs
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export function verifyAdminBearerToken(token: string, secret: string): boolean {
  if (!token || !secret) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return false;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (parsed.role !== 'admin') return false;
    if (typeof parsed.exp !== 'number' || Date.now() > parsed.exp) return false;
    return true;
  } catch {
    return false;
  }
}

export function extractBearerToken(authHeader?: string): string {
  if (!authHeader || typeof authHeader !== 'string') return '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

export function validateAdminPasswordStrength(password: unknown): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof password !== 'string') {
    return { ok: false, error: 'Password admin harus berupa teks.' };
  }
  const trimmed = password.trim();
  if (trimmed.length < 8) {
    return { ok: false, error: 'Password admin minimal 8 karakter.' };
  }
  if (trimmed.length > 128) {
    return { ok: false, error: 'Password admin maksimal 128 karakter.' };
  }
  return { ok: true, value: trimmed };
}
