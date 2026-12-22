import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSavingsPercent,
  createNewTestimonial,
  filterTestimonialsList,
  moveTestimonialItem
} from './testimonialHelper';

const SAMPLE_TESTIMONIALS = [
  createNewTestimonial({
    id: 't-1',
    clientName: 'Ir. Hendra Wijaya',
    companyOrResidence: 'PT. Sinar Manufaktur',
    city: 'Bekasi',
    sector: 'Industri',
    capacityKwp: 450,
    billBeforeIdr: 120000000,
    billAfterIdr: 36000000,
    quoteId: 'Tagihan listrik pabrik turun 70% setelah pemasangan PLTS atap pabrik.'
  }),
  createNewTestimonial({
    id: 't-2',
    clientName: 'Ibu Ratna Dewi',
    companyOrResidence: 'Villa Seminyak Sanctuary',
    city: 'Bali',
    sector: 'Komersial',
    capacityKwp: 16.5,
    billBeforeIdr: 5500000,
    billAfterIdr: 1650000,
    quoteId: 'PLTS Hybrid bebas mati lampu 24 jam untuk villa di Bali.'
  }),
  createNewTestimonial({
    id: 't-3',
    clientName: 'Bpk. Dimas Pratama',
    companyOrResidence: 'Hunian Fatmawati',
    city: 'Jakarta Selatan',
    sector: 'Residensial',
    capacityKwp: 11,
    billBeforeIdr: 3500000,
    billAfterIdr: 1050000,
    quoteId: 'Monitoring kWh langsung dari smartphone sangat akurat.'
  })
];

test('calculateSavingsPercent computes accurate savings and guards zero/negative bills', () => {
  assert.equal(calculateSavingsPercent(10000000, 3000000), 70);
  assert.equal(calculateSavingsPercent(5000000, 5000000), 0);
  assert.equal(calculateSavingsPercent(5000000, 7000000), 0);
  assert.equal(calculateSavingsPercent(0, 100000), 0);
});

test('createNewTestimonial auto-computes savingsPercent from before/after bills', () => {
  const created = createNewTestimonial({
    clientName: 'Budi Santoso',
    billBeforeIdr: 20000000,
    billAfterIdr: 6000000
  });
  assert.equal(created.clientName, 'Budi Santoso');
  assert.equal(created.savingsPercent, 70);
  assert.equal(created.rating, 5);
});

test('moveTestimonialItem reorders safely and ignores out-of-bounds moves', () => {
  const movedDown = moveTestimonialItem(SAMPLE_TESTIMONIALS, 0, 1);
  assert.equal(movedDown[0].id, 't-2');
  assert.equal(movedDown[1].id, 't-1');

  const unchanged = moveTestimonialItem(SAMPLE_TESTIMONIALS, 0, -1);
  assert.equal(unchanged[0].id, 't-1');
});

test('filterTestimonialsList filters by sector and keyword query', () => {
  const industrial = filterTestimonialsList(SAMPLE_TESTIMONIALS, 'Industri', '');
  assert.equal(industrial.length, 1);
  assert.equal(industrial[0].id, 't-1');

  const byCity = filterTestimonialsList(SAMPLE_TESTIMONIALS, 'Semua', 'Bali');
  assert.equal(byCity.length, 1);
  assert.equal(byCity[0].clientName, 'Ibu Ratna Dewi');
});
