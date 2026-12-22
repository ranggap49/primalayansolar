import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sun,
  Wrench,
  X,
  Zap
} from 'lucide-react';
import { PROJECT_INDUSTRIAL_IMG } from '../../data/initialData';
import { ActivityItem, AppCmsState, PublicPageRoute } from '../../types/solar';
import { AnimatedPageHeader } from '../AnimatedPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedCopyText } from '../../utils/siteCopyHelper';
import { localizeActivity } from '../../data/englishContentTranslations';

interface ActivityPageProps {
  cmsState: AppCmsState;
  onNavigate: (page: PublicPageRoute) => void;
}

export const ActivityPage: React.FC<ActivityPageProps> = ({
  cmsState,
  onNavigate
}) => {
  const { lang, t, tr } = useLanguage();
  const c = (key: string) => getLocalizedCopyText(cmsState.siteCopy, cmsState.siteCopyEn, lang, key);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedStepIdx, setSelectedStepIdx] = useState<number>(2);
  const [activeLightboxItem, setActiveLightboxItem] = useState<ActivityItem | null>(
    null
  );

  const epcWorkflowSteps = [
    {
      step: '01',
      title: c('activity.sop.1Title'),
      desc: c('activity.sop.1Desc')
    },
    {
      step: '02',
      title: c('activity.sop.2Title'),
      desc: c('activity.sop.2Desc')
    },
    {
      step: '03',
      title: c('activity.sop.3Title'),
      desc: c('activity.sop.3Desc')
    },
    {
      step: '04',
      title: c('activity.sop.4Title'),
      desc: c('activity.sop.4Desc')
    },
    {
      step: '05',
      title: c('activity.sop.5Title'),
      desc: c('activity.sop.5Desc')
    }
  ];

  const categories = [
    'Semua',
    'Instalasi Atap',
    'Komisioning Inverter',
    'Survei Teknis',
    'Serah Terima & O&M'
  ];

  const filteredActivities = (
    selectedCategory === 'Semua'
      ? cmsState.activities
      : cmsState.activities.filter((item) => item.category === selectedCategory)
  ).map((act) => localizeActivity(act, lang));

  const localizedLightboxItem = activeLightboxItem
    ? localizeActivity(activeLightboxItem, lang)
    : null;

  return (
    <div>
      {/* FULL-ANIMATED PAGE HEADER */}
      <AnimatedPageHeader
        badgeText={c('activity.header.badge')}
        title={c('activity.header.title')}
        subtitle={c('activity.header.subtitle')}
        breadcrumbLabel="Kegiatan"
        backgroundImage={cmsState.pageContent?.activityHeroImage || PROJECT_INDUSTRIAL_IMG}
        animationConfig={cmsState.animationConfig}
        onNavigate={onNavigate}
        rightMetrics={[
          {
            label: 'Dokumentasi',
            value: `${cmsState.activities.length}+ Kegiatan`,
            subtext: 'Instalasi Resmi Lapangan'
          },
          {
            label: 'Standar Kerja',
            value: 'ISO 9001:2015',
            subtext: 'QC & K3 Ketat'
          },
          {
            label: 'Kabel & Proteksi',
            value: '100% Khusus PLTS',
            subtext: 'TUV Certified + SPD'
          },
          {
            label: 'Dukungan Servis',
            value: '263 Titik',
            subtext: 'Seluruh Indonesia'
          }
        ]}
      />

      {/* SECTION 1: ANIMATED 5-STEP EPC INSTALLATION WORKFLOW */}
      <section className="py-16 px-6 bg-[#0B1528] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-amber-400">
                {c('activity.sop.kicker')}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {c('activity.sop.title')}
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold">
              <Sun className="w-4 h-4 animate-sun-corona" />
              <span>
                {t(
                  'Klik tahapan untuk melihat detail standar pengerjaan',
                  'Click any stage to inspect technical execution standards'
                )}
              </span>
            </div>
          </div>

          {/* Animated SVG Progress Conduit */}
          <div className="hidden md:block">
            <svg viewBox="0 0 1000 54" className="w-full h-14" aria-hidden="true">
              <line
                x1="80"
                y1="27"
                x2="920"
                y2="27"
                stroke="#1E293B"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="80"
                y1="27"
                x2={80 + selectedStepIdx * 210}
                y2="27"
                stroke="#F59E0B"
                strokeWidth="6"
                strokeLinecap="round"
                className="animate-energy-flow-fast"
              />
              {epcWorkflowSteps.map((s, idx) => {
                const cx = 80 + idx * 210;
                const active = idx <= selectedStepIdx;
                return (
                  <g
                    key={s.step}
                    transform={`translate(${cx}, 27)`}
                    onClick={() => setSelectedStepIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r={idx === selectedStepIdx ? 15 : 10}
                      fill={active ? '#F59E0B' : '#0F172A'}
                      stroke={active ? '#FEF08A' : '#475569'}
                      strokeWidth="3"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {epcWorkflowSteps.map((step, idx) => {
              const isSelected = selectedStepIdx === idx;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setSelectedStepIdx(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-amber-400 shadow-lg'
                      : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-mono-num font-bold text-amber-400">
                    {t('TAHAP', 'STAGE')} #{step.step}
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: GALERI KEGIATAN LAPANGAN (8+ DOKUMENTASI RESMI) */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
              {c('activity.gallery.kicker')}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              {c('activity.gallery.title')}
            </h2>
          </div>

          {/* Category Filter */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 dark:bg-slate-900 dark:border dark:border-slate-800 rounded-xl self-start lg:self-auto"
            role="group"
            aria-label={t('Filter Kategori Kegiatan', 'Filter Activity Category')}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tr(cat)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredActivities.map((act) => (
            <article
              key={act.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col justify-between group hover:border-amber-500/70 dark:hover:border-amber-400/70 transition-all shadow-xs"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img
                    src={act.imageUrl}
                    alt={act.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-num text-amber-300">
                    <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-xs">
                      {act.category}
                    </span>
                    <span className="px-2 py-1 rounded-md bg-slate-950/80 text-white">
                      {act.capacityKwp}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      {act.location}
                    </span>
                    <span className="font-mono-num text-[11px] text-slate-300">
                      Ref: {act.originalAssetCode}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {act.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed line-clamp-3">
                    {act.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveLightboxItem(act)}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Camera className="w-3.5 h-3.5 text-amber-400" />
                  <span>{c('activity.gallery.btnDetail')}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INTERACTIVE ACTIVITY LIGHTBOX MODAL */}
      {localizedLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full overflow-hidden border border-slate-200 dark:border-slate-700 shadow-2xl">
            <div className="relative h-64 sm:h-72 bg-slate-900">
              <img
                src={localizedLightboxItem.imageUrl}
                alt={localizedLightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveLightboxItem(null)}
                aria-label={t('Tutup modal dokumentasi', 'Close documentation modal')}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/80 text-white flex items-center justify-center hover:bg-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="text-xs font-mono-num text-amber-400 font-bold">
                  {localizedLightboxItem.category} · {localizedLightboxItem.location} ·{' '}
                  {localizedLightboxItem.capacityKwp}
                </div>
                <h3 id="lightbox-title" className="text-xl font-extrabold mt-1">
                  {localizedLightboxItem.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {localizedLightboxItem.description}
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {t('Standar Teknis Pengerjaan:', 'Engineering & Workmanship Standards:')}
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {localizedLightboxItem.technicalHighlights.map((hl, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                  {t('Arsip Dokumentasi:', 'Archive Ref:')} {localizedLightboxItem.originalAssetCode}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveLightboxItem(null)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  {t('Tutup Pratinjau', 'Close Preview')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
