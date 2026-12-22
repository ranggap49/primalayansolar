import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFICIAL_CONTACT_RECIPIENT,
  buildDirectContactEmailMessage,
  escapeHtmlForEmail,
  resolveOfficialRecipient,
  validateAndSanitizeContactPayload
} from './contactEmailServerHelper';

test('validateAndSanitizeContactPayload accepts valid submission and strips CRLF from header fields', () => {
  const result = validateAndSanitizeContactPayload({
    fullName: 'Bpk. Budi\r\nBcc: attacker@evil.test',
    companyOrHome: 'PT. Sinar Energi\nIndonesia',
    phone: '+62 812-3456-7890',
    email: 'budi@sinar.co.id',
    city: 'Surabaya',
    systemType: 'hybrid',
    monthlyBillIdr: 8500000,
    recommendedKwp: 12.4,
    estimatedInvestmentIdr: 230000000,
    notes: 'Mohon survei atap gudang <script>alert(1)</script>'
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.fullName.includes('\r'), false);
    assert.equal(result.data.fullName.includes('\n'), false);
    assert.equal(result.data.companyOrHome.includes('\n'), false);
    assert.equal(result.data.email, 'budi@sinar.co.id');
    assert.equal(result.data.systemType, 'hybrid');
  }
});

test('validateAndSanitizeContactPayload rejects missing name/phone or invalid email', () => {
  assert.equal(validateAndSanitizeContactPayload({ fullName: 'A', phone: '081234567' }).ok, false);
  assert.equal(validateAndSanitizeContactPayload({ fullName: 'Budi', phone: '123' }).ok, false);
  assert.equal(
    validateAndSanitizeContactPayload({
      fullName: 'Budi Santoso',
      phone: '08123456789',
      email: 'not-an-email'
    }).ok,
    false
  );
});

test('buildDirectContactEmailMessage targets official recipient and escapes HTML script tags', () => {
  const validated = validateAndSanitizeContactPayload({
    fullName: 'Ibu Sari <Admin>',
    companyOrHome: 'PT. Karya Jaya',
    phone: '0811-2233-4455',
    email: 'sari@karyajaya.co.id',
    city: 'Jakarta Utara (Kantor Pusat)',
    systemType: 'on-grid',
    monthlyBillIdr: 12000000,
    recommendedKwp: 16.5,
    estimatedInvestmentIdr: 214500000,
    notes: 'Butuh penawaran resmi <script>evil()</script>'
  });

  assert.equal(validated.ok, true);
  if (validated.ok) {
    const emailMsg = buildDirectContactEmailMessage(validated.data);
    assert.equal(emailMsg.to, OFFICIAL_CONTACT_RECIPIENT);
    assert.equal(emailMsg.to, 'primasolarenergy@datascrip.co.id');
    assert.equal(emailMsg.replyTo, 'sari@karyajaya.co.id');
    assert.equal(emailMsg.html.includes('<script>'), false);
    assert.ok(emailMsg.html.includes('&lt;script&gt;evil()&lt;/script&gt;'));
    assert.ok(emailMsg.html.includes('Ibu Sari &lt;Admin&gt;'));
  }
});

test('resolveOfficialRecipient falls back safely to official corporate address', () => {
  assert.equal(resolveOfficialRecipient(''), OFFICIAL_CONTACT_RECIPIENT);
  assert.equal(resolveOfficialRecipient('invalid-email'), OFFICIAL_CONTACT_RECIPIENT);
  assert.equal(
    resolveOfficialRecipient('primasolarenergy@datascrip.co.id'),
    'primasolarenergy@datascrip.co.id'
  );
});

test('escapeHtmlForEmail neutralizes HTML special characters', () => {
  assert.equal(escapeHtmlForEmail('<img src="x" onerror=\'alert(1)\'>&'), '&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&#39;&gt;&amp;');
});
