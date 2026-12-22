import React, { useState } from 'react';
import {
  CheckCircle2,
  Play,
  Sun
} from 'lucide-react';
import { HERO_SOLAR_VILLA_IMG, PROJECT_COMMERCIAL_IMG } from '../../data/initialData';
import { AppCmsState, PublicPageRoute } from '../../types/solar';
import { AnimatedPageHeader } from '../AnimatedPageHeader';
import { formatRupiah } from '../../utils/solarCalculations';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedCopyText } from '../../utils/siteCopyHelper';
import { localizeVideo } from '../../data/englishContentTranslations';

interface VideoPageProps {
  cmsState: AppCmsState;
  onNavigate: (page: PublicPageRoute) => void;
}

export const VideoPage: React.FC<VideoPageProps> = ({ cmsState, onNavigate }) => {
  const { lang, t } = useLanguage();
  const c = (key: string) => getLocalizedCopyText(cmsState.siteCopy, cmsState.siteCopyEn, lang, key);
  const [selectedVideoIdx, setSelectedVideoIdx] = useState<number>(0);
  const [isPlayingMainVideo, setIsPlayingMainVideo] = useState<boolean>(false);
  const [ecoCapacityKwp, setEcoCapacityKwp] = useState<number>(15);

  const localizedVideos = cmsState.videos.map((v) => localizeVideo(v, lang));
  const activeVideo = localizedVideos[selectedVideoIdx] || localizedVideos[0];

  const annualKwh = Math.round(ecoCapacityKwp * 4.5 * 365 * 0.85);
  const annualSavingsIdr = Math.round(
    annualKwh * cmsState.calculatorConfig.plnTariffPerKwh
  );
  const savings25YearsIdr = annualSavingsIdr * 25;
  const co2TonsPerYear = Number(((annualKwh * 0.85) / 1000).toFixed(1));
  const equivalentTrees = Math.round(co2TonsPerYear * 45);

  return (
    <div>
      {/* FULL-ANIMATED PAGE HEADER */}
      <AnimatedPageHeader
        badgeText={c('video.header.badge')}
        title={c('video.header.title')}
        subtitle={c('video.header.subtitle')}
        breadcrumbLabel="Video"
        backgroundImage={cmsState.pageContent?.videoHeroImage || HERO_SOLAR_VILLA_IMG}
        animationConfig={cmsState.animationConfig}
        onNavigate={onNavigate}
        rightMetrics={[
          {
            label: 'Kampanye Utama',
            value: 'Save Our Earth',
            subtext: 'Save Our Life'
          },
          {
            label: 'Reduksi Emisi',
            value: t('0,85 kg CO₂', '0.85 kg CO₂'),
            subtext: 'Per kWh Listrik Surya'
          },
          {
            label: 'Umur Panel',
            value: '+/- 25 Tahun',
            subtext: 'Grade A / Tier-1'
          },
          {
            label: 'Monitoring',
            value: 'Live App HP',
            subtext: 'Garansi Inverter 5 Thn'
          }
        ]}
      />

      {/* SECTION 1: INTERACTIVE VIDEO THEATER */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
              {c('video.theater.kicker')}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              {c('video.theater.title')}
            </h2>
          </div>

          {/* Video Switcher Tabs */}
          <div className="flex flex-wrap gap-2">
            {localizedVideos.map((vid, idx) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => {
                  setSelectedVideoIdx(idx);
                  setIsPlayingMainVideo(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  selectedVideoIdx === idx
                    ? 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Play className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Video 0{idx + 1}: {vid.title.split('—')[0].trim()}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Featured Video Player + Takeaways */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl">
            <div className="aspect-video w-full relative overflow-hidden">
              {isPlayingMainVideo ? (
                <iframe
                  key={activeVideo.youtubeEmbedUrl}
                  src={`${activeVideo.youtubeEmbedUrl}?autoplay=1`}
                  title={activeVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingMainVideo(true)}
                  className="w-full h-full relative group text-left cursor-pointer block"
                >
                  <img
                    src={selectedVideoIdx === 0 ? HERO_SOLAR_VILLA_IMG : PROJECT_COMMERCIAL_IMG}
                    alt={activeVideo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <Play className="w-9 h-9 fill-current ml-1" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-4 max-w-xl">
                      {activeVideo.title}
                    </h3>
                    <span className="mt-3 px-4 py-1.5 rounded-xl bg-slate-950/85 border border-amber-400/50 text-amber-300 text-xs font-bold">
                      {t(
                        `Klik untuk Memutar Video YouTube Resmi (${activeVideo.duration})`,
                        `Click to Play Official YouTube Video (${activeVideo.duration})`
                      )}
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-amber-700 dark:text-amber-400">
                {activeVideo.category.toUpperCase()}
              </span>
              <span className="font-mono-num text-slate-500 dark:text-slate-400">
                {t('Durasi', 'Duration')} {activeVideo.duration}
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {activeVideo.title}
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeVideo.description}
            </p>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t('Poin Penting Video Ini:', 'Key Video Takeaways:')}
              </div>
              {activeVideo.keyTakeaways.map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All Videos Grid Below */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {localizedVideos.map((vid, idx) => (
            <div
              key={vid.id}
              className={`rounded-2xl border p-6 bg-white dark:bg-slate-900 flex flex-col justify-between transition-all ${
                selectedVideoIdx === idx
                  ? 'border-amber-500 ring-2 ring-amber-500/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                    VIDEO #0{idx + 1} · {vid.category}
                  </span>
                  <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                    YouTube ID: {vid.youtubeId}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {vid.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {vid.subtitle}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {t('Durasi:', 'Duration:')} {vid.duration}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedVideoIdx(idx);
                    setIsPlayingMainVideo(true);
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{t('Putar di Layar Utama', 'Play on Main Screen')}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE ANIMATION "SAVE OUR EARTH, SAVE OUR LIFE" */}
      <section className="py-16 sm:py-20 px-6 bg-[#070E1C] text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-bold text-amber-400">
              {c('video.eco.kicker')}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
              {c('video.eco.title')}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2">
              {c('video.eco.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Interactive Controls & Metrics */}
            <div className="lg:col-span-5 bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="eco-kwp-slider"
                    className="text-xs font-bold text-amber-400"
                  >
                    {t('GESER KAPASITAS PLTS ATAP:', 'ADJUST ROOFTOP SOLAR CAPACITY:')}
                  </label>
                  <span className="text-xl font-extrabold font-mono-num text-white">
                    {ecoCapacityKwp} kWp
                  </span>
                </div>
                <input
                  id="eco-kwp-slider"
                  type="range"
                  min={3}
                  max={200}
                  step={1}
                  value={ecoCapacityKwp}
                  onChange={(e) => setEcoCapacityKwp(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono-num text-slate-400 mt-1">
                  <span>{t('3 kWp (Rumah)', '3 kWp (Home)')}</span>
                  <span>{t('50 kWp (Kantor)', '50 kWp (Office)')}</span>
                  <span>{t('200 kWp (Pabrik)', '200 kWp (Factory)')}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs text-slate-400">
                    {t('Pohon Hijau Ditanam', 'Green Trees Planted')}
                  </div>
                  <div className="text-2xl font-extrabold font-mono-num text-emerald-400 mt-1">
                    {equivalentTrees} {t('Pohon/Thn', 'Trees/Yr')}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {t('Penyerapan Karbon Setara', 'Equivalent Carbon Absorption')}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs text-slate-400">
                    {t('Reduksi Emisi CO₂', 'CO₂ Emission Reduction')}
                  </div>
                  <div className="text-2xl font-extrabold font-mono-num text-amber-400 mt-1">
                    {co2TonsPerYear} {t('Ton/Thn', 'Tons/Yr')}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {t('Bebas Polusi Batubara', 'Zero Coal Grid Pollution')}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40">
                <div className="text-xs text-emerald-300 font-semibold">
                  {t(
                    'Akumulasi Penghematan Listrik 25 Tahun (Masa Pakai Panel Grade A):',
                    '25-Year Cumulative Electricity Savings (Grade A Panel Lifespan):'
                  )}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono-num text-white mt-1">
                  {formatRupiah(savings25YearsIdr, lang)}
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  {t('Produksi bersih:', 'Net solar yield:')} ±{' '}
                  {annualKwh.toLocaleString(lang === 'en' ? 'en-US' : 'id-ID')} kWh / {t('tahun', 'year')}
                </div>
              </div>
            </div>

            {/* Right Animated "Save Our Earth" SVG Scene (Bright Sunlit Daylight Theme) */}
            <div className="lg:col-span-7 bg-gradient-to-br from-sky-50 via-white to-emerald-50/75 rounded-3xl border border-sky-200 p-6 sm:p-8 shadow-lg">
              <svg
                viewBox="0 0 680 340"
                className="w-full h-auto rounded-2xl bg-[#E0F2FE] border border-sky-200 shadow-inner"
                role="img"
                aria-label={t(
                  'Animasi Save Our Earth Save Our Life Prima Solar Energi',
                  'Prima Solar Energi Save Our Earth Save Our Life Animation'
                )}
              >
                <defs>
                  <linearGradient id="earthSkyDaylight" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="55%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="#FEFCE8" />
                  </linearGradient>
                  <linearGradient id="earthMeadowDaylight" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <radialGradient id="earthSunWash" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#FDE68A" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="earthSunOrb" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="35%" stopColor="#FEF08A" stopOpacity="0.98" />
                    <stop offset="72%" stopColor="#F59E0B" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Bright Sunlit Sky & Green Meadow Ground */}
                <rect x="0" y="0" width="680" height="340" fill="url(#earthSkyDaylight)" />
                <circle cx="115" cy="85" r="160" fill="url(#earthSunWash)" />
                <g fill="#FFFFFF" fillOpacity="0.65">
                  <ellipse cx="420" cy="68" rx="48" ry="15" />
                  <ellipse cx="452" cy="64" rx="30" ry="12" />
                  <ellipse cx="565" cy="92" rx="42" ry="13" />
                </g>
                <path
                  d="M 0 282 Q 190 264 380 278 T 680 272 L 680 340 L 0 340 Z"
                  fill="url(#earthMeadowDaylight)"
                />

                {/* Animated Golden Sun */}
                <g transform="translate(115, 85)">
                  <circle
                    cx="0"
                    cy="0"
                    r="62"
                    fill="url(#earthSunOrb)"
                    className="animate-sun-corona"
                  />
                  <circle cx="0" cy="0" r="24" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3.5" />
                </g>

                {/* Sunbeams Flowing to Solar Roof & Green Earth */}
                <line
                  x1="155"
                  y1="100"
                  x2="310"
                  y2="165"
                  stroke="#D97706"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  className="animate-energy-flow-fast"
                />
                <line
                  x1="145"
                  y1="115"
                  x2="280"
                  y2="190"
                  stroke="#F59E0B"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  className="animate-energy-flow"
                />

                {/* Solar Powered Eco Building in Center */}
                <g transform="translate(245, 155)">
                  <polygon
                    points="0,45 95,0 190,45"
                    fill="#1D4ED8"
                    stroke="#0284C7"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="22"
                    y="45"
                    width="146"
                    height="95"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />
                  <text x="95" y="82" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="800">
                    {t('PLTS', 'SOLAR PV')} {ecoCapacityKwp} kWp
                  </text>
                  <text x="95" y="102" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">
                    {t('100% Energi Bersih', '100% Clean Energy')}
                  </text>
                  <text x="95" y="122" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600">
                    Zero Emission Building
                  </text>
                </g>

                {/* Green Energy Flow to Living Forest Ecosystem */}
                <path
                  d="M 415 215 L 515 215"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="4.5"
                  className="animate-energy-flow-fast"
                />

                {/* Green Earth & Trees Badge */}
                <g transform="translate(495, 130)">
                  <circle
                    cx="65"
                    cy="75"
                    r="58"
                    fill="#059669"
                    stroke="#ECFDF5"
                    strokeWidth="3.2"
                  />
                  <text x="65" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
                    SAVE OUR EARTH
                  </text>
                  <text x="65" y="82" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="800">
                    +{equivalentTrees} {t('Pohon', 'Trees')}
                  </text>
                  <text x="65" y="100" textAnchor="middle" fill="#ECFDF5" fontSize="9" fontWeight="600">
                    -{co2TonsPerYear} {t('Ton CO₂/Thn', 'Tons CO₂/Yr')}
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
