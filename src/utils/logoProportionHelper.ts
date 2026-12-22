export interface OpticalBoxOptions {
  targetArea?: number;
  maxWidth?: number;
  maxHeight?: number;
  minWidth?: number;
  minHeight?: number;
}

export interface OpticalBoxSize {
  width: number;
  height: number;
}

export interface InkBounds {
  minX: number;
  minY: number;
  width: number;
  height: number;
}

export interface NormalizedImgPlacement {
  boxWidth: number;
  boxHeight: number;
  renderedImgWidth: number;
  renderedImgHeight: number;
  offsetX: number;
  offsetY: number;
}

export const DEFAULT_OPTICAL_LOGO_OPTIONS: Required<OpticalBoxOptions> = {
  targetArea: 5200,
  maxWidth: 156,
  maxHeight: 42,
  minWidth: 92,
  minHeight: 28
};

/**
 * Computes optically proportional logo dimensions using an equalized visual-area
 * curve bounded by crisp container limits so tall/compact marks (e.g. Canon)
 * and ultra-wide wordmarks (e.g. MSI, Sungrow, Trina) feel balanced side by side.
 */
export function computeOpticalLogoBox(
  contentWidth: number,
  contentHeight: number,
  options: OpticalBoxOptions = {}
): OpticalBoxSize {
  const {
    targetArea,
    maxWidth,
    maxHeight,
    minWidth,
    minHeight
  } = { ...DEFAULT_OPTICAL_LOGO_OPTIONS, ...options };

  if (
    !Number.isFinite(contentWidth) ||
    !Number.isFinite(contentHeight) ||
    contentWidth <= 0 ||
    contentHeight <= 0
  ) {
    return { width: 132, height: 38 };
  }

  const aspect = contentWidth / contentHeight;
  let width = Math.sqrt(targetArea * aspect);
  let height = width / aspect;

  if (width > maxWidth) {
    width = maxWidth;
    height = width / aspect;
  }
  if (height > maxHeight) {
    height = maxHeight;
    width = height * aspect;
  }

  if (width < minWidth) {
    const candidateH = minWidth / aspect;
    if (candidateH <= maxHeight) {
      width = minWidth;
      height = candidateH;
    }
  }
  if (height < minHeight) {
    const candidateW = minHeight * aspect;
    if (candidateW <= maxWidth) {
      height = minHeight;
      width = candidateW;
    }
  }

  return {
    width: Number(width.toFixed(2)),
    height: Number(height.toFixed(2))
  };
}

/**
 * Scans an RGBA pixel buffer (from canvas ImageData) to find the tight
 * bounding box of non-background logo ink pixels.
 */
export function detectInkBoundsFromRgba(
  pixels: Uint8ClampedArray,
  width: number,
  height: number
): InkBounds {
  const fallback: InkBounds = { minX: 0, minY: 0, width, height };
  if (width <= 0 || height <= 0 || pixels.length < width * height * 4) {
    return fallback;
  }

  const sampleCoords: [number, number][] = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1]
  ];

  let transparentCorners = 0;
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  let opaqueCorners = 0;

  for (const [cx, cy] of sampleCoords) {
    const idx = (cy * width + cx) * 4;
    const a = pixels[idx + 3];
    if (a < 24) {
      transparentCorners += 1;
    } else {
      opaqueCorners += 1;
      bgR += pixels[idx];
      bgG += pixels[idx + 1];
      bgB += pixels[idx + 2];
    }
  }

  const useAlphaOnly = transparentCorners >= 3 || opaqueCorners === 0;
  const meanBgR = opaqueCorners > 0 ? bgR / opaqueCorners : 255;
  const meanBgG = opaqueCorners > 0 ? bgG / opaqueCorners : 255;
  const meanBgB = opaqueCorners > 0 ? bgB / opaqueCorners : 255;

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const a = pixels[idx + 3];
      if (a < 24) continue;

      if (!useAlphaOnly) {
        const diff = Math.max(
          Math.abs(pixels[idx] - meanBgR),
          Math.abs(pixels[idx + 1] - meanBgG),
          Math.abs(pixels[idx + 2] - meanBgB)
        );
        if (diff <= 30) continue;
      }

      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  const cw = maxX - minX + 1;
  const ch = maxY - minY + 1;
  if (maxX < minX || maxY < minY || cw < 4 || ch < 4) {
    return fallback;
  }

  return { minX, minY, width: cw, height: ch };
}

/**
 * Given the full raster dimensions and its detected ink bounds, computes the
 * optical target box plus the CSS image size & offset required to display the
 * ink centered at uniform optical proportion without altering img.src.
 */
export function computeNormalizedImgPlacement(
  naturalWidth: number,
  naturalHeight: number,
  bounds: InkBounds,
  options: OpticalBoxOptions = {}
): NormalizedImgPlacement {
  const safeNatW = naturalWidth > 0 ? naturalWidth : 200;
  const safeNatH = naturalHeight > 0 ? naturalHeight : 60;
  const safeBoundsW = bounds.width > 0 ? bounds.width : safeNatW;
  const safeBoundsH = bounds.height > 0 ? bounds.height : safeNatH;

  const box = computeOpticalLogoBox(safeBoundsW, safeBoundsH, options);
  const scale = box.width / safeBoundsW;

  const renderedImgWidth = Number((safeNatW * scale).toFixed(2));
  const renderedImgHeight = Number((safeNatH * scale).toFixed(2));

  const inkCenterX = bounds.minX + safeBoundsW / 2;
  const inkCenterY = bounds.minY + safeBoundsH / 2;
  const offsetX = Number(((safeNatW / 2 - inkCenterX) * scale).toFixed(2));
  const offsetY = Number(((safeNatH / 2 - inkCenterY) * scale).toFixed(2));

  return {
    boxWidth: box.width,
    boxHeight: box.height,
    renderedImgWidth,
    renderedImgHeight,
    offsetX,
    offsetY
  };
}
