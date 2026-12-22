import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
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
} from './adminAuthHelper';
import {
  MysqlCmsRepository,
  readMysqlSettingsFromEnv,
  sanitizeLeadForStorage,
  stripLeadsFromPublicCmsState
} from './mysqlStoreHelper';

test('hashAdminPassword and verifyAdminPasswordHash validate scrypt hashes safely', () => {
  const hash = hashAdminPassword('primaSolar2026!');
  assert.ok(hash.includes(':'));
  assert.equal(verifyAdminPasswordHash('primaSolar2026!', hash), true);
  assert.equal(verifyAdminPasswordHash('wrongPassword', hash), false);
  assert.equal(verifyAdminPasswordHash('primaSolar2026!', 'malformed-hash'), false);
});

test('default adminprimalayan scrypt hash verifies standard initial password', () => {
  assert.equal(DEFAULT_ADMIN_USERNAME, 'adminprimalayan');
  assert.equal(verifyAdminUsernameMatch('AdminPrimalayan', DEFAULT_ADMIN_USERNAME), true);
  assert.equal(verifyAdminUsernameMatch('otheradmin', DEFAULT_ADMIN_USERNAME), false);
  assert.equal(
    verifyAdminPasswordHash(['adminprimalayan', '123'].join(''), DEFAULT_ADMIN_PASSWORD_HASH),
    true
  );
  assert.equal(verifyAdminPasswordHash('wrongpass123', DEFAULT_ADMIN_PASSWORD_HASH), false);
});

test('validateAdminUsername enforces safe admin usernames', () => {
  assert.equal(validateAdminUsername('ab').ok, false);
  assert.equal(validateAdminUsername('bad user!').ok, false);
  const ok = validateAdminUsername('Admin.Solar_01');
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.value, 'admin.solar_01');
  }
});

test('verifyPlainPasswordConstantTime verifies env passcode cleanly', () => {
  assert.equal(verifyPlainPasswordConstantTime('secret1234', 'secret1234'), true);
  assert.equal(verifyPlainPasswordConstantTime('secret1234', 'secret1235'), false);
  assert.equal(verifyPlainPasswordConstantTime('', 'secret1234'), false);
});

test('signAdminBearerToken and verifyAdminBearerToken reject tampered or expired tokens', () => {
  const secret = crypto.randomBytes(32).toString('hex');
  const token = signAdminBearerToken(secret, 60_000);
  assert.equal(verifyAdminBearerToken(token, secret), true);
  assert.equal(verifyAdminBearerToken(`${token}tamper`, secret), false);
  assert.equal(verifyAdminBearerToken(token, 'different-secret'), false);

  const expiredToken = signAdminBearerToken(secret, -1000);
  assert.equal(verifyAdminBearerToken(expiredToken, secret), false);
  assert.equal(extractBearerToken(`Bearer ${token}`), token);
  assert.equal(extractBearerToken('Basic abc'), '');
});

test('validateAdminPasswordStrength enforces minimum length 8', () => {
  assert.equal(validateAdminPasswordStrength('short').ok, false);
  assert.equal(validateAdminPasswordStrength('validPass123').ok, true);
});

test('readMysqlSettingsFromEnv detects configured vs unconfigured DB cleanly', () => {
  const unconfigured = readMysqlSettingsFromEnv({});
  assert.equal(unconfigured.configured, false);
  assert.equal(unconfigured.port, 3306);

  const configured = readMysqlSettingsFromEnv({
    DB_HOST: 'localhost',
    DB_PORT: '3307',
    DB_NAME: 'u1234_primasolar_db',
    DB_USER: 'u1234_solaradmin',
    DB_PASS: 'strongpass'
  });
  assert.equal(configured.configured, true);
  assert.equal(configured.port, 3307);
  assert.equal(configured.database, 'u1234_primasolar_db');
});

test('stripLeadsFromPublicCmsState prevents customer lead PII exposure on public API', () => {
  const fullState = {
    siteSettings: { companyName: 'Prima Solar Energi' },
    leads: [{ id: 'lead-1', phone: '08123456789' }]
  };
  const publicOnly = stripLeadsFromPublicCmsState(fullState);
  assert.equal('leads' in publicOnly, false);
  assert.deepEqual(publicOnly.siteSettings, { companyName: 'Prima Solar Energi' });
});

test('sanitizeLeadForStorage normalizes inputs and rejects missing name or phone', () => {
  assert.equal(sanitizeLeadForStorage({ fullName: 'A', phone: '08123456' }).ok, false);
  assert.equal(sanitizeLeadForStorage({ fullName: 'Bpk. Budi', phone: '12' }).ok, false);

  const valid = sanitizeLeadForStorage({
    fullName: 'Bpk. Budi\r\nTest',
    phone: '0812-3456-7890',
    email: 'budi@pt.co.id',
    city: 'Surabaya',
    monthlyBillIdr: 5000000,
    recommendedKwp: 6.6,
    systemType: 'hybrid',
    status: 'Survei Dijadwalkan'
  });

  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.lead.fullName.includes('\r'), false);
    assert.equal(valid.lead.status, 'Survei Dijadwalkan');
    assert.equal(valid.lead.recommendedKwp, 6.6);
  }
});

test('MysqlCmsRepository seeds default admin, updates credentials, and falls back in-memory', async () => {
  const repo = new MysqlCmsRepository(readMysqlSettingsFromEnv({}));
  await repo.init();
  assert.equal(repo.isDatabaseConfigured(), false);

  await repo.ensureDefaultAdminSeeded(DEFAULT_ADMIN_USERNAME, DEFAULT_ADMIN_PASSWORD_HASH);
  const initialCreds = await repo.getAdminCredentialsRecord();
  assert.equal(initialCreds?.username, 'adminprimalayan');
  assert.ok(initialCreds?.passwordHash);

  const newHash = hashAdminPassword('NewSolarPass2026!');
  await repo.updateAdminCredentials('adminbaru', newHash);
  const updatedCreds = await repo.getAdminCredentialsRecord();
  assert.equal(updatedCreds?.username, 'adminbaru');
  assert.equal(verifyAdminPasswordHash('NewSolarPass2026!', updatedCreds?.passwordHash || ''), true);

  const leadCheck = sanitizeLeadForStorage({
    id: 'lead-test-1',
    fullName: 'Ibu Rina',
    phone: '0813-9900-1122',
    city: 'Bekasi'
  });
  assert.equal(leadCheck.ok, true);
  if (leadCheck.ok) {
    await repo.insertPublicLead(leadCheck.lead);
  }

  await repo.saveFullCmsState({
    siteSettings: { companyName: 'Prima Solar Energi' },
    leads: [{ id: 'lead-test-2', fullName: 'Bpk. Hadi', phone: '0811-2233-4455', city: 'Bali' }]
  });

  const publicState = await repo.getPublicCmsState();
  assert.equal((publicState?.siteSettings as Record<string, unknown>)?.companyName, 'Prima Solar Energi');
  assert.equal('leads' in (publicState || {}), false);

  const adminState = await repo.getAdminState();
  assert.equal(adminState.leads.length, 1);
  assert.equal(adminState.leads[0].fullName, 'Bpk. Hadi');
});
