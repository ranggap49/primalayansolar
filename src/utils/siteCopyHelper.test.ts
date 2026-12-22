import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_COPY_FIELDS, SITE_COPY_PAGES } from '../data/siteCopyCatalog';
import { SITE_COPY_EN_DEFAULTS } from '../data/siteCopyEnDefaults';
import {
  buildDefaultSiteCopy,
  buildDefaultSiteCopyEn,
  getCopyText,
  getCopyEnText,
  getLocalizedCopyText,
  searchSiteCopyFields,
  groupSiteCopyBySection,
  countModifiedCopyFields,
  countModifiedCopyEnFields
} from './siteCopyHelper';

test('SITE_COPY_FIELDS has unique keys and covers all 7 public website pages', () => {
  const keys = SITE_COPY_FIELDS.map((f) => f.key);
  assert.equal(new Set(keys).size, keys.length, 'Every site copy key must be unique');

  for (const page of SITE_COPY_PAGES) {
    const pageFields = SITE_COPY_FIELDS.filter((f) => f.page === page.id);
    assert.ok(
      pageFields.length >= 6,
      `Page "${page.id}" should expose at least 6 editable text fields, found ${pageFields.length}`
    );
  }
});

test('every single SITE_COPY_FIELDS key has a non-empty English default translation', () => {
  const missing: string[] = [];
  for (const field of SITE_COPY_FIELDS) {
    const enVal = SITE_COPY_EN_DEFAULTS[field.key];
    if (!enVal || !enVal.trim()) {
      missing.push(field.key);
    }
  }
  assert.deepEqual(missing, [], `Missing English defaults for keys: ${missing.join(', ')}`);
});

test('buildDefaultSiteCopy and getCopyText resolve customized text and safely fall back to default', () => {
  const defaults = buildDefaultSiteCopy();
  assert.equal(Object.keys(defaults).length, SITE_COPY_FIELDS.length);

  const customMap = {
    ...defaults,
    'about.header.title': 'Judul Tentang Kami Terbaru 2026'
  };

  assert.equal(getCopyText(customMap, 'about.header.title'), 'Judul Tentang Kami Terbaru 2026');
  assert.equal(
    getCopyText({ 'about.header.title': '   ' }, 'about.header.title'),
    defaults['about.header.title']
  );
  assert.equal(getCopyText(undefined, 'unknown.key', 'Fallback Teks'), 'Fallback Teks');
});

test('getLocalizedCopyText resolves ID and custom EN text independently with safe fallback', () => {
  const idCopy = { 'contact.form.title': 'Judul Form Indonesia Custom' };
  const enCopy = { 'contact.form.title': 'Custom English Contact Form Heading' };

  assert.equal(
    getLocalizedCopyText(idCopy, enCopy, 'id', 'contact.form.title'),
    'Judul Form Indonesia Custom'
  );
  assert.equal(
    getLocalizedCopyText(idCopy, enCopy, 'en', 'contact.form.title'),
    'Custom English Contact Form Heading'
  );
  assert.equal(
    getLocalizedCopyText(idCopy, {}, 'en', 'contact.form.title'),
    getCopyEnText(undefined, 'contact.form.title')
  );
});

test('searchSiteCopyFields filters by page and matches ID or EN live edited values', () => {
  const byPage = searchSiteCopyFields(SITE_COPY_FIELDS, 'brosur', '');
  assert.ok(byPage.length > 0);
  assert.ok(byPage.every((f) => f.page === 'brosur'));

  const customCopy = {
    'contact.form.title': 'Permintaan Audit Energi Surya Pabrik Cikarang'
  };
  const foundByCustomValue = searchSiteCopyFields(
    SITE_COPY_FIELDS,
    'semua',
    'audit energi surya pabrik',
    customCopy
  );
  assert.equal(foundByCustomValue.length, 1);
  assert.equal(foundByCustomValue[0].key, 'contact.form.title');

  const customCopyEn = {
    'services.header.title': 'Turnkey Commercial Solar Engineering 2026'
  };
  const foundByEnValue = searchSiteCopyFields(
    SITE_COPY_FIELDS,
    'semua',
    'commercial solar engineering 2026',
    customCopy,
    customCopyEn
  );
  assert.equal(foundByEnValue.length, 1);
  assert.equal(foundByEnValue[0].key, 'services.header.title');
});

test('groupSiteCopyBySection preserves section order and countModifiedCopyFields / En count edits accurately', () => {
  const homeFields = searchSiteCopyFields(SITE_COPY_FIELDS, 'beranda', '');
  const groups = groupSiteCopyBySection(homeFields);
  assert.ok(groups.length >= 6, 'Beranda should be organized into clear logical sections');

  const defaults = buildDefaultSiteCopy();
  assert.equal(countModifiedCopyFields(defaults), 0);

  const modified = {
    ...defaults,
    'home.hero.card1Title': 'PLTS Industri Baru',
    'contact.header.title': 'Hubungi Kami 24 Jam'
  };
  assert.equal(countModifiedCopyFields(modified), 2);
  assert.equal(countModifiedCopyFields(modified, 'beranda'), 1);
  assert.equal(countModifiedCopyFields(modified, 'kontak-kami'), 1);
  assert.equal(countModifiedCopyFields(modified, 'brosur'), 0);

  const defaultsEn = buildDefaultSiteCopyEn();
  assert.equal(countModifiedCopyEnFields(defaultsEn), 0);
  const modifiedEn = {
    ...defaultsEn,
    'home.hero.card1Title': 'Industrial Solar Rooftop 2026'
  };
  assert.equal(countModifiedCopyEnFields(modifiedEn), 1);
  assert.equal(countModifiedCopyEnFields(modifiedEn, 'beranda'), 1);
  assert.equal(countModifiedCopyEnFields(modifiedEn, 'brosur'), 0);
});
