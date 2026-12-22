import React from 'react';

interface RealisticHeroSunDefsProps {
  idPrefix: string;
}

/**
 * Photorealistic optical solar gradients & Gaussian bloom filters for SVG hero scenes.
 */
export const RealisticHeroSunDefs: React.FC<RealisticHeroSunDefsProps> = ({ idPrefix }) => (
  <>
    <filter id={`${idPrefix}-sun-bloom-wide`} x="-120%" y="-120%" width="340%" height="340%">
      <feGaussianBlur stdDeviation="20" />
    </filter>
    <filter id={`${idPrefix}-sun-bloom-mid`} x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="7" />
    </filter>
    <filter id={`${idPrefix}-sun-core-feather`} x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="2.6" />
    </filter>
    <filter id={`${idPrefix}-sun-streak-blur`} x="-60%" y="-160%" width="220%" height="420%">
      <feGaussianBlur stdDeviation="1.4" />
    </filter>

    <radialGradient id={`${idPrefix}-sun-scatter`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
      <stop offset="16%" stopColor="#FFFBEB" stopOpacity="0.78" />
      <stop offset="38%" stopColor="#FDE68A" stopOpacity="0.38" />
      <stop offset="68%" stopColor="#F59E0B" stopOpacity="0.12" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>

    <radialGradient id={`${idPrefix}-sun-photosphere`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
      <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.98" />
      <stop offset="72%" stopColor="#FFF9DB" stopOpacity="0.92" />
      <stop offset="88%" stopColor="#FDE047" stopOpacity="0.65" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>

    <radialGradient id={`${idPrefix}-lens-bokeh`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.06" />
      <stop offset="72%" stopColor="#FDE047" stopOpacity="0.2" />
      <stop offset="92%" stopColor="#38BDF8" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
    </radialGradient>

    <linearGradient id={`${idPrefix}-optical-streak`} x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0" />
      <stop offset="28%" stopColor="#FEF3C7" stopOpacity="0.22" />
      <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.72" />
      <stop offset="72%" stopColor="#FEF3C7" stopOpacity="0.22" />
      <stop offset="100%" stopColor="#FFFBEB" stopOpacity="0" />
    </linearGradient>
  </>
);

interface RealisticHeroSunProps {
  idPrefix: string;
  cx?: number;
  cy?: number;
  sunRaysEnabled: boolean;
  isAnimated: boolean;
}

/**
 * Photorealistic optical sun with atmospheric scattering, feathered incandescent
 * photosphere, and subtle camera diffraction starburst (no cartoon spokes or borders).
 */
export const RealisticHeroSun: React.FC<RealisticHeroSunProps> = ({
  idPrefix,
  cx = 800,
  cy = 82,
  sunRaysEnabled,
  isAnimated
}) => {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Wide Atmospheric Scattering Bloom */}
      <circle
        cx="0"
        cy="0"
        r="175"
        fill={`url(#${idPrefix}-sun-scatter)`}
        opacity="0.78"
        className={isAnimated ? 'animate-sun-corona' : ''}
      />

      {/* Warm Solar Corona Diffusion */}
      <circle
        cx="0"
        cy="0"
        r="62"
        fill={`url(#${idPrefix}-sun-scatter)`}
        filter={`url(#${idPrefix}-sun-bloom-wide)`}
        opacity="0.95"
      />

      {/* Subtle Realistic Camera Lens Starburst / Diffraction Streaks */}
      {sunRaysEnabled && (
        <g opacity={isAnimated ? '0.68' : '0.48'}>
          {[14, 74, 134].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="0"
              rx="108"
              ry="1.6"
              fill={`url(#${idPrefix}-optical-streak)`}
              filter={`url(#${idPrefix}-sun-streak-blur)`}
              transform={`rotate(${angle})`}
            />
          ))}
          {/* Faint Secondary Horizon Anamorphic Glare */}
          <ellipse
            cx="0"
            cy="0"
            rx="145"
            ry="1.2"
            fill={`url(#${idPrefix}-optical-streak)`}
            opacity="0.55"
          />
        </g>
      )}

      {/* Mid-Corona Soft Golden Halo */}
      <circle
        cx="0"
        cy="0"
        r="36"
        fill={`url(#${idPrefix}-sun-photosphere)`}
        filter={`url(#${idPrefix}-sun-bloom-mid)`}
        opacity="0.92"
      />

      {/* Feathered Incandescent Solar Disc (Zero Cartoon Outline) */}
      <circle
        cx="0"
        cy="0"
        r="24"
        fill={`url(#${idPrefix}-sun-photosphere)`}
        filter={`url(#${idPrefix}-sun-core-feather)`}
      />

      {/* Blazing White-Hot Center Core */}
      <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" opacity="0.98" />

      {/* Subtle Optical Lens-Flare Bokeh Ghosts Along Sunlight Axis */}
      <circle cx="-54" cy="64" r="9" fill={`url(#${idPrefix}-lens-bokeh)`} opacity="0.45" />
      <circle cx="-94" cy="112" r="16" fill={`url(#${idPrefix}-lens-bokeh)`} opacity="0.32" />
    </g>
  );
};
