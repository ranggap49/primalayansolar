import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INDONESIA_LANDMASSES,
  INDONESIA_MAP_CONFIG,
  MAP_SUN_POSITION,
  buildPolygonPathFromLatLng,
  getBranchMapPoint,
  getClampedLabelX,
  projectIndonesiaCoord
} from './indonesiaMapData';

const CANONICAL_BRANCHES = [
  { id: 'geo-jkt-hq', city: 'Jakarta Utara (Kantor Pusat)', lat: -6.1352, lng: 106.8315 },
  { id: 'geo-bekasi', city: 'Bekasi', lat: -6.2383, lng: 106.9756 },
  { id: 'geo-bandung', city: 'Bandung', lat: -6.9175, lng: 107.6191 },
  { id: 'geo-semarang', city: 'Semarang', lat: -6.9667, lng: 110.4167 },
  { id: 'geo-surabaya', city: 'Surabaya', lat: -7.2575, lng: 112.7521 },
  { id: 'geo-bali', city: 'Bali', lat: -8.6705, lng: 115.2126 },
  { id: 'geo-medan', city: 'Medan', lat: 3.5952, lng: 98.6722 },
  { id: 'geo-padang', city: 'Padang', lat: -0.9471, lng: 100.4172 },
  { id: 'geo-palembang', city: 'Palembang', lat: -2.9761, lng: 104.7754 },
  { id: 'geo-balikpapan', city: 'Balikpapan', lat: -1.2379, lng: 116.8529 },
  { id: 'geo-manado', city: 'Manado', lat: 1.4748, lng: 124.8421 },
  { id: 'geo-makassar', city: 'Makassar', lat: -5.1477, lng: 119.4327 },
  { id: 'geo-kendari', city: 'Kendari', lat: -3.9985, lng: 122.5129 },
  { id: 'geo-ambon', city: 'Ambon', lat: -3.6954, lng: 128.1814 }
] as const;

function pointInRing(lat: number, lng: number, ring: Array<[number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][1];
    const yi = ring[i][0];
    const xj = ring[j][1];
    const yj = ring[j][0];

    const intersect =
      yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

test('all projected Indonesia coastlines stay cleanly inside 900x380 viewBox', () => {
  const indonesiaLandmasses = INDONESIA_LANDMASSES.filter((item) => item.region === 'indonesia');
  assert.equal(indonesiaLandmasses.length, 7);

  for (const landmass of indonesiaLandmasses) {
    for (const ring of landmass.rings) {
      const path = buildPolygonPathFromLatLng(ring);
      assert.ok(path.startsWith('M ') && path.endsWith(' Z'));
      assert.ok(!path.includes('NaN'), `NaN detected in ${landmass.id}`);

      for (const [lat, lng] of ring) {
        const pt = projectIndonesiaCoord(lat, lng);
        assert.ok(
          pt.x >= 20 && pt.x <= INDONESIA_MAP_CONFIG.viewBoxWidth - 20,
          `${landmass.id} point x=${pt.x} out of bounds`
        );
        assert.ok(
          pt.y >= 20 && pt.y <= INDONESIA_MAP_CONFIG.viewBoxHeight - 15,
          `${landmass.id} point y=${pt.y} out of bounds`
        );
      }
    }
  }
});

test('every one of the 14 geoBranches sits geographically inside its Indonesian island polygon', () => {
  const indonesiaRings = INDONESIA_LANDMASSES.filter((item) => item.region === 'indonesia').flatMap(
    (item) => item.rings
  );

  assert.equal(CANONICAL_BRANCHES.length, 14);

  for (const branch of CANONICAL_BRANCHES) {
    const insideAnyIsland = indonesiaRings.some((ring) =>
      pointInRing(branch.lat, branch.lng, ring)
    );
    assert.ok(
      insideAnyIsland,
      `Branch ${branch.city} (${branch.lat}, ${branch.lng}) landed outside Indonesian island landmass`
    );
  }
});

test('geographical E-W and N-S ordering holds across projected branch coordinates', () => {
  const byId = new Map<string, (typeof CANONICAL_BRANCHES)[number]>(
    CANONICAL_BRANCHES.map((b) => [b.id, b])
  );
  const pt = (id: string) => {
    const b = byId.get(id)!;
    return getBranchMapPoint(b.id, b.lat, b.lng);
  };

  assert.ok(pt('geo-medan').x < pt('geo-padang').x);
  assert.ok(pt('geo-padang').x < pt('geo-palembang').x);
  assert.ok(pt('geo-palembang').x < pt('geo-jkt-hq').x);
  assert.ok(pt('geo-jkt-hq').x < pt('geo-semarang').x);
  assert.ok(pt('geo-semarang').x < pt('geo-surabaya').x);
  assert.ok(pt('geo-surabaya').x < pt('geo-bali').x);
  assert.ok(pt('geo-bali').x < pt('geo-balikpapan').x);
  assert.ok(pt('geo-balikpapan').x < pt('geo-makassar').x);
  assert.ok(pt('geo-makassar').x < pt('geo-kendari').x);
  assert.ok(pt('geo-kendari').x < pt('geo-ambon').x);

  assert.ok(pt('geo-manado').y < pt('geo-balikpapan').y);
  assert.ok(pt('geo-balikpapan').y < pt('geo-makassar').y);
  assert.ok(pt('geo-makassar').y < pt('geo-bali').y);
});

test('Jabodetabek cluster remains visually distinct while staying tightly grouped', () => {
  const branches = ['geo-jkt-hq', 'geo-bekasi'].map((id) => {
    const b = CANONICAL_BRANCHES.find((item) => item.id === id)!;
    return getBranchMapPoint(b.id, b.lat, b.lng);
  });

  const [jkt, bekasi] = branches;
  const distJktBek = Math.hypot(jkt.x - bekasi.x, jkt.y - bekasi.y);

  assert.ok(distJktBek >= 5 && distJktBek <= 16, `Jakarta-Bekasi spacing ${distJktBek}`);
});

test('tooltip horizontal clamping and sun orb position stay safely inside viewBox', () => {
  assert.ok(MAP_SUN_POSITION.x > 400 && MAP_SUN_POSITION.x < 560);
  assert.ok(MAP_SUN_POSITION.y > 30 && MAP_SUN_POSITION.y < 85);

  assert.equal(getClampedLabelX(40, 148, 900, 10), 84);
  assert.equal(getClampedLabelX(870, 148, 900, 10), 816);
  assert.equal(getClampedLabelX(450, 148, 900, 10), 450);
});
