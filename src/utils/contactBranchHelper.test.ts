import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_BRAND_PARTNERS,
  DEFAULT_CENTRAL_WHATSAPP_DISPLAY,
  LEGACY_CENTRAL_WHATSAPP_DISPLAY,
  applyCentralWhatsAppUpdate,
  buildWhatsAppLink,
  createBrandPartnerRecord,
  createGeoBranchRecord,
  mergeMissingSeedFaqs,
  migrateLegacyCmsState,
  removeGeoBranchRecord,
  updateBranchWhatsApp
} from './contactBranchHelper';
import { AppCmsState, GeoBranch } from '../types/solar';

const SAMPLE_HQ_BRANCH: GeoBranch = {
  id: 'geo-jkt-hq',
  city: 'Jakarta Utara (Kantor Pusat)',
  province: 'DKI Jakarta',
  slug: 'pasang-panel-surya-jakarta-pusat',
  address: 'Ruko Grand Boutique Center Blok B No. 3-4, Jln. Mangga Dua Raya, Jakarta Utara 14430',
  phone: '021-26648999',
  whatsapp: DEFAULT_CENTRAL_WHATSAPP_DISPLAY,
  whatsappLink: 'https://wa.me/6289684268209',
  peakSunHours: 4.4,
  completedProjectsCount: 145,
  totalInstalledMw: 10.8,
  localSeoTitle: 'Kantor Pusat Prima Solar Energi Jakarta Utara',
  localSeoDescription: 'Kantor pusat PT. Primalayan Citra Mandiri',
  coordinates: { lat: -6.1352, lng: 106.8315 },
  mapPos: { x: 251, y: 261 }
};

const SAMPLE_BEKASI_BRANCH: GeoBranch = {
  ...SAMPLE_HQ_BRANCH,
  id: 'geo-bekasi',
  city: 'Bekasi',
  province: 'Jawa Barat',
  whatsapp: '+62 896-3755-0525',
  whatsappLink: 'https://wa.me/6289637550525'
};

const SAMPLE_CMS_STATE = {
  siteSettings: {
    companyName: 'Prima Solar Energi',
    legalEntity: 'PT. Primalayan Citra Mandiri',
    tagline: 'Solusi PLTS',
    heroTitle: 'Hero',
    heroSubtitle: 'Sub',
    heroCtaPrimary: 'CTA1',
    heroCtaSecondary: 'CTA2',
    address: 'Jakarta Utara',
    phone: '021-26648999',
    whatsapp: DEFAULT_CENTRAL_WHATSAPP_DISPLAY,
    email: 'primasolarenergy@datascrip.co.id',
    operatingHours: '08.00-17.00',
    aesiMemberCode: 'AESI',
    isoCertification: 'ISO 9001:2015',
    aboutHistory: '2008',
    servicePointsCount: 263,
    yearsExperience: 18
  },
  geoBranches: [SAMPLE_HQ_BRANCH, SAMPLE_BEKASI_BRANCH],
  siteCopy: {
    'contact.hq.waButton': `Chat WhatsApp Kantor Pusat (${DEFAULT_CENTRAL_WHATSAPP_DISPLAY})`
  },
  siteCopyEn: {
    'contact.hq.waButton': `Chat Head Office WhatsApp (${DEFAULT_CENTRAL_WHATSAPP_DISPLAY})`
  }
} as unknown as AppCmsState;

test('buildWhatsAppLink normalizes Indonesian numbers to wa.me URL', () => {
  assert.equal(buildWhatsAppLink('+62 896-8426-8209'), 'https://wa.me/6289684268209');
  assert.equal(buildWhatsAppLink('0812-3456-7890'), 'https://wa.me/6281234567890');
  assert.equal(buildWhatsAppLink(''), 'https://wa.me/6289684268209');
});

test('initialData uses new central WhatsApp +62 896-8426-8209, includes brandPartners, and excludes geo-fatmawati', () => {
  const initialDataSource = fs.readFileSync(
    path.join(process.cwd(), 'src/data/initialData.ts'),
    'utf8'
  );
  assert.ok(initialDataSource.includes('whatsapp: DEFAULT_CENTRAL_WHATSAPP_DISPLAY'));
  assert.ok(initialDataSource.includes('brandPartners: DEFAULT_BRAND_PARTNERS'));
  assert.equal(initialDataSource.includes("id: 'geo-fatmawati'"), false);
  assert.equal(initialDataSource.includes('6289610003384'), false);
});

test('DEFAULT_BRAND_PARTNERS references uploaded Canon, Lenovo, ASUS, MSI, LONGi, Sungrow, and Trina logos directly', () => {
  const byId = new Map(DEFAULT_BRAND_PARTNERS.map((b) => [b.id, b]));
  assert.equal(
    byId.get('brand-canon')?.logoUrl,
    '/assets/aistudio/CANON_AUTHORISED_DISTRIBUTOR_1_1_RGB_f5b4a9ee.png'
  );
  assert.equal(
    byId.get('brand-lenovo')?.logoUrl,
    '/assets/aistudio/Logo_Lenovo_207e2c84.jpg'
  );
  assert.equal(
    byId.get('brand-asus')?.logoUrl,
    '/assets/aistudio/Logo_ASUS_6d4c800b.jpg'
  );
  assert.equal(
    byId.get('brand-msi')?.logoUrl,
    '/assets/aistudio/Logo_MSI_bd3df1cd.jpg'
  );
  assert.equal(
    byId.get('brand-longi')?.logoUrl,
    '/assets/aistudio/longi_924edb38.png'
  );
  assert.equal(
    byId.get('brand-sungrow')?.logoUrl,
    '/assets/aistudio/sungrow-logo-1024x133_3228f145.webp'
  );
  assert.equal(
    byId.get('brand-trina')?.logoUrl,
    '/assets/aistudio/Trina_Solar_logo.svg_a4f99a06.webp'
  );
});

test('createGeoBranchRecord and removeGeoBranchRecord manage branches cleanly', () => {
  const created = createGeoBranchRecord(
    {
      city: 'Yogyakarta',
      province: 'DI Yogyakarta',
      address: 'Jl. Magelang KM 5, Sleman, Yogyakarta',
      whatsapp: '+62 811-5555-777',
      peakSunHours: 4.7,
      lat: -7.7956,
      lng: 110.3695
    },
    SAMPLE_CMS_STATE.geoBranches
  );

  assert.equal(created.id, 'geo-yogyakarta');
  assert.equal(created.slug, 'pasang-panel-surya-yogyakarta');
  assert.equal(created.whatsappLink, 'https://wa.me/628115555777');
  assert.ok(created.mapPos.x > 0 && created.mapPos.y > 0);

  const afterAdd = [...SAMPLE_CMS_STATE.geoBranches, created];
  assert.equal(afterAdd.length, SAMPLE_CMS_STATE.geoBranches.length + 1);

  const updated = updateBranchWhatsApp(afterAdd, 'geo-yogyakarta', '+62 812-0000-1111');
  assert.equal(
    updated.find((b) => b.id === 'geo-yogyakarta')?.whatsappLink,
    'https://wa.me/6281200001111'
  );

  const afterRemove = removeGeoBranchRecord(updated, 'geo-yogyakarta');
  assert.equal(afterRemove.length, SAMPLE_CMS_STATE.geoBranches.length);
  assert.equal(afterRemove.find((b) => b.id === 'geo-yogyakarta'), undefined);
});

test('applyCentralWhatsAppUpdate syncs siteSettings, HQ branch, and ID/EN CTA labels', () => {
  const updated = applyCentralWhatsAppUpdate(SAMPLE_CMS_STATE, '+62 811-9988-7766');
  assert.equal(updated.siteSettings.whatsapp, '+62 811-9988-7766');
  const hq = updated.geoBranches.find((b) => b.id === 'geo-jkt-hq');
  assert.equal(hq?.whatsapp, '+62 811-9988-7766');
  assert.equal(hq?.whatsappLink, 'https://wa.me/6281199887766');
  assert.equal(
    updated.siteCopy['contact.hq.waButton'],
    'Chat WhatsApp Kantor Pusat (+62 811-9988-7766)'
  );
  assert.equal(
    updated.siteCopyEn['contact.hq.waButton'],
    'Chat Head Office WhatsApp (+62 811-9988-7766)'
  );
});

test('migrateLegacyCmsState removes geo-fatmawati and upgrades old default WhatsApp number', () => {
  const legacy: AppCmsState = {
    ...SAMPLE_CMS_STATE,
    siteSettings: {
      ...SAMPLE_CMS_STATE.siteSettings,
      whatsapp: LEGACY_CENTRAL_WHATSAPP_DISPLAY
    },
    geoBranches: [
      {
        ...SAMPLE_HQ_BRANCH,
        whatsapp: LEGACY_CENTRAL_WHATSAPP_DISPLAY,
        whatsappLink: 'https://wa.me/6289610003384'
      },
      {
        ...SAMPLE_BEKASI_BRANCH,
        id: 'geo-fatmawati',
        city: 'Fatmawati (Jakarta Selatan)'
      }
    ]
  };

  const migrated = migrateLegacyCmsState(legacy);
  assert.equal(migrated.siteSettings?.whatsapp, DEFAULT_CENTRAL_WHATSAPP_DISPLAY);
  assert.equal(migrated.geoBranches?.length, 1);
  assert.equal(migrated.geoBranches?.[0].whatsapp, DEFAULT_CENTRAL_WHATSAPP_DISPLAY);
  assert.equal(migrated.geoBranches?.[0].whatsappLink, 'https://wa.me/6289684268209');
});

test('createBrandPartnerRecord builds valid new brand partner entry', () => {
  const brand = createBrandPartnerRecord({
    name: 'Schneider Electric',
    roleId: 'Mitra Proteksi Kelistrikan AC/DC',
    roleEn: 'Electrical Protection Partner',
    logoUrl: 'https://example.com/schneider.png'
  });
  assert.ok(brand.id.startsWith('brand-schneider-electric-'));
  assert.equal(brand.name, 'Schneider Electric');
  assert.equal(brand.logoUrl, 'https://example.com/schneider.png');
});


test('mergeMissingSeedFaqs preserves existing custom FAQs and appends new GEO FAQs', () => {
  const merged = mergeMissingSeedFaqs(
    [{ id: 'faq-geo-1', question: 'Custom Q', answer: 'Custom A', category: 'Teknis' }],
    [
      { id: 'faq-geo-1', question: 'Old Q', answer: 'Old A', category: 'Teknis' },
      { id: 'faq-geo-17', question: 'Apakah PLTS bisa pake baterai?', answer: 'Ya', category: 'Teknis' }
    ]
  );
  assert.equal(merged.length, 2);
  assert.equal(merged[0].question, 'Custom Q');
  assert.equal(merged[1].id, 'faq-geo-17');
});

