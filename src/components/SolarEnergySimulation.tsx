import React, { useEffect, useState } from 'react';
import {
  Sun,
  CloudSun,
  Moon,
  Zap,
  Play,
  Pause,
  Sliders,
  CheckCircle2
} from 'lucide-react';
import { AnimationConfig, SystemType, WeatherCondition } from '../types/solar';
import { calculateSimulationTelemetry, formatRupiah } from '../utils/solarCalculations';
import { useLanguage } from '../context/LanguageContext';

interface SolarEnergySimulationProps {
  animationConfig: AnimationConfig;
  plnTariffPerKwh: number;
  onOpenCalculator: () => void;
}

export const SolarEnergySimulation: React.FC<SolarEnergySimulationProps> = ({
  animationConfig,
  plnTariffPerKwh,
  onOpenCalculator
}) => {
  const { lang, t } = useLanguage();
  const [hour, setHour] = useState<number>(animationConfig.defaultHour || 12);
  const [weather, setWeather] = useState<WeatherCondition>(animationConfig.defaultWeather || 'cerah');
  const [systemType, setSystemType] = useState<SystemType>('hybrid');
  const [installedKwp, setInstalledKwp] = useState<number>(11.0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(animationConfig.autoCycleTime);

  useEffect(() => {
    setHour(animationConfig.defaultHour);
    setWeather(animationConfig.defaultWeather);
    setIsAutoPlaying(animationConfig.autoCycleTime);
  }, [animationConfig.defaultHour, animationConfig.defaultWeather, animationConfig.autoCycleTime]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setHour((prev) => {
        const next = prev + 0.5;
        if (next > 20) return 6;
        return next;
      });
    }, 900);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const effectiveWeather: WeatherCondition = hour < 6 || hour > 18 ? 'malam' : weather;

  const telemetry = calculateSimulationTelemetry({
    hour,
    weather: effectiveWeather,
    systemType,
    installedKwp,
    plnTariffPerKwh,
    language: lang
  });

  // Compute Sun X/Y coordinates along a scenic arc centered above the house roof (X=400)
  const normalizedDay = Math.max(0, Math.min(1, (hour - 6) / 12));
  const sunX = 140 + normalizedDay * 520; // moves from X=140 (East) to X=660 (West)
  const sunY = 210 - Math.sin(normalizedDay * Math.PI) * 145; // peaks at Y=65 at 12:00 noon

  const isDaytime = effectiveWeather !== 'malam' && telemetry.irradiancePercent > 0;
  const flowAnimationClass =
    animationConfig.intensity === 'hemat'
      ? ''
      : animationConfig.particleFlowSpeed === 3
      ? 'animate-energy-flow-fast'
      : animationConfig.particleFlowSpeed === 1
      ? 'animate-energy-flow-slow'
      : 'animate-energy-flow';

  const skyGradient =
    effectiveWeather === 'malam'
      ? 'from-[#070B19] via-[#0F172A] to-[#1E293B]'
      : hour <= 7.5 || hour >= 16.5
      ? 'from-[#0284C7] via-[#F59E0B]/75 to-[#FDE68A]'
      : effectiveWeather === 'berawan'
      ? 'from-[#38BDF8] via-[#7DD3FC] to-[#CBD5E1]'
      : 'from-[#0284C7] via-[#38BDF8] to-[#E0F2FE]';

  const formatHourString = (h: number) => {
    const whole = Math.floor(h);
    const mins = h % 1 !== 0 ? '30' : '00';
    return `${String(whole).padStart(2, '0')}:${mins} WIB`;
  };

  return (
    <div
      className="rounded-3xl bg-[#0B1528] text-white border border-slate-800 overflow-hidden shadow-2xl"
      data-testid="solar-simulation-stage"
    >
      {/* Top Simulation Header */}
      <div className="px-6 py-5 sm:px-8 border-b border-slate-800/90 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-[#0F1C36]">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-400 font-medium tracking-wide">
            <Sun className="w-4 h-4 shrink-0" />
            <span>{t('Simulasi Visual Interaktif Alur Energi Surya', 'Interactive Visual Solar Energy Flow Simulator')}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t('Mode Animasi:', 'Animation Mode:')}{' '}
              {lang === 'en'
                ? animationConfig.intensity === 'penuh'
                  ? 'FULL'
                  : animationConfig.intensity === 'elegan'
                  ? 'ELEGANT'
                  : 'ECO'
                : animationConfig.intensity.toUpperCase()}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white">
            {t(
              'Cara Kerja Matahari Menyinari Panel Surya hingga Menghemat Listrik Anda',
              'How Sunlight Powers Rooftop Solar Panels to Cut Your Electricity Bills'
            )}
          </h3>
        </div>

        {/* System Architecture Switcher */}
        <div
          className="flex items-center gap-1.5 p-1.5 bg-slate-900/90 rounded-xl border border-slate-700/80 self-start lg:self-auto"
          role="group"
          aria-label={t('Pilih Tipe Sistem PLTS', 'Select Solar System Type')}
        >
          {(['on-grid', 'hybrid', 'off-grid'] as SystemType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSystemType(type)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                systemType === type
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {type === 'on-grid'
                ? t('PLTS On-Grid', 'On-Grid Solar PV')
                : type === 'hybrid'
                ? t('PLTS Hybrid + Baterai', 'Hybrid + Battery')
                : t('PLTS Off-Grid Mandiri', 'Standalone Off-Grid')}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout: 65% Interactive Animated Stage | 35% Control & Live Telemetry Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT ZONE: Interactive SVG Solar Stage */}
        <div className="lg:col-span-8 relative flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className={`relative w-full h-[420px] sm:h-[470px] bg-gradient-to-b ${skyGradient} transition-colors duration-700 overflow-hidden`}>
            <svg
              viewBox="0 0 800 460"
              className="w-full h-full select-none"
              role="img"
              aria-label={t(
                'Animasi interaktif sinar matahari menyinari panel surya di atap bangunan, mengalirkan listrik ke inverter, baterai, dan beban rumah',
                'Interactive animation of sunlight shining on rooftop solar panels and feeding electricity to the inverter, battery, and building loads'
              )}
            >
              <defs>
                {/* Radial Sun Glow */}
                <radialGradient id="sunGlowGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFBEB" stopOpacity="1" />
                  <stop offset="35%" stopColor="#FBBF24" stopOpacity="0.9" />
                  <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>

                {/* Golden Sunbeam Cone Gradient */}
                <linearGradient id="sunbeamCone" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FDE68A" stopOpacity={effectiveWeather === 'cerah' ? '0.42' : '0.16'} />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
                </linearGradient>

                {/* Solar Panel Metallic Surface */}
                <linearGradient id="solarPanelSurface" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="50%" stopColor="#0F172A" />
                  <stop offset="100%" stopColor="#1D4ED8" />
                </linearGradient>

                {/* Panel Active Shimmer when sunlit */}
                <linearGradient id="panelActiveGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FBBF24" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Night Stars when Malam */}
              {effectiveWeather === 'malam' && (
                <g opacity="0.75">
                  <circle cx="120" cy="70" r="1.5" fill="#F8FAFC" />
                  <circle cx="240" cy="50" r="2" fill="#FDE68A" />
                  <circle cx="390" cy="80" r="1.5" fill="#F8FAFC" />
                  <circle cx="540" cy="45" r="2" fill="#F8FAFC" />
                  <circle cx="670" cy="90" r="1.5" fill="#FDE68A" />
                  <circle cx="630" cy="65" r="18" fill="#FEF3C7" opacity="0.9" />
                  <circle cx="638" cy="60" r="16" fill="#0A1022" />
                </g>
              )}

              {/* Bright Daytime Sunlit Atmosphere Glow & Soft Clouds */}
              {isDaytime && (
                <g pointerEvents="none">
                  <circle
                    cx={sunX}
                    cy={sunY}
                    r={effectiveWeather === 'cerah' ? 195 : 120}
                    fill="url(#sunGlowGrad)"
                    opacity={effectiveWeather === 'cerah' ? 0.55 : 0.25}
                  />
                  {effectiveWeather === 'cerah' && (
                    <g opacity="0.52" fill="#FFFFFF">
                      <ellipse cx="145" cy="95" rx="52" ry="13" />
                      <ellipse cx="178" cy="92" rx="34" ry="11" />
                      <ellipse cx="640" cy="86" rx="58" ry="14" />
                      <ellipse cx="672" cy="82" rx="36" ry="11" />
                    </g>
                  )}
                </g>
              )}

              {/* Sun Trajectory Guide Arc */}
              <path
                d="M 140 210 Q 400 -65 660 210"
                fill="none"
                stroke={isDaytime ? 'rgba(255,255,255,0.58)' : 'rgba(255,255,255,0.16)'}
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <rect
                x="66"
                y="214"
                width="86"
                height="20"
                rx="6"
                fill={isDaytime ? 'rgba(12, 74, 110, 0.72)' : 'rgba(15, 23, 42, 0.55)'}
              />
              <text x="109" y="228" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="700">
                {t('TIMUR (06:00)', 'EAST (06:00)')}
              </text>
              <rect
                x="616"
                y="214"
                width="88"
                height="20"
                rx="6"
                fill={isDaytime ? 'rgba(12, 74, 110, 0.72)' : 'rgba(15, 23, 42, 0.55)'}
              />
              <text x="660" y="228" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="700">
                {t('BARAT (18:00)', 'WEST (18:00)')}
              </text>

              {/* Sunbeams Shining Directly onto the Rooftop Solar Panels */}
              {isDaytime && animationConfig.sunRaysEnabled && (
                <g>
                  <polygon
                    points={`${sunX},${sunY} 280,215 500,215`}
                    fill="url(#sunbeamCone)"
                  />
                  {/* Animated Photon Rays from Sun to Solar Panels */}
                  <line
                    x1={sunX}
                    y1={sunY}
                    x2="320"
                    y2="200"
                    stroke="#FDE047"
                    strokeWidth="2"
                    strokeOpacity={effectiveWeather === 'cerah' ? '0.75' : '0.35'}
                    className={flowAnimationClass}
                  />
                  <line
                    x1={sunX}
                    y1={sunY}
                    x2="390"
                    y2="195"
                    stroke="#FACC15"
                    strokeWidth="2.5"
                    strokeOpacity={effectiveWeather === 'cerah' ? '0.85' : '0.4'}
                    className={flowAnimationClass}
                  />
                  <line
                    x1={sunX}
                    y1={sunY}
                    x2="460"
                    y2="200"
                    stroke="#FDE047"
                    strokeWidth="2"
                    strokeOpacity={effectiveWeather === 'cerah' ? '0.75' : '0.35'}
                    className={flowAnimationClass}
                  />
                </g>
              )}

              {/* Animated Sun Orb & Rotating Rays */}
              {effectiveWeather !== 'malam' && hour >= 6 && hour <= 18 && (
                <g transform={`translate(${sunX}, ${sunY})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r={effectiveWeather === 'cerah' ? 58 : 42}
                    fill="url(#sunGlowGrad)"
                    className={animationConfig.intensity !== 'hemat' ? 'animate-sun-corona' : ''}
                  />
                  {animationConfig.sunRaysEnabled && animationConfig.intensity !== 'hemat' && (
                    <g className="animate-sun-rays">
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                        <line
                          key={deg}
                          x1="0"
                          y1="-28"
                          x2="0"
                          y2="-44"
                          stroke="#FDE047"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          transform={`rotate(${deg})`}
                          opacity={effectiveWeather === 'cerah' ? 0.9 : 0.4}
                        />
                      ))}
                    </g>
                  )}
                  <circle cx="0" cy="0" r="22" fill="#FEF08A" stroke="#F59E0B" strokeWidth="3" />
                </g>
              )}

              {/* Clouds when Berawan */}
              {effectiveWeather === 'berawan' && (
                <g opacity="0.88" className="animate-float-gentle">
                  <ellipse cx={sunX + 18} cy={sunY + 14} rx="48" ry="20" fill="#CBD5E1" />
                  <ellipse cx={sunX - 15} cy={sunY + 18} rx="35" ry="16" fill="#94A3B8" />
                </g>
              )}

              {/* Ground Horizon */}
              <rect
                x="0"
                y="382"
                width="800"
                height="78"
                fill={isDaytime ? '#15803D' : '#091326'}
              />
              {isDaytime && (
                <rect x="36" y="382" width="728" height="18" rx="4" fill="#64748B" opacity="0.82" />
              )}
              <line
                x1="0"
                y1="382"
                x2="800"
                y2="382"
                stroke={isDaytime ? '#4ADE80' : '#1E293B'}
                strokeWidth="2"
              />

              {/* NODE 5: JARINGAN PLN / GRID POWER POLE (Left Side) */}
              <g
                data-testid="sim-pln-grid-node"
                transform="translate(36, 232)"
                opacity={systemType === 'off-grid' ? 0.3 : 1}
              >
                <rect
                  x="0"
                  y="20"
                  width="144"
                  height="92"
                  rx="10"
                  fill="#0F172A"
                  stroke={systemType === 'off-grid' ? '#475569' : '#A855F7'}
                  strokeWidth="2"
                />
                <text x="72" y="45" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">
                  {t('JARINGAN PLN', 'PLN UTILITY GRID')}
                </text>
                <text x="72" y="65" textAnchor="middle" fill="#C084FC" fontSize="11" fontWeight="700">
                  {systemType === 'off-grid'
                    ? t('100% Terputus (Mandiri)', '100% Off-Grid (Standalone)')
                    : telemetry.gridFlowKw >= 0
                    ? `${t('Surplus', 'Export')} ${telemetry.gridFlowKw} kW`
                    : `${t('Suplai PLN', 'Grid Import')} ${Math.abs(telemetry.gridFlowKw)} kW`}
                </text>
                <text x="72" y="85" textAnchor="middle" fill="#94A3B8" fontSize="9.5">
                  {systemType === 'off-grid'
                    ? t('Bebas Tagihan PLN', 'Zero Utility Bill')
                    : 'Smart kWh Meter EXIM'}
                </text>
              </g>

              {/* MODERN BUILDING / HOUSE STRUCTURE */}
              <g data-testid="sim-house-structure">
                {/* Main House Body */}
                <rect
                  x="245"
                  y="222"
                  width="310"
                  height="160"
                  rx="6"
                  fill={isDaytime ? '#F1F5F9' : '#1E293B'}
                  stroke={isDaytime ? '#94A3B8' : '#475569'}
                  strokeWidth="2"
                />

                {/* Architectural Roof Base */}
                <polygon
                  points="220,222 290,154 510,154 580,222"
                  fill={isDaytime ? '#334155' : '#0F172A'}
                  stroke={isDaytime ? '#94A3B8' : '#64748B'}
                  strokeWidth="2"
                />

                {/* Tier-1 Monocrystalline Solar Panel Array on Roof */}
                <polygon
                  points="255,214 305,163 495,163 545,214"
                  fill="url(#solarPanelSurface)"
                  stroke={isDaytime ? '#FBBF24' : '#38BDF8'}
                  strokeWidth={isDaytime ? '2.5' : '1.5'}
                />

                {/* Solar Cell Grid Lines */}
                <line x1="305" y1="214" x2="343" y2="163" stroke="#60A5FA" strokeWidth="1" opacity="0.55" />
                <line x1="355" y1="214" x2="381" y2="163" stroke="#60A5FA" strokeWidth="1" opacity="0.55" />
                <line x1="400" y1="214" x2="419" y2="163" stroke="#60A5FA" strokeWidth="1" opacity="0.55" />
                <line x1="445" y1="214" x2="457" y2="163" stroke="#60A5FA" strokeWidth="1" opacity="0.55" />
                <line x1="495" y1="214" x2="495" y2="163" stroke="#60A5FA" strokeWidth="1" opacity="0.55" />
                <line x1="273" y1="196" x2="527" y2="196" stroke="#60A5FA" strokeWidth="1" opacity="0.55" />
                <line x1="290" y1="178" x2="510" y2="178" stroke="#60A5FA" strokeWidth="1" opacity="0.55" />

                {/* Sunlit Panel Glow Overlay */}
                {isDaytime && (
                  <polygon
                    points="255,214 305,163 495,163 545,214"
                    fill="url(#panelActiveGlow)"
                    opacity={telemetry.irradiancePercent / 140}
                  />
                )}

                {/* Label above Solar Array */}
                <g transform="translate(315, 124)">
                  <rect width="175" height="28" rx="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
                  <text x="87" y="18" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
                    {t('PANEL SURYA:', 'SOLAR ARRAY:')} {telemetry.pvGenerationKw} kW
                  </text>
                </g>

                {/* NODE 2: SMART INVERTER BOX (Inside utility zone) */}
                <g transform="translate(267, 244)">
                  <rect
                    width="82"
                    height="60"
                    rx="8"
                    fill="#0F172A"
                    stroke={isDaytime ? '#F59E0B' : '#38BDF8'}
                    strokeWidth="2"
                  />
                  <text x="41" y="21" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="700">
                    INVERTER
                  </text>
                  <text x="41" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
                    DC ➔ AC
                  </text>
                  <text x="41" y="50" textAnchor="middle" fill="#34D399" fontSize="9" fontWeight="600">
                    {t('EFISIENSI', 'EFFICIENCY')} 98.6%
                  </text>
                </g>

                {/* NODE 3: HOME / OFFICE APPLIANCES (Lit Windows) */}
                <g transform="translate(420, 242)">
                  <rect
                    width="112"
                    height="64"
                    rx="8"
                    fill="#0F172A"
                    stroke="#10B981"
                    strokeWidth="2"
                  />
                  {/* Illuminated window icons */}
                  <rect x="12" y="12" width="24" height="19" rx="3" fill="#FEF08A" opacity="0.9" />
                  <rect x="42" y="12" width="24" height="19" rx="3" fill="#FEF08A" opacity="0.9" />
                  <rect x="72" y="12" width="28" height="19" rx="3" fill="#38BDF8" opacity="0.85" />
                  <text x="56" y="45" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700">
                    {t('BEBAN RUMAH / AC', 'BUILDING / AC LOAD')}
                  </text>
                  <text x="56" y="57" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="700">
                    {telemetry.homeLoadKw} kW {t('AKTIF', 'ACTIVE')}
                  </text>
                </g>

                {/* NODE 4: LITHIUM BATTERY STORAGE (Shown active for Hybrid & Off-Grid) */}
                <g transform="translate(267, 318)" opacity={systemType === 'on-grid' ? 0.35 : 1}>
                  <rect
                    width="135"
                    height="44"
                    rx="8"
                    fill="#0F172A"
                    stroke={systemType === 'on-grid' ? '#475569' : '#38BDF8'}
                    strokeWidth="2"
                  />
                  <text x="67" y="18" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">
                    {systemType === 'on-grid'
                      ? t('TANPA BATERAI (ON-GRID)', 'NO BATTERY (ON-GRID)')
                      : t(`BATERAI LITHIUM (${telemetry.batterySocPercent}%)`, `LITHIUM BATTERY (${telemetry.batterySocPercent}%)`)}
                  </text>
                  <text x="67" y="34" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="600">
                    {systemType === 'on-grid'
                      ? t('Langsung Suplai Siang Hari', 'Direct Daytime Supply')
                      : telemetry.batteryFlowKw > 0
                      ? `${t('Mengisi', 'Charging')} +${telemetry.batteryFlowKw} kW`
                      : telemetry.batteryFlowKw < 0
                      ? `${t('Menyuplai', 'Supplying')} ${Math.abs(telemetry.batteryFlowKw)} kW`
                      : t('Siaga Penuh', 'Full Standby')}
                  </text>
                </g>
              </g>

              {/* ANIMATED ENERGY POWER FLOW CABLES */}
              {/* 1. Cable: Solar Roof Panel -> Inverter (DC Gold) */}
              <path
                d="M 340 214 L 308 244"
                fill="none"
                stroke="#334155"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {isDaytime && (
                <path
                  d="M 340 214 L 308 244"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className={flowAnimationClass}
                />
              )}

              {/* 2. Cable: Inverter -> Home Load (AC Emerald Green) */}
              <path
                d="M 349 274 L 420 274"
                fill="none"
                stroke="#334155"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {(isDaytime || systemType !== 'on-grid') && (
                <path
                  d="M 349 274 L 420 274"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className={flowAnimationClass}
                />
              )}

              {/* 3. Cable: Inverter <-> Battery (Cyan) */}
              {systemType !== 'on-grid' && (
                <>
                  <path
                    d="M 308 304 L 308 318"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d={telemetry.batteryFlowKw >= 0 ? 'M 308 304 L 308 318' : 'M 308 318 L 308 304'}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className={flowAnimationClass}
                  />
                </>
              )}

              {/* 4. Cable: Left PLN Grid <-> Inverter */}
              {systemType !== 'off-grid' && (
                <>
                  <path
                    d="M 180 274 L 267 274"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d={telemetry.gridFlowKw >= 0 ? 'M 267 274 L 180 274' : 'M 180 274 L 267 274'}
                    fill="none"
                    stroke={telemetry.gridFlowKw >= 0 ? '#34D399' : '#C084FC'}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className={flowAnimationClass}
                  />
                </>
              )}
            </svg>

            {/* Bottom Live Status Bar Overlay inside Stage */}
            <div className="absolute bottom-3 left-3 right-3 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-amber-300">
                <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{telemetry.flowStateLabel}</span>
              </div>
              <div className="text-xs font-mono-num text-emerald-400 font-semibold">
                {t('Penghematan Jam Ini:', 'Hourly Savings:')}{' '}
                {formatRupiah(telemetry.instantSavingsPerHourIdr, lang)}/{t('jam', 'hr')}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT ZONE: Interactive Control Deck & Real-Time Metrics */}
        <div className="lg:col-span-4 p-6 sm:p-7 bg-[#0F1C36] flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>{t('Kontrol Simulasi Matahari', 'Solar Simulation Controls')}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> {t('Hentikan Siklus', 'Pause Cycle')}
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" /> {t('Putar Otomatis', 'Auto Play')}
                  </>
                )}
              </button>
            </div>

            {/* Slider 1: Jam Penyinaran Matahari */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium mb-2">
                <label htmlFor="sim-hour-slider" className="text-slate-300">
                  {t('Waktu Penyinaran Matahari:', 'Solar Irradiation Time:')}
                </label>
                <span className="font-mono-num font-bold text-amber-400 text-sm">
                  {formatHourString(hour)} ({t('Sudut', 'Angle')} {telemetry.sunAltitudeDeg}°)
                </span>
              </div>
              <input
                id="sim-hour-slider"
                type="range"
                min={6}
                max={20}
                step={0.5}
                value={hour}
                onChange={(e) => {
                  setIsAutoPlaying(false);
                  const val = parseFloat(e.target.value);
                  setHour(val);
                  if (val > 18 && weather !== 'malam') {
                    setWeather('malam');
                  } else if (val <= 18 && weather === 'malam') {
                    setWeather('cerah');
                  }
                }}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono-num">
                <span>{t('06:00 Pagi', '06:00 AM')}</span>
                <span>{t('12:00 Terik', '12:00 Peak')}</span>
                <span>{t('17:30 Sore', '05:30 PM')}</span>
                <span>{t('20:00 Malam', '08:00 PM')}</span>
              </div>
            </div>

            {/* Weather Condition Selector */}
            <div>
              <span className="block text-xs font-medium text-slate-300 mb-2">
                {t('Kondisi Cuaca & Intensitas Sinar:', 'Weather & Solar Irradiance:')}
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setWeather('cerah');
                    if (hour > 18) setHour(12);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                    effectiveWeather === 'cerah'
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('Cerah Terik', 'Clear Sunny')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWeather('berawan');
                    if (hour > 18) setHour(13);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                    effectiveWeather === 'berawan'
                      ? 'bg-sky-400 text-slate-950 border-sky-300'
                      : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <CloudSun className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('Berawan', 'Cloudy')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWeather('malam');
                    setHour(20);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                    effectiveWeather === 'malam'
                      ? 'bg-indigo-500 text-white border-indigo-400'
                      : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('Malam Hari', 'Nighttime')}</span>
                </button>
              </div>
            </div>

            {/* Slider 2: Kapasitas Sistem PLTS yang Disimulasikan */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium mb-2">
                <label htmlFor="sim-kwp-slider" className="text-slate-300">
                  {t('Kapasitas Panel Surya Terpasang:', 'Installed Solar Capacity:')}
                </label>
                <span className="font-mono-num font-bold text-emerald-400 text-sm">
                  {installedKwp.toFixed(1)} kWp ({Math.round((installedKwp * 1000) / 550)} {t('Panel', 'Panels')})
                </span>
              </div>
              <input
                id="sim-kwp-slider"
                type="range"
                min={3.3}
                max={55}
                step={1.1}
                value={installedKwp}
                onChange={(e) => setInstalledKwp(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Real-Time Telemetry Readout Grid */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-[11px] text-slate-400">
                  {t('Produksi Panel Surya', 'Solar PV Generation')}
                </div>
                <div className="text-lg font-bold font-mono-num text-amber-400 mt-0.5">
                  {telemetry.pvGenerationKw} kW
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {t('Iradiasi Sinar:', 'Solar Irradiance:')} {telemetry.irradiancePercent}%
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-[11px] text-slate-400">
                  {t('Konsumsi Beban Gedung', 'Building Power Load')}
                </div>
                <div className="text-lg font-bold font-mono-num text-emerald-400 mt-0.5">
                  {telemetry.homeLoadKw} kW
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {t('AC, Chiller & Penerangan', 'HVAC, Chillers & Lighting')}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onOpenCalculator}
              className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {t(
                  'Buka Kalkulator Investasi & ROI Lengkap',
                  'Open Full Investment & ROI Calculator'
                )}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
