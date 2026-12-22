import React, { useState } from 'react';
import {
  Sun,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Cable,
  Award,
  Play,
  CheckCircle2
} from 'lucide-react';
import {
  HERO_SOLAR_VILLA_IMG,
  PROJECT_INDUSTRIAL_IMG
} from '../../data/initialData';
import { AppCmsState, CustomerLead, PublicPageRoute } from '../../types/solar';
import { SolarEnergySimulation } from '../SolarEnergySimulation';
import { SolarCalculatorSection } from '../SolarCalculatorSection';
import { TestimonialsSection } from '../TestimonialsSection';
import { SeoGeoKnowledgeSection } from '../SeoGeoKnowledgeSection';
import { formatRupiah } from '../../utils/solarCalculations';
import { useLanguage } from '../../context/LanguageContext';
import { RealisticHeroSun, RealisticHeroSunDefs } from '../RealisticHeroSun';
import { NormalizedBrandLogo } from '../NormalizedBrandLogo';
import { getCopyEnText, getLocalizedCopyText } from '../../utils/siteCopyHelper';
import { DEFAULT_BRAND_PARTNERS } from '../../utils/contactBranchHelper';
import { localizeProject, localizeVideo } from '../../data/englishContentTranslations';

interface HomePageProps {
  cmsState: AppCmsState;
  onNavigate: (page: PublicPageRoute) => void;
  onSubmitLead: (lead: Omit<CustomerLead, 'id' | 'createdAt' | 'status'>) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  cmsState,
  onNavigate,
  onSubmitLead
}) => {
  const { lang, t, tr } = useLanguage();
  const [activeSpecIndex, setActiveSpecIndex] = useState<number>(0);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const c = (key: string) => getLocalizedCopyText(cmsState.siteCopy, cmsState.siteCopyEn, lang, key);

  const productSpecifications = [
    {
      id: 'spec-panel',
      number: '01',
      title: c('home.specs.1Title'),
      shortTitle: t('Panel Grade A / Tier-1', 'Grade A / Tier-1 Panels'),
      description: c('home.specs.1Desc'),
      badge: c('home.specs.1Badge'),
      icon: Sun,
      metrics: c('home.specs.1Metrics')
    },
    {
      id: 'spec-inverter',
      number: '02',
      title: c('home.specs.2Title'),
      shortTitle: t('Inverter + Live Monitoring', 'Inverter + Live Monitoring'),
      description: c('home.specs.2Desc'),
      badge: c('home.specs.2Badge'),
      icon: Smartphone,
      metrics: c('home.specs.2Metrics')
    },
    {
      id: 'spec-cable',
      number: '03',
      title: c('home.specs.3Title'),
      shortTitle: t('Kabel Khusus DC PLTS', 'Specialized Solar DC Cable'),
      description: c('home.specs.3Desc'),
      badge: c('home.specs.3Badge'),
      icon: Cable,
      metrics: c('home.specs.3Metrics')
    },
    {
      id: 'spec-protection',
      number: '04',
      title: c('home.specs.4Title'),
      shortTitle: t('Proteksi Kelistrikan Penuh', 'Full Electrical Protection'),
      description: c('home.specs.4Desc'),
      badge: c('home.specs.4Badge'),
      icon: ShieldCheck,
      metrics: c('home.specs.4Metrics')
    }
  ];

  const brandPortfolioList =
    cmsState.brandPartners && cmsState.brandPartners.length > 0
      ? cmsState.brandPartners
      : DEFAULT_BRAND_PARTNERS;

  const scrollToCalculator = () => {
    document.getElementById('simulasi-keuntungan')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSimulation = () => {
    document.getElementById('simulasi-energi')?.scrollIntoView({ behavior: 'smooth' });
  };

  const heroBgImg = cmsState.pageContent?.heroBackgroundImage || HERO_SOLAR_VILLA_IMG;

  return (
    <div>
      {/* SECTION 1: FULL-BLEED IMAGE & INTERACTIVE ANIMATED SOLAR HERO SECTION */}
      <section
        id="beranda-hero"
        className="relative min-h-[86vh] flex flex-col justify-between bg-gradient-to-b from-[#1B5392] via-[#154278] to-[#0F2F58] text-white border-b border-sky-900/40 overflow-hidden"
      >
        {/* Mobile & Tablet Unified Full-Width Uncropped Solar Villa Backdrop (Seamless Behind Hero Text, Zero Cropping) */}
        <div
          className="lg:hidden pointer-events-none absolute inset-0 z-0 overflow-hidden"
          data-testid="mobile-hero-villa-frame"
          aria-hidden="true"
        >
          {/* Full-Height Sunlit Villa & Pool Continuation so Lower Text & Cards Float Over One Unified Scene */}
          <img
            src={heroBgImg}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-bottom scale-105 blur-[3px] select-none"
            style={{ filter: 'brightness(1.05) contrast(1.02) saturate(1.1)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1B5C9B]/25 via-[#0E3D6E]/68 to-[#0B2D54]/85" />

          {/* Crisp 100% Uncropped Full-Width Solar Villa + Realistic Sun + Animated Sunbeams Alpha-Masked Smoothly */}
          <svg
            viewBox="0 0 1376 768"
            preserveAspectRatio="xMidYMin meet"
            className="relative z-10 block w-full h-auto select-none"
          >
            <defs>
              <RealisticHeroSunDefs idPrefix="home-hero-mobile" />
              <radialGradient id="heroWarmAmbientMobile" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.34" />
                <stop offset="45%" stopColor="#FDE047" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="heroSunBeamGradMobile" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.48" />
                <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="heroRoofShimmerMobile" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" stopOpacity="0.34" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.34" />
              </linearGradient>
              <linearGradient id="heroMobileAlphaMaskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="68%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="92%" stopColor="#FFFFFF" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <mask id="heroMobileAlphaMask">
                <rect x="0" y="0" width="1376" height="768" fill="url(#heroMobileAlphaMaskGrad)" />
              </mask>
            </defs>

            <g mask="url(#heroMobileAlphaMask)">
              <image
                href={heroBgImg}
                x="0"
                y="0"
                width="1376"
                height="768"
                preserveAspectRatio="none"
                style={{ filter: 'brightness(1.2) contrast(1.03) saturate(1.12)' }}
              />
              <circle cx="800" cy="82" r="360" fill="url(#heroWarmAmbientMobile)" />

              {cmsState.animationConfig.sunRaysEnabled && (
                <g>
                  <polygon points="800,82 264,186 812,299" fill="url(#heroSunBeamGradMobile)" />
                  <polygon points="800,82 672,243 1136,156 1098,226" fill="url(#heroSunBeamGradMobile)" />
                  <line
                    x1="800"
                    y1="82"
                    x2="455"
                    y2="232"
                    stroke="#FDE047"
                    strokeWidth="3"
                    strokeOpacity="0.88"
                    className={cmsState.animationConfig.intensity === 'hemat' ? '' : 'animate-energy-flow-fast'}
                  />
                  <line
                    x1="800"
                    y1="82"
                    x2="640"
                    y2="255"
                    stroke="#FACC15"
                    strokeWidth="3.2"
                    strokeOpacity="0.9"
                    className={cmsState.animationConfig.intensity === 'hemat' ? '' : 'animate-energy-flow'}
                  />
                  <line
                    x1="800"
                    y1="82"
                    x2="850"
                    y2="225"
                    stroke="#FDE047"
                    strokeWidth="3.2"
                    strokeOpacity="0.9"
                    className={cmsState.animationConfig.intensity === 'hemat' ? '' : 'animate-energy-flow-fast'}
                  />
                  <line
                    x1="800"
                    y1="82"
                    x2="1035"
                    y2="195"
                    stroke="#FDE047"
                    strokeWidth="3"
                    strokeOpacity="0.88"
                    className={cmsState.animationConfig.intensity === 'hemat' ? '' : 'animate-energy-flow'}
                  />
                </g>
              )}

              <g>
                <polygon
                  points="264,186 672,243 812,299 340,264"
                  fill="url(#heroRoofShimmerMobile)"
                  stroke="#FBBF24"
                  strokeWidth="2.6"
                  strokeOpacity="0.92"
                />
                <polygon
                  points="672,243 1136,156 1098,226 744,264"
                  fill="url(#heroRoofShimmerMobile)"
                  stroke="#FBBF24"
                  strokeWidth="2.6"
                  strokeOpacity="0.95"
                />
                <path
                  d="M 576 281 L 744 294 L 744 375"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className={cmsState.animationConfig.intensity === 'hemat' ? '' : 'animate-energy-flow-fast'}
                />
                <path
                  d="M 945 243 L 744 264 L 744 375"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className={cmsState.animationConfig.intensity === 'hemat' ? '' : 'animate-energy-flow'}
                />
              </g>

              <RealisticHeroSun
                idPrefix="home-hero-mobile"
                cx={800}
                cy={82}
                sunRaysEnabled={cmsState.animationConfig.sunRaysEnabled}
                isAnimated={cmsState.animationConfig.intensity !== 'hemat'}
              />
            </g>
          </svg>

          {/* Subtle Readability Gradient Starting Below the Uncropped Villa Roof so White Text Stays Crisp */}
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
            <linearGradient id="heroSkyBackdrop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2563A8" />
              <stop offset="48%" stopColor="#1B4D89" />
              <stop offset="100%" stopColor="#0F2D54" />
            </linearGradient>

            <RealisticHeroSunDefs idPrefix="home-hero" />

            <radialGradient id="heroWarmAmbient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.34" />
              <stop offset="45%" stopColor="#FDE047" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="heroSunBeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.48" />
              <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="heroRoofShimmer" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.34" />
            </linearGradient>

            <linearGradient id="heroLeftScrim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0C294E" stopOpacity="0.62" />
              <stop offset="26%" stopColor="#103664" stopOpacity="0.48" />
              <stop offset="48%" stopColor="#144278" stopOpacity="0.22" />
              <stop offset="66%" stopColor="#144278" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#144278" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="heroBottomScrim" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#0D284D" stopOpacity="0.58" />
              <stop offset="28%" stopColor="#0D284D" stopOpacity="0.14" />
              <stop offset="56%" stopColor="#0D284D" stopOpacity="0" />
              <stop offset="100%" stopColor="#0D284D" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Brighter Coastal Sky-Blue Backdrop Fill */}
          <rect x="0" y="0" width="1376" height="768" fill="url(#heroSkyBackdrop)" />

          {/* Right-Shifted Scene Group: Photo + Rooftop Solar Panels + Sun Locked 1:1 Together */}
          <g transform="translate(220, 0)">
            {/* Seamless Left Extension (Mirrored Sky & Palms Pixel-Matched at x=0) so the Photo Covers 100% Full Width Without Any Vertical Seam */}
            <image
              href={heroBgImg}
              x="0"
              y="0"
              width="1376"
              height="768"
              preserveAspectRatio="none"
              transform="scale(-1, 1)"
              style={{ filter: 'brightness(1.2) contrast(1.03) saturate(1.12)' }}
            />
            {/* Base Architectural Photo Locked to 1376x768 Coordinate Space with Bright Daylight Boost */}
            <image
              href={heroBgImg}
              x="0"
              y="0"
              width="1376"
              height="768"
              preserveAspectRatio="none"
              style={{ filter: 'brightness(1.2) contrast(1.03) saturate(1.12)' }}
            />
            {/* Soft Sunlit Warm Sky Halo Above the Roof */}
            <circle cx="800" cy="82" r="360" fill="url(#heroWarmAmbient)" />

            {/* Sunbeams Shining Precisely onto Both Rooftop Solar Arrays */}
            {cmsState.animationConfig.sunRaysEnabled && (
              <g>
                {/* Left Roof Beam Cone */}
                <polygon points="800,82 264,186 812,299" fill="url(#heroSunBeamGrad)" />
                {/* Right Roof Beam Cone */}
                <polygon points="800,82 672,243 1136,156 1098,226" fill="url(#heroSunBeamGrad)" />

                {/* Animated Photon Rays Landing Directly on the Roof Solar Panels */}
                <line
                  x1="800"
                  y1="82"
                  x2="455"
                  y2="232"
                  stroke="#FDE047"
                  strokeWidth="2.5"
                  strokeOpacity="0.85"
                  className={
                    cmsState.animationConfig.intensity === 'hemat'
                      ? ''
                      : 'animate-energy-flow-fast'
                  }
                />
                <line
                  x1="800"
                  y1="82"
                  x2="640"
                  y2="255"
                  stroke="#FACC15"
                  strokeWidth="3"
                  strokeOpacity="0.9"
                  className={
                    cmsState.animationConfig.intensity === 'hemat'
                      ? ''
                      : 'animate-energy-flow'
                  }
                />
                <line
                  x1="800"
                  y1="82"
                  x2="850"
                  y2="225"
                  stroke="#FDE047"
                  strokeWidth="3"
                  strokeOpacity="0.9"
                  className={
                    cmsState.animationConfig.intensity === 'hemat'
                      ? ''
                      : 'animate-energy-flow-fast'
                  }
                />
                <line
                  x1="800"
                  y1="82"
                  x2="1035"
                  y2="195"
                  stroke="#FDE047"
                  strokeWidth="2.5"
                  strokeOpacity="0.85"
                  className={
                    cmsState.animationConfig.intensity === 'hemat'
                      ? ''
                      : 'animate-energy-flow'
                  }
                />
              </g>
            )}

            {/* Precision-Mapped Photovoltaic Panel Highlights Sitting Exactly on the Villa Roof */}
            <g>
              {/* Left Wing Rooftop Solar Panel Array */}
              <polygon
                points="264,186 672,243 812,299 340,264"
                fill="url(#heroRoofShimmer)"
                stroke="#FBBF24"
                strokeWidth="2.4"
                strokeOpacity="0.92"
              />
              <line
                x1="302"
                y1="225"
                x2="742"
                y2="271"
                stroke="#FEF08A"
                strokeWidth="1.3"
                strokeOpacity="0.65"
              />
              <line x1="366" y1="200" x2="458" y2="273" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.45" />
              <line x1="468" y1="215" x2="576" y2="281" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.45" />
              <line x1="570" y1="229" x2="694" y2="290" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.45" />

              {/* Right Wing Rooftop Solar Panel Array */}
              <polygon
                points="672,243 1136,156 1098,226 744,264"
                fill="url(#heroRoofShimmer)"
                stroke="#FBBF24"
                strokeWidth="2.5"
                strokeOpacity="0.95"
              />
              <line
                x1="708"
                y1="253"
                x2="1117"
                y2="191"
                stroke="#FEF08A"
                strokeWidth="1.3"
                strokeOpacity="0.65"
              />
              <line x1="788" y1="221" x2="832" y2="255" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.5" />
              <line x1="904" y1="199" x2="921" y2="245" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.5" />
              <line x1="1020" y1="178" x2="1009" y2="236" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.5" />

              {/* Animated DC -> AC Energy Stream Flowing from Roof Panels into the Villa */}
              <path
                d="M 576 281 L 744 294 L 744 375"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="3.5"
                strokeLinecap="round"
                className={
                  cmsState.animationConfig.intensity === 'hemat'
                    ? ''
                    : 'animate-energy-flow-fast'
                }
              />
              <path
                d="M 945 243 L 744 264 L 744 375"
                fill="none"
                stroke="#34D399"
                strokeWidth="3.5"
                strokeLinecap="round"
                className={
                  cmsState.animationConfig.intensity === 'hemat'
                    ? ''
                    : 'animate-energy-flow'
                }
              />
            </g>

            {/* Photorealistic Optical Sun Positioned Above the Roof on the Right */}
            <RealisticHeroSun
              idPrefix="home-hero"
              cx={800}
              cy={82}
              sunRaysEnabled={cmsState.animationConfig.sunRaysEnabled}
              isAnimated={cmsState.animationConfig.intensity !== 'hemat'}
            />
          </g>

          {/* Smooth Left & Bottom Gradient Scrims so Left Text Is Crisp while Right House & Sun Are 100% Clear */}
          <rect x="0" y="0" width="1376" height="768" fill="url(#heroLeftScrim)" />
          <rect x="0" y="0" width="1376" height="768" fill="url(#heroBottomScrim)" />
        </svg>

        {/* Foreground Hero Content Container (Overlaps Seamlessly Over Uncropped Mobile Villa & Positioned on Left for Desktop) */}
        <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 pt-32 sm:pt-48 lg:pt-8 pb-6 relative z-20 flex-1 flex flex-col justify-center">
          <div className="max-w-3xl lg:max-w-[740px] space-y-4">
            <div className="space-y-2.5">
              {/* Corporate Identity & Certification Kicker */}
              <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-1.5 rounded-lg bg-[#092140]/55 backdrop-blur-sm border border-white/15 text-xs sm:text-sm font-bold tracking-wide shadow-sm text-amber-200">
                <span>
                  {lang === 'en'
                    ? getCopyEnText(cmsState.siteCopyEn, 'home.core.heroBadge')
                    : cmsState.pageContent?.heroBadgeText ||
                      `Prima Solar Energi by ${cmsState.siteSettings.legalEntity} · Berdiri Sejak 2008 · Sertifikasi ISO 9001:2015`}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-[0_2px_12px_rgba(6,24,48,0.8)]">
                {lang === 'en'
                  ? getCopyEnText(cmsState.siteCopyEn, 'home.core.heroTitle')
                  : cmsState.siteSettings.heroTitle}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-white/95 leading-relaxed max-w-2xl drop-shadow-[0_2px_8px_rgba(6,24,48,0.85)] font-medium">
                {lang === 'en'
                  ? getCopyEnText(cmsState.siteCopyEn, 'home.core.heroSubtitle')
                  : cmsState.siteSettings.heroSubtitle}
              </p>
            </div>

            {/* 3 Core PLTS System Solutions Summary (On-Grid · Hybrid · Off-Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('pelayanan-kami')}
                className="text-left p-4 rounded-xl bg-[#0D274A]/72 hover:bg-[#0D274A]/88 border border-white/20 hover:border-amber-400/70 transition-all backdrop-blur-md cursor-pointer group"
              >
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-amber-300 mb-1">
                  <span>{c('home.hero.card1Tag')}</span>
                  <ArrowRight className="w-4 h-4 opacity-75 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-sm sm:text-base font-bold text-white">
                  {c('home.hero.card1Title')}
                </div>
                <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-snug">
                  {c('home.hero.card1Desc')}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('pelayanan-kami')}
                className="text-left p-4 rounded-xl bg-[#0D274A]/72 hover:bg-[#0D274A]/88 border border-white/20 hover:border-emerald-400/70 transition-all backdrop-blur-md cursor-pointer group"
              >
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-emerald-300 mb-1">
                  <span>{c('home.hero.card2Tag')}</span>
                  <ArrowRight className="w-4 h-4 opacity-75 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-sm sm:text-base font-bold text-white">
                  {c('home.hero.card2Title')}
                </div>
                <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-snug">
                  {c('home.hero.card2Desc')}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('pelayanan-kami')}
                className="text-left p-4 rounded-xl bg-[#0D274A]/72 hover:bg-[#0D274A]/88 border border-white/20 hover:border-sky-400/70 transition-all backdrop-blur-md cursor-pointer group"
              >
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-sky-300 mb-1">
                  <span>{c('home.hero.card3Tag')}</span>
                  <ArrowRight className="w-4 h-4 opacity-75 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-sm sm:text-base font-bold text-white">
                  {c('home.hero.card3Title')}
                </div>
                <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-snug">
                  {c('home.hero.card3Desc')}
                </p>
              </button>
            </div>

            {/* Primary CTAs & Direct Head Office Hotline */}
            <div className="space-y-3.5 pt-1">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToSimulation}
                  className="px-6 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm sm:text-base flex items-center gap-2.5 transition-all cursor-pointer shadow-xl whitespace-nowrap"
                >
                  <Sun className="w-5 h-5 shrink-0" />
                  <span>{c('home.hero.ctaAnim')}</span>
                </button>

                <button
                  type="button"
                  onClick={scrollToCalculator}
                  className="px-6 py-4 rounded-xl bg-[#0D274A]/80 hover:bg-[#0D274A]/95 text-white border border-white/25 font-semibold text-sm sm:text-base flex items-center gap-2.5 transition-all cursor-pointer backdrop-blur-md whitespace-nowrap"
                >
                  <span>{c('home.hero.ctaCalc')}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('brosur')}
                  className="px-5 py-4 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 font-semibold text-sm sm:text-base flex items-center gap-2 transition-all cursor-pointer backdrop-blur-md whitespace-nowrap"
                >
                  <span>{c('home.hero.ctaBrochure')}</span>
                </button>
              </div>

              {/* Direct Corporate Contact & Service Coverage Line */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm lg:text-base text-slate-200">
                <span className="flex items-center gap-1.5 font-semibold text-white">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  {c('home.hero.hqLabel')}
                </span>
                <span className="text-slate-400 hidden sm:inline">|</span>
                <span>
                  Hotline: <strong className="text-amber-300">{cmsState.siteSettings.phone}</strong> · WA:{' '}
                  <strong className="text-emerald-300">{cmsState.siteSettings.whatsapp}</strong>
                </span>
                <span className="text-slate-400 hidden md:inline">|</span>
                <button
                  type="button"
                  onClick={() => onNavigate('kontak-kami')}
                  className="text-amber-300 hover:text-amber-200 underline underline-offset-4 font-semibold cursor-pointer"
                >
                  {c('home.hero.branchesLink')}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Docked Executive Specification & Corporate Trust Strip (Docked at Base of Hero — Never Blocks Roof Animation) */}
        <div className="relative z-20 w-full border-t border-white/20 bg-[#0B2344]/85 backdrop-blur-md">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="pt-2 sm:pt-0 sm:pr-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0 mt-0.5">
                <Sun className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {c('home.trust.1Tag')}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                  {c('home.trust.1Title')}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-snug">
                  {c('home.trust.1Desc')}
                </p>
              </div>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0 mt-0.5">
                <Smartphone className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {c('home.trust.2Tag')}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                  {c('home.trust.2Title')}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-snug">
                  {c('home.trust.2Desc')}
                </p>
              </div>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 text-sky-400" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  {c('home.trust.3Tag')}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                  {c('home.trust.3Title')}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-snug">
                  {c('home.trust.3Desc')}
                </p>
              </div>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0 mt-0.5">
                <Award className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {c('home.trust.4Tag')}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                  {c('home.trust.4Title')}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-snug">
                  {c('home.trust.4Desc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE SOLAR ENERGY FLOW ANIMATION STAGE */}
      <section id="simulasi-energi" className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
            {c('home.sim.kicker')}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
            {c('home.sim.title')}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 mt-2">
            {c('home.sim.subtitle')}
          </p>
        </div>

        <SolarEnergySimulation
          animationConfig={cmsState.animationConfig}
          plnTariffPerKwh={cmsState.calculatorConfig.plnTariffPerKwh}
          onOpenCalculator={scrollToCalculator}
        />
      </section>

      {/* SECTION 3: SPESIFIKASI PRODUK UNGGULAN (EXACT 4 PILLARS FROM PRIMASOLARENERGI.COM/HOME) */}
      <section className="py-16 sm:py-20 px-6 bg-[#0B1528] text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-bold text-amber-400">
                {c('home.specs.kicker')}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                {c('home.specs.title')}
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md">
              {c('home.specs.intro')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left 4 Interactive Specification Cards */}
            <div className="lg:col-span-6 space-y-3.5">
              {productSpecifications.map((spec, idx) => {
                const Icon = spec.icon;
                const isSelected = activeSpecIndex === idx;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => setActiveSpecIndex(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-amber-400 shadow-lg'
                        : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-800 text-amber-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono-num font-bold text-amber-400">
                            {t('SPESIFIKASI', 'SPECIFICATION')} #{spec.number}
                          </span>
                          <span className="text-[11px] font-semibold text-emerald-400">
                            {spec.badge}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                          {spec.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                          {spec.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Animated Hardware Architecture Visualizer (Bright Sunlit Daylight Theme) */}
            <div className="lg:col-span-6 bg-gradient-to-br from-sky-50 via-white to-amber-50/75 rounded-3xl border border-sky-200 p-6 sm:p-8 shadow-lg">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-xs font-bold text-amber-700">
                    {c('home.specs.diagramLabel')}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {productSpecifications[activeSpecIndex].title}
                  </h3>
                </div>
                <span className="text-xs font-mono-num text-emerald-700 font-bold shrink-0">
                  {t('Standar ISO 9001:2015', 'ISO 9001:2015 Standard')}
                </span>
              </div>

              <svg
                viewBox="0 0 600 360"
                className="w-full h-auto rounded-2xl bg-[#E0F2FE] border border-sky-200 shadow-inner"
                role="img"
                aria-label={t(
                  'Diagram Animasi Spesifikasi Produk Prima Solar Energi',
                  'Prima Solar Energi Animated Product Specifications Diagram'
                )}
                data-testid="home-spec-solar-diagram"
              >
                <defs>
                  <linearGradient id="specSkyDaylight" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#7DD3FC" />
                    <stop offset="48%" stopColor="#CFEFFF" />
                    <stop offset="100%" stopColor="#FEFCE8" />
                  </linearGradient>
                  <radialGradient id="specSunWash" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
                    <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="specSunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="38%" stopColor="#FEF08A" stopOpacity="0.96" />
                    <stop offset="72%" stopColor="#F59E0B" stopOpacity="0.52" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Bright Sunlit Sky & Soft Daytime Clouds */}
                <rect x="0" y="0" width="600" height="360" fill="url(#specSkyDaylight)" />
                <circle cx="85" cy="65" r="148" fill="url(#specSunWash)" />
                <g fill="#FFFFFF" fillOpacity="0.58">
                  <ellipse cx="475" cy="54" rx="46" ry="15" />
                  <ellipse cx="505" cy="50" rx="28" ry="11" />
                  <ellipse cx="78" cy="272" rx="48" ry="15" />
                  <ellipse cx="520" cy="306" rx="42" ry="13" />
                </g>

                {/* Animated Sun */}
                <g transform="translate(85, 65)">
                  <circle
                    cx="0"
                    cy="0"
                    r="48"
                    fill="url(#specSunGlow)"
                    className="animate-sun-corona"
                  />
                  <circle cx="0" cy="0" r="18.5" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3.2" />
                </g>

                {/* Sunbeams to Panel */}
                <line
                  x1="120"
                  y1="85"
                  x2="195"
                  y2="130"
                  stroke="#D97706"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="animate-energy-flow-fast"
                />
                <line
                  x1="105"
                  y1="100"
                  x2="175"
                  y2="145"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="animate-energy-flow"
                />

                {/* 1. Panel Surya Grade A Tier-1 */}
                <g transform="translate(150, 115)">
                  <rect
                    x="0"
                    y="0"
                    width="140"
                    height="76"
                    rx="10"
                    fill={activeSpecIndex === 0 ? '#1D4ED8' : '#1E3A8A'}
                    stroke={activeSpecIndex === 0 ? '#F59E0B' : '#0284C7'}
                    strokeWidth={activeSpecIndex === 0 ? '3' : '2'}
                  />
                  <line x1="46" y1="0" x2="46" y2="76" stroke="#93C5FD" strokeOpacity="0.4" />
                  <line x1="93" y1="0" x2="93" y2="76" stroke="#93C5FD" strokeOpacity="0.4" />
                  <line x1="0" y1="38" x2="140" y2="38" stroke="#93C5FD" strokeOpacity="0.4" />
                  <text x="70" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
                    1. GRADE A PANEL
                  </text>
                  <text x="70" y="52" textAnchor="middle" fill="#FEF08A" fontSize="10" fontWeight="700">
                    {t('Tier-1 (+/- 25 Tahun)', 'Tier-1 (+/- 25 Years)')}
                  </text>
                </g>

                {/* 3. Kabel Khusus PLTS Connecting Panel to Protection & Inverter */}
                <path
                  d="M 290 153 L 365 153"
                  fill="none"
                  stroke={activeSpecIndex === 2 ? '#D97706' : '#0284C7'}
                  strokeWidth="5"
                  className="animate-energy-flow-fast"
                />
                <text
                  x="328"
                  y="140"
                  textAnchor="middle"
                  fill={activeSpecIndex === 2 ? '#92400E' : '#0369A1'}
                  fontSize="9"
                  fontWeight="800"
                >
                  {t('3. KABEL PLTS', '3. PV DC CABLE')}
                </text>

                {/* 4. Alat Pengaman Kelistrikan */}
                <g transform="translate(365, 115)">
                  <rect
                    x="0"
                    y="0"
                    width="185"
                    height="76"
                    rx="10"
                    fill={activeSpecIndex === 3 ? '#ECFDF5' : '#FFFFFF'}
                    stroke={activeSpecIndex === 3 ? '#059669' : '#0284C7'}
                    strokeWidth={activeSpecIndex === 3 ? '3' : '2'}
                  />
                  <text x="92" y="32" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                    {t('4. PENGAMAN LISTRIK', '4. SAFETY PROTECTION')}
                  </text>
                  <text x="92" y="52" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">
                    {t('SPD Anti-Petir, MCB & Fuse', 'Anti-Lightning SPD, MCB & Fuse')}
                  </text>
                </g>

                {/* Flow Down to Inverter Tier-1 */}
                <path
                  d="M 455 191 L 455 240 L 370 240"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="4"
                  className="animate-energy-flow"
                />

                {/* 2. Inverter Tier-1 + Smartphone Monitoring */}
                <g transform="translate(150, 225)">
                  <rect
                    x="0"
                    y="0"
                    width="220"
                    height="84"
                    rx="12"
                    fill="#FFFFFF"
                    stroke={activeSpecIndex === 1 ? '#F59E0B' : '#0284C7'}
                    strokeWidth={activeSpecIndex === 1 ? '3' : '2'}
                  />
                  <text x="110" y="32" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                    {t('2. INVERTER TIER-1 (GARANSI 5 THN)', '2. TIER-1 INVERTER (5-YR WARRANTY)')}
                  </text>
                  <text x="110" y="52" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">
                    + Real-Time Monitoring Smartphone
                  </text>
                  <text x="110" y="70" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600">
                    Wi-Fi Telemetry Live kWh &amp; Rupiah
                  </text>
                </g>
              </svg>

              <div className="mt-5 p-4 rounded-2xl bg-white border border-sky-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                <div className="text-xs text-slate-700">
                  <strong className="text-amber-700">
                    {t('Parameter Teknis:', 'Technical Parameters:')}
                  </strong>{' '}
                  {productSpecifications[activeSpecIndex].metrics}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('brosur')}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs whitespace-nowrap cursor-pointer shadow-xs"
                >
                  {c('home.specs.diagramCta')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SIMULASI KEUNTUNGAN & KALKULATOR PLTS LIVE */}
      <section id="simulasi-keuntungan" className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
            {c('home.calc.kicker')}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
            {c('home.calc.title')}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 mt-2">
            {c('home.calc.subtitle')}
          </p>
        </div>

        <SolarCalculatorSection
          calculatorConfig={cmsState.calculatorConfig}
          geoBranches={cmsState.geoBranches}
          onSubmitLead={onSubmitLead}
        />
      </section>

      {/* SECTION 5: TESTIMONI PELANGGAN (RESIDENTIAL, COMMERCIAL & INDUSTRIAL) */}
      <TestimonialsSection
        testimonials={cmsState.testimonials}
        siteCopy={cmsState.siteCopy}
        siteCopyEn={cmsState.siteCopyEn}
        onNavigate={onNavigate}
      />

      {/* SECTION 5B: SOLUSI SEKTOR TARGET MARKET & PUSAT EDUKASI GEO (8 PANDUAN + 13 Q&A FAQ) */}
      <SeoGeoKnowledgeSection
        articles={cmsState.articles}
        faqs={cmsState.faqs}
        siteCopy={cmsState.siteCopy}
        siteCopyEn={cmsState.siteCopyEn}
        onNavigate={onNavigate}
        onScrollToCalculator={scrollToCalculator}
      />

      {/* SECTION 6: VIDEO UNGGULAN (SAVE OUR EARTH, SAVE OUR LIFE) */}
      <section className="py-16 sm:py-20 px-6 bg-white dark:bg-[#0B1528] border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {c('home.video.kicker')}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('home.video.title')}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('video')}
              className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-amber-500 hover:bg-slate-800 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold flex items-center gap-2 self-start lg:self-auto cursor-pointer transition-colors"
            >
              <Play className="w-4 h-4 text-amber-400 dark:text-slate-950" />
              <span>{c('home.video.cta')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cmsState.videos.slice(0, 2).map((rawVid) => {
              const vid = localizeVideo(rawVid, lang);
              const isPlaying = playingVideoId === vid.id;
              return (
                <div
                  key={vid.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-[#F8FAFC] dark:bg-slate-900 flex flex-col justify-between shadow-xs"
                >
                  <div className="aspect-video w-full bg-slate-950 relative overflow-hidden">
                    {isPlaying ? (
                      <iframe
                        src={`${vid.youtubeEmbedUrl}?autoplay=1`}
                        title={vid.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingVideoId(vid.id)}
                        className="w-full h-full relative group text-left cursor-pointer block"
                      >
                        <img
                          src={HERO_SOLAR_VILLA_IMG}
                          alt={vid.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                          <div className="w-16 h-16 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                            <Play className="w-7 h-7 fill-current ml-0.5" />
                          </div>
                          <span className="mt-3 px-3 py-1 rounded-lg bg-slate-950/85 border border-amber-400/50 text-amber-300 text-xs font-bold">
                            {t(
                              `Klik untuk Putar Video Resmi (${vid.duration})`,
                              `Click to Play Official Video (${vid.duration})`
                            )}
                          </span>
                        </div>
                      </button>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">{vid.category}</div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">{vid.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {vid.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: BRAND PORTOFOLIO & BUSINESS PORTFOLIO */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto space-y-16">
        {/* Brand Portfolio */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
              {c('home.brands.kicker')}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              {c('home.brands.title')}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
              {c('home.brands.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {brandPortfolioList.map((brand) => (
              <div
                key={brand.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 dark:hover:border-amber-400/60 transition-all text-center flex flex-col items-center justify-between shadow-2xs"
              >
                <div className="w-full h-20 rounded-xl bg-white border border-slate-200/90 dark:border-slate-700/40 flex items-center justify-center px-4 mb-3.5 overflow-hidden">
                  <NormalizedBrandLogo
                    name={brand.name}
                    logoUrl={brand.logoUrl}
                    fallbackBrandKey={brand.fallbackBrandKey}
                  />
                </div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white font-display">
                  {brand.name}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {lang === 'en' ? brand.roleEn || brand.roleId : brand.roleId}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Portfolio Preview */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {c('home.portfolio.kicker')}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('home.portfolio.title')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('kegiatan')}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                {c('home.portfolio.ctaGallery')}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pelayanan-kami')}
                className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold border border-transparent dark:border-slate-700 cursor-pointer transition-colors"
              >
                {c('home.portfolio.ctaServices')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cmsState.projects.slice(0, 4).map((rawProject) => {
              const project = localizeProject(rawProject, lang);
              return (
                <article
                  key={project.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-60 overflow-hidden bg-slate-900">
                      <img
                        src={project.imageUrl || PROJECT_INDUSTRIAL_IMG}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                        <div className="text-xs font-medium text-amber-300">
                          {project.clientType} · {project.city} · {t('Sistem', 'System')} {project.systemType}
                        </div>
                        <div className="text-sm font-extrabold font-mono-num">
                          {project.capacityKwp} kWp
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-slate-400 block">
                        {t('Penghematan', 'Monthly Savings')}
                      </span>
                      <strong className="font-mono-num text-emerald-700 dark:text-emerald-400 font-bold">
                        {formatRupiah(project.monthlySavingsIdr, lang)}/{t('bln', 'mo')}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">
                        {t('Reduksi Karbon', 'Carbon Reduction')}
                      </span>
                      <strong className="font-mono-num text-slate-900 dark:text-slate-100 font-bold">
                        {project.co2ReducedTonPerYear} {t('Ton CO₂/thn', 'Tons CO₂/yr')}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">
                        {t('Komponen', 'Solar Module')}
                      </span>
                      <strong className="text-slate-800 dark:text-slate-200 truncate block">
                        {project.panelBrand}
                      </strong>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

