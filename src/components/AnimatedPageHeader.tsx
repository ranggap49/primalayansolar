import React from 'react';
import { Sun, ChevronRight, Sparkles } from 'lucide-react';
import { HERO_SOLAR_VILLA_IMG } from '../data/initialData';
import { AnimationConfig, PublicPageRoute } from '../types/solar';
import { useLanguage } from '../context/LanguageContext';
import { RealisticHeroSun, RealisticHeroSunDefs } from './RealisticHeroSun';

interface AnimatedPageHeaderProps {
  badgeText: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  backgroundImage?: string;
  animationConfig: AnimationConfig;
  onNavigate: (page: PublicPageRoute) => void;
  rightMetrics?: {
    label: string;
    value: string;
    subtext: string;
  }[];
}

export const AnimatedPageHeader: React.FC<AnimatedPageHeaderProps> = ({
  badgeText,
  title,
  subtitle,
  breadcrumbLabel,
  animationConfig,
  onNavigate,
  rightMetrics
}) => {
  const { t, tr } = useLanguage();
  const isAnimated = animationConfig.intensity !== 'hemat';

  return (
    <section className="relative min-h-[480px] sm:min-h-[540px] bg-gradient-to-b from-[#1B5392] via-[#154278] to-[#0F2F58] text-white border-b border-sky-900/40 overflow-hidden flex flex-col justify-between">
      {/* Mobile & Tablet Unified Full-Width Uncropped Solar Villa Backdrop */}
      <div className="lg:hidden pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src={HERO_SOLAR_VILLA_IMG}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-bottom scale-105 blur-[3px] select-none"
          style={{ filter: 'brightness(1.05) contrast(1.02) saturate(1.1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B5C9B]/25 via-[#0E3D6E]/68 to-[#0B2D54]/85" />
        <svg
          viewBox="0 0 1376 768"
          preserveAspectRatio="xMidYMin meet"
          className="relative z-10 block w-full h-auto select-none"
        >
          <defs>
            <RealisticHeroSunDefs idPrefix="page-hero-mobile" />
            <linearGradient id="pageMobileAlphaMaskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="68%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="92%" stopColor="#FFFFFF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <mask id="pageMobileAlphaMask">
              <rect x="0" y="0" width="1376" height="768" fill="url(#pageMobileAlphaMaskGrad)" />
            </mask>
          </defs>
          <g mask="url(#pageMobileAlphaMask)">
            <image
              href={HERO_SOLAR_VILLA_IMG}
              x="0"
              y="0"
              width="1376"
              height="768"
              preserveAspectRatio="none"
              style={{ filter: 'brightness(1.2) contrast(1.03) saturate(1.12)' }}
            />
            <RealisticHeroSun
              idPrefix="page-hero-mobile"
              cx={800}
              cy={82}
              sunRaysEnabled={animationConfig.sunRaysEnabled}
              isAnimated={isAnimated}
            />
          </g>
        </svg>
        <div className="absolute inset-x-0 top-[115px] bottom-0 z-10 bg-gradient-to-b from-transparent via-[#0B335E]/48 to-[#09274A]/72" />
      </div>

      {/* Desktop Unified 1376x768 SVG Stage: Shifted to the Right (translate(220, 0)) so the House Roof & Sun Are Clear of Left Text */}
      <svg
        viewBox="0 0 1376 768"
        preserveAspectRatio="xMidYMin slice"
        className="hidden lg:block pointer-events-none absolute inset-0 z-0 w-full h-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pageSkyBackdrop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563A8" />
            <stop offset="50%" stopColor="#1B4D89" />
            <stop offset="100%" stopColor="#0F2D54" />
          </linearGradient>

          <RealisticHeroSunDefs idPrefix="page-hero" />

          <linearGradient id="pageSunBeam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.46" />
            <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="pageRoofShimmer" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.34" />
          </linearGradient>

          <linearGradient id="pageLeftScrim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0C294E" stopOpacity="0.62" />
            <stop offset="26%" stopColor="#103664" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#144278" stopOpacity="0.22" />
            <stop offset="66%" stopColor="#144278" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#144278" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="pageBottomScrim" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0D284D" stopOpacity="0.58" />
            <stop offset="28%" stopColor="#0D284D" stopOpacity="0.14" />
            <stop offset="56%" stopColor="#0D284D" stopOpacity="0" />
            <stop offset="100%" stopColor="#0D284D" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Brighter Sky-Blue Backdrop Fill */}
        <rect x="0" y="0" width="1376" height="768" fill="url(#pageSkyBackdrop)" />

        {/* Right-Shifted Scene Group: Photo + Rooftop Solar Panels + Sun Locked 1:1 Together */}
        <g transform="translate(220, 0)">
          {/* Seamless Left Extension (Mirrored Sky & Palms Pixel-Matched at x=0) so the Photo Covers 100% Full Width */}
          <image
            href={HERO_SOLAR_VILLA_IMG}
            x="0"
            y="0"
            width="1376"
            height="768"
            preserveAspectRatio="none"
            transform="scale(-1, 1)"
            style={{ filter: 'brightness(1.2) contrast(1.03) saturate(1.12)' }}
          />
          {/* Base Photo Locked into the Exact Same 1376x768 Coordinate Space with Daylight Boost */}
          <image
            href={HERO_SOLAR_VILLA_IMG}
            x="0"
            y="0"
            width="1376"
            height="768"
            preserveAspectRatio="none"
            style={{ filter: 'brightness(1.2) contrast(1.03) saturate(1.12)' }}
          />

          {/* Broad Golden Sunbeams Shining Precisely onto the Villa's Two Rooftop Solar Arrays */}
          {animationConfig.sunRaysEnabled && (
            <g>
              {/* Left Roof Beam Cone */}
              <polygon points="800,82 264,186 812,299" fill="url(#pageSunBeam)" />
              {/* Right Roof Beam Cone */}
              <polygon points="800,82 672,243 1136,156 1098,226" fill="url(#pageSunBeam)" />

              {/* Animated Golden Photon Rays Landing Precisely on the Roof Solar Panels */}
              <line
                x1="800"
                y1="82"
                x2="455"
                y2="232"
                stroke="#FDE047"
                strokeWidth="2.5"
                strokeOpacity="0.85"
                className={isAnimated ? 'animate-energy-flow-fast' : ''}
              />
              <line
                x1="800"
                y1="82"
                x2="640"
                y2="255"
                stroke="#FACC15"
                strokeWidth="3"
                strokeOpacity="0.9"
                className={isAnimated ? 'animate-energy-flow' : ''}
              />
              <line
                x1="800"
                y1="82"
                x2="850"
                y2="225"
                stroke="#FDE047"
                strokeWidth="3"
                strokeOpacity="0.9"
                className={isAnimated ? 'animate-energy-flow-fast' : ''}
              />
              <line
                x1="800"
                y1="82"
                x2="1035"
                y2="195"
                stroke="#FACC15"
                strokeWidth="2.5"
                strokeOpacity="0.85"
                className={isAnimated ? 'animate-energy-flow' : ''}
              />
            </g>
          )}

          {/* Precision-Mapped Rooftop Solar Panel Overlays Sitting Directly on the Villa Roof */}
          <g>
            {/* Left Wing Roof Solar Panel Array (Exact Roof Coordinates on 1376x768) */}
            <polygon
              points="264,186 672,243 812,299 340,264"
              fill="url(#pageRoofShimmer)"
              stroke="#FBBF24"
              strokeWidth="2.4"
              strokeOpacity="0.92"
            />
            {/* Left Wing Mid-Row Grid Line */}
            <line
              x1="302"
              y1="225"
              x2="742"
              y2="271"
              stroke="#FEF08A"
              strokeWidth="1.3"
              strokeOpacity="0.65"
            />
            {/* Left Wing Vertical Module Dividers Following Roof Perspective */}
            <line x1="366" y1="200" x2="458" y2="273" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.45" />
            <line x1="468" y1="215" x2="576" y2="281" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.45" />
            <line x1="570" y1="229" x2="694" y2="290" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.45" />

            {/* Right Wing Roof Solar Panel Array (Exact Roof Coordinates on 1376x768) */}
            <polygon
              points="672,243 1136,156 1098,226 744,264"
              fill="url(#pageRoofShimmer)"
              stroke="#FBBF24"
              strokeWidth="2.5"
              strokeOpacity="0.95"
            />
            {/* Right Wing Mid-Row Grid Line */}
            <line
              x1="708"
              y1="253"
              x2="1117"
              y2="191"
              stroke="#FEF08A"
              strokeWidth="1.3"
              strokeOpacity="0.65"
            />
            {/* Right Wing Vertical Module Dividers Following Roof Perspective */}
            <line x1="788" y1="221" x2="832" y2="255" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.5" />
            <line x1="904" y1="199" x2="921" y2="245" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.5" />
            <line x1="1020" y1="178" x2="1009" y2="236" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.5" />

            {/* Animated DC -> AC Energy Stream Flowing Along the Eaves Down into the House */}
            <path
              d="M 560 280 L 744 294 L 744 375"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="3.5"
              strokeLinecap="round"
              className={isAnimated ? 'animate-energy-flow-fast' : ''}
            />
            <path
              d="M 945 243 L 744 264 L 744 375"
              fill="none"
              stroke="#34D399"
              strokeWidth="3.5"
              strokeLinecap="round"
              className={isAnimated ? 'animate-energy-flow' : ''}
            />
          </g>

          {/* Photorealistic Optical Sun Positioned Above the Roof on the Right */}
          <RealisticHeroSun
            idPrefix="page-hero"
            cx={800}
            cy={82}
            sunRaysEnabled={animationConfig.sunRaysEnabled}
            isAnimated={isAnimated}
          />
        </g>

        {/* Smooth Left & Bottom Gradient Scrims so Left Text Is Crisp while Right House & Sun Are Clear */}
        <rect x="0" y="0" width="1376" height="768" fill="url(#pageLeftScrim)" />
        <rect x="0" y="0" width="1376" height="768" fill="url(#pageBottomScrim)" />
      </svg>

      {/* Foreground Content (Overlaps Seamlessly Over Uncropped Mobile Villa & Raised Up on Desktop) */}
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 pt-32 sm:pt-48 lg:pt-14 pb-8 relative z-20 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl lg:max-w-[720px] space-y-4">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="hover:text-amber-400 transition-colors font-semibold cursor-pointer flex items-center gap-1.5"
            >
              <Sun className="w-4 h-4 text-amber-400" />
              <span>{t('Beranda', 'Home')}</span>
            </button>
            <ChevronRight className="w-4 h-4 text-slate-400" />
            <span className="text-amber-400 font-bold">{tr(breadcrumbLabel)}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#092140]/55 backdrop-blur-sm border border-white/15 text-xs sm:text-sm font-bold text-amber-300 tracking-wide">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{tr(badgeText)}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.1] drop-shadow-[0_2px_12px_rgba(6,24,48,0.8)]">
            {tr(title)}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-white/95 leading-relaxed drop-shadow-[0_2px_8px_rgba(6,24,48,0.85)]">
            {tr(subtitle)}
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm lg:text-base text-white/90 pt-1 drop-shadow-[0_1px_4px_rgba(6,24,48,0.8)]">
            <span className="font-semibold text-emerald-200">
              {t(
                'PT. Primalayan Citra Mandiri (Sejak 2008)',
                'PT. Primalayan Citra Mandiri (Since 2008)'
              )}
            </span>
            <span className="text-white/50">•</span>
            <span className="text-white font-semibold">
              {t('Sertifikasi ISO 9001:2015', 'ISO 9001:2015 Certified')}
            </span>
            <span className="text-white/50">•</span>
            <span>
              Hotline: <strong className="text-amber-300">021-26648999</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-Docked Executive Metrics Bar (Docked at Base of Header — Never Blocks Roof Animation) */}
      {rightMetrics && rightMetrics.length > 0 && (
        <div className="relative z-20 w-full border-t border-white/20 bg-[#0B2344]/85 backdrop-blur-md">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-4 grid grid-cols-2 lg:grid-cols-4 gap-5 divide-x divide-white/10">
            {rightMetrics.map((metric, idx) => (
              <div key={idx} className={idx === 0 ? 'pr-3' : 'pl-5 pr-2'}>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {tr(metric.label)}
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5 font-mono">
                  {tr(metric.value)}
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-snug">
                  {tr(metric.subtext)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

