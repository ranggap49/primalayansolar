import React, { useEffect, useState } from 'react';
import { BrandLogo, BrandLogoId, BRAND_LOGO_INTRINSIC_BOX } from './BrandLogo';
import {
  computeNormalizedImgPlacement,
  computeOpticalLogoBox,
  detectInkBoundsFromRgba,
  NormalizedImgPlacement,
  OpticalBoxOptions
} from '../utils/logoProportionHelper';

interface NormalizedBrandLogoProps {
  name: string;
  logoUrl?: string;
  fallbackBrandKey?: string;
  options?: OpticalBoxOptions;
}

export const NormalizedBrandLogo: React.FC<NormalizedBrandLogoProps> = ({
  name,
  logoUrl,
  fallbackBrandKey,
  options
}) => {
  const [placement, setPlacement] = useState<NormalizedImgPlacement | null>(null);

  useEffect(() => {
    setPlacement(null);
  }, [logoUrl]);

  if (logoUrl) {
    const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
      const img = e.currentTarget;
      const natW = img.naturalWidth || 200;
      const natH = img.naturalHeight || 60;

      // Measure non-background ink bounds at a fast, crisp offscreen scale
      let detected = { minX: 0, minY: 0, width: natW, height: natH };
      try {
        const sampleScale = Math.min(1, 360 / Math.max(natW, natH, 1));
        const sampleW = Math.max(1, Math.round(natW * sampleScale));
        const sampleH = Math.max(1, Math.round(natH * sampleScale));
        const canvas = document.createElement('canvas');
        canvas.width = sampleW;
        canvas.height = sampleH;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (ctx) {
          ctx.drawImage(img, 0, 0, sampleW, sampleH);
          const imageData = ctx.getImageData(0, 0, sampleW, sampleH);
          const sampleBounds = detectInkBoundsFromRgba(imageData.data, sampleW, sampleH);
          detected = {
            minX: sampleBounds.minX / sampleScale,
            minY: sampleBounds.minY / sampleScale,
            width: sampleBounds.width / sampleScale,
            height: sampleBounds.height / sampleScale
          };
        }
      } catch {
        // Cross-origin URL without CORS headers: fall back to full natural box sizing
        detected = { minX: 0, minY: 0, width: natW, height: natH };
      }

      setPlacement(computeNormalizedImgPlacement(natW, natH, detected, options));
    };

    return (
      <div
        className="flex items-center justify-center relative shrink-0"
        style={
          placement
            ? {
                width: `${placement.boxWidth}px`,
                height: `${placement.boxHeight}px`
              }
            : { maxWidth: '148px', maxHeight: '42px' }
        }
      >
        <img
          src={logoUrl}
          alt={`${name} Official Logo`}
          onLoad={handleImageLoad}
          className="block select-none pointer-events-none shrink-0"
          style={
            placement
              ? {
                  width: `${placement.renderedImgWidth}px`,
                  height: `${placement.renderedImgHeight}px`,
                  maxWidth: 'none',
                  maxHeight: 'none',
                  transform: `translate(${placement.offsetX}px, ${placement.offsetY}px)`
                }
              : {
                  maxHeight: '42px',
                  maxWidth: '148px',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain'
                }
          }
        />
      </div>
    );
  }

  const brandKey = (fallbackBrandKey as BrandLogoId) || 'longi';
  const intrinsic = BRAND_LOGO_INTRINSIC_BOX[brandKey] || { width: 160, height: 42 };
  const box = computeOpticalLogoBox(intrinsic.width, intrinsic.height, options);

  return (
    <BrandLogo
      brandId={brandKey}
      className="block shrink-0"
      style={{
        width: `${box.width}px`,
        height: `${box.height}px`
      }}
    />
  );
};
