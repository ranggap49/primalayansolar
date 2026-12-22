import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeOpticalLogoBox,
  detectInkBoundsFromRgba,
  computeNormalizedImgPlacement
} from './logoProportionHelper.ts';

test('computeOpticalLogoBox balances visual area across all 8 portfolio brands', () => {
  const brands = [
    { name: 'Canon', w: 2578, h: 976 },
    { name: 'Lenovo', w: 230, h: 78 },
    { name: 'ASUS', w: 433, h: 116 },
    { name: 'MSI', w: 277, h: 68 },
    { name: 'LONGi', w: 158, h: 45 },
    { name: 'Huawei', w: 164, h: 41 },
    { name: 'Sungrow', w: 178, h: 35 },
    { name: 'Trina', w: 168, h: 33 }
  ];

  const boxes = brands.map((b) => ({
    name: b.name,
    ...computeOpticalLogoBox(b.w, b.h)
  }));

  for (const box of boxes) {
    assert.ok(box.width <= 156, `${box.name} width ${box.width} should stay <= 156`);
    assert.ok(box.height <= 42, `${box.name} height ${box.height} should stay <= 42`);
    assert.ok(box.height >= 28, `${box.name} height ${box.height} should stay >= 28`);
    const area = box.width * box.height;
    assert.ok(area >= 4500 && area <= 5600, `${box.name} optical area ${area} should be balanced`);
  }
});

test('detectInkBoundsFromRgba strips surrounding white JPEG border cleanly', () => {
  const w = 100;
  const h = 50;
  const buf = new Uint8ClampedArray(w * h * 4);
  // Fill entire buffer opaque white
  for (let i = 0; i < buf.length; i += 4) {
    buf[i] = 255;
    buf[i + 1] = 255;
    buf[i + 2] = 255;
    buf[i + 3] = 255;
  }
  // Paint solid dark red ink in box x:[20..79], y:[10..39] (size 60x30)
  for (let y = 10; y <= 39; y++) {
    for (let x = 20; x <= 79; x++) {
      const idx = (y * w + x) * 4;
      buf[idx] = 204;
      buf[idx + 1] = 0;
      buf[idx + 2] = 0;
      buf[idx + 3] = 255;
    }
  }

  const bounds = detectInkBoundsFromRgba(buf, w, h);
  assert.deepEqual(bounds, { minX: 20, minY: 10, width: 60, height: 30 });
});

test('detectInkBoundsFromRgba strips transparent border on PNG assets', () => {
  const w = 80;
  const h = 40;
  const buf = new Uint8ClampedArray(w * h * 4); // alpha=0 everywhere
  for (let y = 8; y <= 31; y++) {
    for (let x = 10; x <= 69; x++) {
      const idx = (y * w + x) * 4;
      buf[idx] = 10;
      buf[idx + 1] = 10;
      buf[idx + 2] = 10;
      buf[idx + 3] = 255;
    }
  }

  const bounds = detectInkBoundsFromRgba(buf, w, h);
  assert.deepEqual(bounds, { minX: 10, minY: 8, width: 60, height: 24 });
});

test('computeNormalizedImgPlacement scales compensated whitespace and centers asymmetric ink', () => {
  // Asymmetric padding inside 300x100 natural image: ink is [60..259] x [10..69] -> 200x60
  const placement = computeNormalizedImgPlacement(300, 100, {
    minX: 60,
    minY: 10,
    width: 200,
    height: 60
  });

  // 200x60 aspect = 3.333 => box ~131.66 x 39.5
  assert.ok(placement.boxWidth > 125 && placement.boxWidth < 140);
  assert.ok(placement.boxHeight > 36 && placement.boxHeight < 42);
  // Full image width must scale larger than optical box because padding was stripped
  assert.ok(placement.renderedImgWidth > placement.boxWidth * 1.4);
  // Asymmetric horizontal padding (60 left vs 40 right) shifts image left (negative offsetX)
  assert.ok(placement.offsetX < 0);
  // Asymmetric vertical padding (10 top vs 30 bottom) shifts image down (positive offsetY)
  assert.ok(placement.offsetY > 0);
});
