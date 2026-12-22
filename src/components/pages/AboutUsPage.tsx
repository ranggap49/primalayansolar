import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Sun,
  ArrowRight
} from 'lucide-react';
import { PROJECT_COMMERCIAL_IMG } from '../../data/initialData';
import { AppCmsState, PublicPageRoute } from '../../types/solar';
import { AnimatedPageHeader } from '../AnimatedPageHeader';
import { TestimonialsSection } from '../TestimonialsSection';
import { IndonesiaSolarMap } from '../IndonesiaSolarMap';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedCopyText } from '../../utils/siteCopyHelper';
import { localizeGeoBranch } from '../../data/englishContentTranslations';

interface AboutUsPageProps {
  cmsState: AppCmsState;
  onNavigate: (page: PublicPageRoute) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ cmsState, onNavigate }) => {
  const { lang, t, tr } = useLanguage();
  const c = (key: string) => getLocalizedCopyText(cmsState.siteCopy, cmsState.siteCopyEn, lang, key);
  const [selectedYearIdx, setSelectedYearIdx] = useState<number>(4);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    cmsState.geoBranches[0]?.id || ''
  );

  const localizedBranches = cmsState.geoBranches.map((b) => localizeGeoBranch(b, lang));

  const selectedBranch =
    localizedBranches.find((b) => b.id === selectedBranchId) ||
    localizedBranches[0];

  const milestones = [
    {
      year: '2008',
      title: c('about.milestone1.title'),
      summary: c('about.milestone1.summary'),
      highlight: t(
        'Fondasi Keunggulan Layanan Pelanggan Nasional',
        'Foundation of National Service Excellence'
      )
    },
    {
      year: '2013',
      title: c('about.milestone2.title'),
      summary: c('about.milestone2.summary'),
      highlight: t(
        'Puluhan Ribu Pelanggan Terlayani Setiap Tahun',
        'Tens of Thousands of Customers Served Annually'
      )
    },
    {
      year: '2018',
      title: c('about.milestone3.title'),
      summary: c('about.milestone3.summary'),
      highlight: 'ISO 9001:2015 Certified Quality Management'
    },
    {
      year: '2021',
      title: c('about.milestone4.title'),
      summary: c('about.milestone4.summary'),
      highlight: t(
        '263 Titik Layanan & 14 Cabang Utama PLTS',
        '263 Service Points & 14 Major Solar Branches'
      )
    },
    {
      year: t('Kini', 'Today'),
      title: c('about.milestone5.title'),
      summary: c('about.milestone5.summary'),
      highlight: t(
        'Solusi PLTS Kustom Sesuai Kebutuhan Pelanggan',
        'Custom-Engineered Solar Solutions for Every Client'
      )
    }
  ];

  const expertTeams = [
    {
      role: c('about.team.1Role'),
      title: c('about.team.1Title'),
      description: c('about.team.1Desc'),
      stats: t('Presisi Desain 99,2% · Standar Tier-1', '99.2% Design Precision · Tier-1 Standard')
    },
    {
      role: c('about.team.2Role'),
      title: c('about.team.2Title'),
      description: c('about.team.2Desc'),
      stats: t('Bebas Bocor · Standar K3 Konstruksi', 'Zero-Leak Guarantee · Certified HSE Safety')
    },
    {
      role: c('about.team.3Role'),
      title: c('about.team.3Title'),
      description: c('about.team.3Desc'),
      stats: t('Garansi Inverter 5 Thn · PLTS Legal Resmi', '5-Yr Inverter Warranty · Certified Grid Sync')
    },
    {
      role: c('about.team.4Role'),
      title: c('about.team.4Title'),
      description: c('about.team.4Desc'),
      stats: t('Murah, Mudah, Cepat & Berkualitas', 'Affordable, Easy, Fast & High-Quality')
    }
  ];

  return (
    <div>
      {/* FULL-ANIMATED PAGE HEADER */}
      <AnimatedPageHeader
        badgeText={c('about.header.badge')}
        title={c('about.header.title')}
        subtitle={tr(cmsState.siteSettings.aboutHistory)}
        breadcrumbLabel={t('Tentang Kami', 'About Us')}
        backgroundImage={cmsState.pageContent?.aboutHeroImage || PROJECT_COMMERCIAL_IMG}
        animationConfig={cmsState.animationConfig}
        onNavigate={onNavigate}
        rightMetrics={[
          {
            label: c('about.metric1.label'),
            value: c('about.metric1.value'),
            subtext: c('about.metric1.subtext')
          },
          {
            label: c('about.metric2.label'),
            value: c('about.metric2.value'),
            subtext: c('about.metric2.subtext')
          },
          {
            label: c('about.metric3.label'),
            value: c('about.metric3.value'),
            subtext: c('about.metric3.subtext')
          },
          {
            label: c('about.metric4.label'),
            value: c('about.metric4.value'),
            subtext: c('about.metric4.subtext')
          }
        ]}
      />

      {/* SECTION 1: PROFIL PERUSAHAAN & TIMELINE ANIMASI PERJALANAN KORPORAT */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
              {c('about.history.kicker')}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              {c('about.history.title')}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {c('about.history.p1')}
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {c('about.history.p2')}
            </p>

            <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300">
                <Award className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{c('about.iso.title')}</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {c('about.iso.desc')}
              </p>
            </div>
          </div>

          {/* Interactive Animated Corporate Timeline */}
          <div className="lg:col-span-7 bg-[#0B1528] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400">
                  {c('about.timeline.kicker')}
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  {c('about.timeline.title')}
                </h3>
              </div>
              <Sun className="w-6 h-6 text-amber-400 animate-sun-corona" />
            </div>

            {/* Animated SVG Solar Timeline Track */}
            <div className="relative pt-4 pb-2">
              <svg viewBox="0 0 600 60" className="w-full h-14 overflow-visible" aria-hidden="true">
                <line
                  x1="40"
                  y1="30"
                  x2="560"
                  y2="30"
                  stroke="#1E293B"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <line
                  x1="40"
                  y1="30"
                  x2={40 + selectedYearIdx * 130}
                  y2="30"
                  stroke="#F59E0B"
                  strokeWidth="6"
                  strokeLinecap="round"
                  className="animate-energy-flow-fast"
                />
                {milestones.map((m, idx) => {
                  const cx = 40 + idx * 130;
                  const active = idx <= selectedYearIdx;
                  return (
                    <g key={m.year} transform={`translate(${cx}, 30)`}>
                      <circle
                        cx="0"
                        cy="0"
                        r={idx === selectedYearIdx ? 14 : 9}
                        fill={active ? '#F59E0B' : '#0F172A'}
                        stroke={active ? '#FEF08A' : '#475569'}
                        strokeWidth="3"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="grid grid-cols-5 gap-2 mt-1">
                {milestones.map((m, idx) => (
                  <button
                    key={m.year}
                    type="button"
                    onClick={() => setSelectedYearIdx(idx)}
                    className={`py-2 px-2 rounded-xl text-xs font-mono-num font-bold transition-all cursor-pointer text-center ${
                      selectedYearIdx === idx
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {m.year}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Milestone Card */}
            <div className="p-6 rounded-2xl bg-slate-900/95 border border-amber-500/40 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono-num font-bold text-amber-400">
                  {t('TONGGAK SEJARAH', 'MILESTONE')} · {milestones[selectedYearIdx].year}
                </span>
                <span className="text-xs font-semibold text-emerald-400">
                  {milestones[selectedYearIdx].highlight}
                </span>
              </div>
              <h4 className="text-xl font-bold text-white">
                {milestones[selectedYearIdx].title}
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {milestones[selectedYearIdx].summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TIM AHLI KAMI (EXACT SECTION FROM PRIMASOLARENERGI.COM/ABOUT-US) */}
      <section className="py-16 sm:py-20 px-6 bg-white dark:bg-[#0B1528] border-y border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
              {c('about.team.kicker')}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              {c('about.team.title')}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
              {c('about.team.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {expertTeams.map((team, idx) => (
              <div
                key={team.title}
                className="p-7 rounded-2xl bg-[#F8FAFC] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 dark:hover:border-amber-400/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="font-bold text-amber-700 dark:text-amber-400">
                      0{idx + 1}. {team.role}
                    </span>
                    <span className="font-mono-num text-emerald-700 dark:text-emerald-400 font-semibold">
                      {team.stats}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{team.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                    {team.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    {t(
                      'Pelatihan Resmi & Standar Mutu ISO 9001:2015',
                      'Official Technical Training & ISO 9001:2015 Quality Standard'
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: KANTOR CABANG & PETA ANIMASI INTERAKTIF INDONESIA (14+ CABANG RESMI) */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
            {c('about.map.kicker')}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
            {c('about.map.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
            {c('about.map.subtitle')}
          </p>
        </div>

        {/* Interactive Animated Indonesia Solar Branch Network Map */}
        <div className="rounded-3xl bg-[#070E1C] text-white border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2.5">
              <Sun className="w-5 h-5 text-amber-400 animate-sun-corona" />
              <span className="text-xs sm:text-sm font-bold text-amber-400">
                {c('about.map.bannerTitle')}
              </span>
            </div>
            <span className="text-xs text-slate-300 font-mono-num">
              {t('Cabang Terpilih:', 'Selected Branch:')}{' '}
              <strong className="text-amber-400">{selectedBranch?.city || '-'}</strong> (PSH {selectedBranch?.peakSunHours ?? '-'}{' '}
              {t('Jam/Hari', 'Hrs/Day')})
            </span>
          </div>

          {selectedBranch && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Accurate SVG Animated Map of Indonesia with Sunbeams to Selected Branch */}
              <div className="lg:col-span-8">
                <IndonesiaSolarMap
                  branches={localizedBranches}
                  selectedBranch={selectedBranch}
                  onSelectBranch={setSelectedBranchId}
                  language={lang}
                />

                {/* Quick City Selector Buttons */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {localizedBranches.map((branch) => (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedBranch.id === branch.id
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {branch.city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Branch Detail Card */}
              <div className="lg:col-span-4 bg-slate-900/95 rounded-2xl border border-amber-500/40 p-6 space-y-4">
                <div>
                  <span className="text-xs font-mono-num text-amber-400 font-bold">
                    {t('CABANG RESMI PRIMA SOLAR ENERGI', 'OFFICIAL PRIMA SOLAR ENERGI BRANCH')}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mt-1">
                    {selectedBranch.city}
                  </h3>
                  <div className="text-xs text-slate-400">{selectedBranch.province}</div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="text-[11px] text-slate-400">
                      {t('Radiasi Surya', 'Solar Irradiance')}
                    </div>
                    <div className="text-lg font-extrabold font-mono-num text-amber-400">
                      {selectedBranch.peakSunHours} PSH
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {t('Jam Terik / Hari', 'Peak Hours / Day')}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="text-[11px] text-slate-400">
                      {t('Kapasitas Kota', 'City Capacity')}
                    </div>
                    <div className="text-lg font-extrabold font-mono-num text-emerald-400">
                      {selectedBranch.totalInstalledMw} MWp
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {selectedBranch.completedProjectsCount}+ {t('Proyek', 'Projects')}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{selectedBranch.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-mono-num font-bold text-white">
                      WA: {selectedBranch.whatsapp}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={selectedBranch.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>
                      {t('Hubungi WhatsApp Cabang', 'Contact Branch WhatsApp')}{' '}
                      {selectedBranch.city.split(' ')[0]}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('kontak-kami')}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {t(
                        `Lihat Tabel Lengkap ${cmsState.geoBranches.length} Cabang`,
                        `View Full ${cmsState.geoBranches.length}-Branch Directory`
                      )}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: TESTIMONI PELANGGAN */}
      <TestimonialsSection
        testimonials={cmsState.testimonials}
        siteCopy={cmsState.siteCopy}
        siteCopyEn={cmsState.siteCopyEn}
        onNavigate={onNavigate}
      />
    </div>
  );
};

