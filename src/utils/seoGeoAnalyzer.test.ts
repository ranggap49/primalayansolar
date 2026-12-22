import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeWordingSeoGeo,
  analyzeArticleSeoGeo,
  sanitizeArticleHtml,
  buildWhatsAppFollowUpUrl,
  exportLeadsToCsv,
  slugifyText
} from './seoGeoAnalyzer';
import { CustomerLead } from '../types/solar';

test('analyzeWordingSeoGeo scores optimized PLTS + GEO wording high and detects keywords', () => {
  const text =
    'Vendor PLTS Indonesia & EPC PLTS resmi untuk PLTS atap pabrik di Jakarta dan Jawa Barat. Hemat 60% listrik dengan panel surya 100 kWp (ROI 4 tahun, ISO 9001:2015).';
  const result = analyzeWordingSeoGeo(text);

  assert.equal(result.level, 'Optimal SEO & GEO');
  assert.ok(result.overallScore >= 75, `Expected score >= 75, got ${result.overallScore}`);
  assert.ok(result.matchedKeywords.length >= 3);
  const lowerMatched = result.matchedKeywords.map((k) => k.toLowerCase());
  assert.equal(new Set(lowerMatched).size, lowerMatched.length, 'matchedKeywords must be deduplicated case-insensitively');
  assert.ok(result.geoSignals.includes('indonesia'));
  assert.ok(result.geoSignals.includes('jakarta'));
  assert.ok(result.dataSignals.length >= 2);
});

test('analyzeWordingSeoGeo flags short non-optimized text and provides keyword suggestions', () => {
  const result = analyzeWordingSeoGeo('Selamat datang.');

  assert.equal(result.lengthStatus, 'pendek');
  assert.equal(result.level, 'Perlu Optimasi');
  assert.ok(result.suggestedKeywords.length >= 4);
  assert.ok(result.suggestedKeywords.includes('PLTS'));
});

test('analyzeArticleSeoGeo evaluates checklist items and computes read time', () => {
  const longBody =
    '<h2>Panduan Biaya Pemasangan PLTS Industri 100 kWp di Jakarta</h2>' +
    '<p>Sebagai Vendor PLTS Indonesia terpercaya sejak 2008 dengan sertifikasi ISO 9001:2015, kami membantu pabrik menekan tagihan PLN hingga 60% dengan ROI investasi PLTS 4 tahun. ' +
    'Instalasi panel surya 100 kWp menghasilkan 11.475 kWh per bulan dan mengurangi emisi CO2 hingga 120 Ton per tahun di kawasan industri Cikarang, Bekasi, dan Jawa Barat. ' +
    'Proses EPC PLTS resmi meliputi konsultasi PLTS, survey PLTS, perencanaan desain teknis, perizinan SLO NIDI, serta layanan maintenance PLTS dan after sales PLTS nasional.</p>' +
    '<img src="https://example.com/solar.jpg" alt="PLTS Atap Pabrik" />';

  const result = analyzeArticleSeoGeo({
    title: 'Panduan Biaya Pemasangan PLTS Industri 100 kWp di Jakarta',
    slug: 'panduan-biaya-pemasangan-plts-industri-100-kwp-jakarta',
    focusKeyword: 'PLTS Industri',
    metaTitle: 'Panduan Biaya Pemasangan PLTS Industri 100 kWp di Jakarta',
    metaDescription:
      'Pelajari rincian biaya pemasangan PLTS industri 100 kWp di Jakarta dan Jawa Barat beserta simulasi ROI investasi PLTS 4 tahun bersama Prima Solar Energi.',
    htmlContent: longBody,
    featuredImage: 'https://example.com/featured.jpg',
    tags: ['PLTS Industri', 'ROI PLTS', 'Jakarta']
  });

  assert.ok(result.overallScore >= 80, `Expected high article score, got ${result.overallScore}`);
  assert.equal(result.level, 'Optimal SEO & GEO');
  assert.equal(result.checks.find((c) => c.id === 'focus-title')?.passed, true);
  assert.equal(result.checks.find((c) => c.id === 'focus-slug')?.passed, true);
  assert.equal(result.checks.find((c) => c.id === 'media')?.passed, true);
  assert.equal(result.checks.find((c) => c.id === 'geo-data')?.passed, true);
});

test('sanitizeArticleHtml strips scripts, event handlers, and javascript URLs while keeping formatting', () => {
  const dirty =
    '<h2>Judul Aman</h2><p onclick="alert(1)">Teks <strong>tebal</strong></p>' +
    '<script>window.hacked = true;</script>' +
    '<a href="javascript:alert(1)">Link Buruk</a>' +
    '<img src="data:image/png;base64,iVBORw0KGgo=" onerror="alert(2)" alt="Foto PLTS" />';

  const clean = sanitizeArticleHtml(dirty);

  assert.ok(clean.includes('<h2>Judul Aman</h2>'));
  assert.ok(clean.includes('<strong>tebal</strong>'));
  assert.ok(clean.includes('data:image/png;base64,iVBORw0KGgo='));
  assert.equal(clean.includes('<script'), false);
  assert.equal(clean.includes('onclick'), false);
  assert.equal(clean.includes('onerror'), false);
  assert.equal(clean.includes('javascript:'), false);
});

test('buildWhatsAppFollowUpUrl normalizes Indonesian numbers and encodes lead info', () => {
  const sampleLead: CustomerLead = {
    id: 'lead-1',
    fullName: 'Budi Santoso',
    companyOrHome: 'PT. Maju Jaya',
    phone: '0812-3456-7890',
    email: 'budi@majujaya.co.id',
    city: 'Bekasi',
    monthlyBillIdr: 25000000,
    recommendedKwp: 80,
    systemType: 'on-grid',
    estimatedInvestmentIdr: 1056000000,
    status: 'Baru',
    notes: 'Minta jadwal survei',
    createdAt: '2026-11-10 09:00'
  };

  const url = buildWhatsAppFollowUpUrl(sampleLead);
  assert.ok(url.startsWith('https://wa.me/6281234567890?text='));
  assert.ok(decodeURIComponent(url).includes('Budi Santoso'));
  assert.ok(decodeURIComponent(url).includes('80 kWp'));
  assert.ok(decodeURIComponent(url).includes('Bekasi'));
});

test('exportLeadsToCsv escapes commas and quotes properly', () => {
  const sampleLead: CustomerLead = {
    id: 'lead-csv-1',
    fullName: 'Siti, S.T.',
    companyOrHome: 'CV "Surya" Makmur',
    phone: '0811-9988-7766',
    email: 'siti@surya.id',
    city: 'Surabaya',
    monthlyBillIdr: 15000000,
    recommendedKwp: 45,
    systemType: 'hybrid',
    estimatedInvestmentIdr: 877500000,
    status: 'Dihubungi',
    notes: 'Follow up minggu depan, minta brosur',
    createdAt: '2026-11-12 11:30',
    source: 'Form Kontak Kami',
    nextFollowUpDate: '2026-11-18',
    followUpLogs: [
      {
        id: 'fu-1',
        createdAt: '2026-11-12 14:00',
        channel: 'WhatsApp',
        note: 'Sudah kirim estimasi awal'
      }
    ]
  };

  const csv = exportLeadsToCsv([sampleLead]);
  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines[0].includes('Status,Jumlah Follow-Up,Follow-Up Berikutnya'));
  assert.ok(lines[1].includes('"Siti, S.T."'));
  assert.ok(lines[1].includes('"CV ""Surya"" Makmur"'));
  assert.ok(lines[1].includes('2026-11-18'));
});

test('slugifyText removes accents and special characters cleanly', () => {
  assert.equal(
    slugifyText('Cara Menghitung ROI PLTS & Biaya 100 kWp!'),
    'cara-menghitung-roi-plts-biaya-100-kwp'
  );
});
