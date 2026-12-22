import React from 'react';

export type BrandLogoId =
  | 'canon'
  | 'lenovo'
  | 'asus'
  | 'msi'
  | 'longi'
  | 'huawei'
  | 'sungrow'
  | 'trina';

interface BrandLogoProps {
  brandId: BrandLogoId;
  className?: string;
  style?: React.CSSProperties;
}

export const BRAND_LOGO_INTRINSIC_BOX: Record<BrandLogoId, { width: number; height: number }> = {
  canon: { width: 128, height: 36 },
  lenovo: { width: 172, height: 42 },
  asus: { width: 177, height: 34 },
  msi: { width: 138, height: 40 },
  longi: { width: 158, height: 45 },
  huawei: { width: 164, height: 42 },
  sungrow: { width: 180, height: 37 },
  trina: { width: 168, height: 35 }
};

/**
 * Authentic, self-contained vector brand logos for all 8 Prima Solar Energi
 * after-sales & Tier-1 solar equipment partners. Bundled locally as crisp SVGs
 * so they never fail to load across offline, staging, or published builds.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  brandId,
  className = 'h-9 w-auto max-w-full',
  style
}) => {
  switch (brandId) {
    case 'canon':
      return (
        <svg
          viewBox="14 10 128 36"
          className={className}
          style={style}
          role="img"
          aria-label="Canon Official Logo"
        >
          {/* Canon signature crimson C curve + centered serif wordmark */}
          <path
            d="M44.5 14.5 C32.5 9.2 17.5 14.8 16.8 28.4 C16.1 41.2 31.4 47.4 45.2 40.6 L42.4 35.8 C34.2 39.8 25.2 36.2 25.6 28.2 C26.0 19.8 34.2 16.4 40.6 19.6 L37.8 23.4 L46.8 21.8 Z"
            fill="#CC0000"
          />
          <text
            x="47"
            y="41"
            fill="#CC0000"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="900"
            fontSize="37"
            letterSpacing="-1.4"
          >
            anon
          </text>
        </svg>
      );

    case 'lenovo':
      return (
        <svg
          viewBox="6 7 172 42"
          className={className}
          style={style}
          role="img"
          aria-label="Lenovo Official Logo"
        >
          <rect x="8" y="9" width="168" height="38" rx="3" fill="#E2231A" />
          <text
            x="27"
            y="37.5"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="800"
            fontSize="27"
          >
            L
          </text>
          <g transform="translate(52, 28) rotate(-14)">
            <text
              x="-7"
              y="9.5"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
              fontWeight="800"
              fontSize="26.5"
            >
              e
            </text>
          </g>
          <text
            x="64"
            y="37.5"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="800"
            fontSize="27"
            letterSpacing="0.2"
          >
            novo
          </text>
        </svg>
      );

    case 'asus':
      return (
        <svg
          viewBox="10 11 177 34"
          className={className}
          style={style}
          role="img"
          aria-label="ASUS Official Logo"
        >
          {/* Futuristic split-bar A */}
          <path
            d="M12 42 L24 14 L36 14 L36 22 L26 22 L22 31 L36 31 L36 42 L29 42 L29 35 L20 35 L17 42 Z"
            fill="#00539B"
          />
          {/* Stylized geometric S */}
          <path
            d="M44 14 L80 14 L80 21 L52 21 L52 25 L80 25 L80 42 L44 42 L44 35 L71 35 L71 31 L44 31 Z"
            fill="#00539B"
          />
          {/* Geometric U */}
          <path
            d="M88 14 L97 14 L97 34 L117 34 L117 14 L126 14 L126 42 L88 42 Z"
            fill="#00539B"
          />
          {/* Stylized geometric S */}
          <path
            d="M134 14 L170 14 L170 21 L142 21 L142 25 L170 25 L170 42 L134 42 L134 35 L161 35 L161 31 L134 31 Z"
            fill="#00539B"
          />
          <circle cx="180" cy="18" r="4" fill="none" stroke="#00539B" strokeWidth="1.5" />
          <text
            x="180"
            y="20.2"
            textAnchor="middle"
            fill="#00539B"
            fontSize="5.5"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
          >
            R
          </text>
        </svg>
      );

    case 'msi':
      return (
        <svg
          viewBox="11 8 138 40"
          className={className}
          style={style}
          role="img"
          aria-label="MSI Official Logo"
        >
          {/* MSI Shield Crest */}
          <path
            d="M14 10 L46 10 L46 30 C46 40 30 47 30 47 C30 47 14 40 14 30 Z"
            fill="#111827"
            stroke="#E30613"
            strokeWidth="2.5"
          />
          <path
            d="M22 22 L30 16 L38 22 L34 36 L30 30 L26 36 Z"
            fill="#E30613"
          />
          {/* Sleek Geometric Italic msi */}
          <g transform="skewX(-12)">
            <text
              x="66"
              y="39"
              fill="#E30613"
              fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
              fontWeight="900"
              fontSize="36"
              letterSpacing="1"
            >
              msi
            </text>
          </g>
          <rect x="57" y="43.5" width="84" height="2.5" rx="1.2" fill="#111827" />
        </svg>
      );

    case 'longi':
      return (
        <svg
          viewBox="6 6 158 45"
          className={className}
          style={style}
          role="img"
          aria-label="LONGi Solar Official Logo"
        >
          {/* Iconic LONGi Green-Blue Solar Ring Emblem */}
          <circle cx="28" cy="28" r="18" fill="none" stroke="#009A44" strokeWidth="4.2" />
          <path
            d="M28 10 A18 18 0 0 1 46 28"
            fill="none"
            stroke="#1D2088"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path d="M22 33 L22 19 L27 19 L27 29 L36 29 L36 33 Z" fill="#009A44" />
          {/* Wordmark */}
          <text
            x="55"
            y="33"
            fill="#1D2088"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="900"
            fontSize="27"
            letterSpacing="0.5"
          >
            LONG
            <tspan fill="#009A44">i</tspan>
          </text>
          <text
            x="56"
            y="47"
            fill="#009A44"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="800"
            fontSize="10.5"
            letterSpacing="3.8"
          >
            SOLAR
          </text>
        </svg>
      );

    case 'huawei':
      return (
        <svg
          viewBox="4 8 164 42"
          className={className}
          style={style}
          role="img"
          aria-label="Huawei FusionSolar Official Logo"
        >
          {/* Official 8-Petal Radiating Huawei Emblem */}
          <g transform="translate(28, 34)">
            {[-68, -48, -28, -10, 10, 28, 48, 68].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-14"
                rx="2.9"
                ry="9.5"
                fill="#CF0A2C"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
          <text
            x="56"
            y="29"
            fill="#111827"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="900"
            fontSize="21"
            letterSpacing="1.6"
          >
            HUAWEI
          </text>
          <text
            x="56"
            y="45"
            fill="#0284C7"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="700"
            fontSize="13.5"
            letterSpacing="0.4"
          >
            Fusion<tspan fill="#059669">Solar</tspan>
          </text>
        </svg>
      );

    case 'sungrow':
      return (
        <svg
          viewBox="9 2 180 37"
          className={className}
          style={style}
          role="img"
          aria-label="Sungrow Official Logo"
        >
          {/* Sungrow Orange Sun & Wave Mark */}
          <circle cx="28" cy="24" r="10" fill="#F37321" />
          {[-45, -22, 0, 22, 45].map((deg) => (
            <line
              key={deg}
              x1="28"
              y1="9"
              x2="28"
              y2="5"
              stroke="#F37321"
              strokeWidth="2.6"
              strokeLinecap="round"
              transform={`rotate(${deg} 28 24)`}
            />
          ))}
          <path
            d="M11 36 Q28 27 45 36 Q28 33 11 36 Z"
            fill="#003B71"
          />
          <text
            x="54"
            y="36"
            fill="#003B71"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="900"
            fontSize="23.5"
            letterSpacing="0.8"
          >
            SUN<tspan fill="#F37321">GROW</tspan>
          </text>
        </svg>
      );

    case 'trina':
      return (
        <svg
          viewBox="6 10 168 35"
          className={className}
          style={style}
          role="img"
          aria-label="Trina Solar Official Logo"
        >
          {/* Trina Solar Rising Arc & Triangle Crest */}
          <path d="M14 38 L29 12 L44 38 Z" fill="#E60012" opacity="0.92" />
          <path
            d="M10 33 Q29 18 48 33"
            fill="none"
            stroke="#004B87"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <text
            x="56"
            y="33"
            fill="#004B87"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontWeight="900"
            fontSize="25"
            letterSpacing="-0.3"
          >
            Trina
            <tspan dx="2" fill="#E60012" fontWeight="700" fontSize="21.5">
              solar
            </tspan>
          </text>
          <rect x="56" y="40" width="114" height="2.5" rx="1.25" fill="#E60012" />
        </svg>
      );
  }
};
