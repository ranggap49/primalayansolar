import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  FileCheck,
  MapPin,
  ShieldCheck,
  Sun,
  Users,
  Wrench,
  Zap,
  ArrowRight
} from 'lucide-react';
import { HARDWARE_INVERTER_IMG } from '../../data/initialData';
import { AppCmsState, PublicPageRoute } from '../../types/solar';
import { AnimatedPageHeader } from '../AnimatedPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedCopyText } from '../../utils/siteCopyHelper';
import {
  localizeArticle,
  localizeFaq,
  localizeService
} from '../../data/englishContentTranslations';

interface OurServicePageProps {
  cmsState: AppCmsState;
  onNavigate: (page: PublicPageRoute) => void;
}

export const OurServicePage: React.FC<OurServicePageProps> = ({
  cmsState,
  onNavigate
}) => {
  const { lang, t } = useLanguage();
  const c = (key: string) => getLocalizedCopyText(cmsState.siteCopy, cmsState.siteCopyEn, lang, key);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number>(1); // default Hybrid
  const [openFaqId, setOpenFaqId] = useState<string>(
    cmsState.faqs[0]?.id || ''
  );

  const whyChooseUsPillars = [
    {
      number: '01',
      title: c('services.pillar1.title'),
      subtitle: c('services.pillar1.subtitle'),
      description: c('services.pillar1.desc'),
      icon: Award,
      metric: t('Mitra Resmi Brand Global', 'Official Global Brand Partner')
    },
    {
      number: '02',
      title: c('services.pillar2.title'),
      subtitle: c('services.pillar2.subtitle'),
      description: c('services.pillar2.desc'),
      icon: Wrench,
      metric: t('263 Titik Servis Nasional', '263 Nationwide Service Points')
    },
    {
      number: '03',
      title: c('services.pillar3.title'),
      subtitle: c('services.pillar3.subtitle'),
      description: c('services.pillar3.desc'),
      icon: Users,
      metric: t('Sejak 2008 (>14–18 Thn)', 'Since 2008 (>14–18 Yrs)')
    },
    {
      number: '04',
      title: c('services.pillar4.title'),
      subtitle: c('services.pillar4.subtitle'),
      description: c('services.pillar4.desc'),
      icon: ShieldCheck,
      metric: 'ISO 9001:2015 Certified'
    },
    {
      number: '05',
      title: c('services.pillar5.title'),
      subtitle: c('services.pillar5.subtitle'),
      description: c('services.pillar5.desc'),
      icon: FileCheck,
      metric: t('PLTS Legal & Aman', 'Licensed & Safe Solar PV')
    }
  ];

  const localizedServices = cmsState.services.map((srv) => localizeService(srv, lang));
  const activeService = localizedServices[selectedServiceIdx] || localizedServices[0];
  const localizedArticles = cmsState.articles.map((art) => localizeArticle(art, lang));
  const localizedFaqs = cmsState.faqs.map((f) => localizeFaq(f, lang));

  return (
    <div>
      {/* FULL-ANIMATED PAGE HEADER */}
      <AnimatedPageHeader
        badgeText={c('services.header.badge')}
        title={c('services.header.title')}
        subtitle={c('services.header.subtitle')}
        breadcrumbLabel="Pelayanan Kami"
        backgroundImage={cmsState.pageContent?.servicesHeroImage || HARDWARE_INVERTER_IMG}
        animationConfig={cmsState.animationConfig}
        onNavigate={onNavigate}
        rightMetrics={[
          {
            label: 'After Sales PLTS',
            value: '263 Titik',
            subtext: 'O&M & Maintenance PLTS'
          },
          {
            label: 'Sertifikasi Mutu',
            value: 'ISO 9001:2015',
            subtext: 'EPC PLTS Resmi'
          },
          {
            label: 'Garansi Panel',
            value: '+/- 25 Tahun',
            subtext: 'Grade A / Tier-1'
          },
          {
            label: 'Garansi Inverter',
            value: '5 Tahun',
            subtext: '+ App Monitoring HP'
          }
        ]}
      />

      {/* SECTION 1: MENGAPA MEMILIH KAMI (EXACT 5 PILLARS FROM PRIMASOLARENERGI.COM/OUR-SERVICE) */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
            {c('services.pillars.kicker')}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
            {c('services.pillars.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
            {c('services.pillars.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUsPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 flex flex-col justify-between hover:border-amber-500/70 dark:hover:border-amber-400/70 transition-all shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0B1528] dark:bg-slate-800 border border-transparent dark:border-slate-700 text-amber-400 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono-num font-bold text-amber-700 dark:text-amber-400">
                      {t('PILAR', 'PILLAR')} #{pillar.number} · {pillar.metric}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <div className="text-xs font-semibold text-amber-700 dark:text-amber-400 mt-1">
                    {pillar.subtitle}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {t(
                      'Terverifikasi PT. Primalayan Citra Mandiri',
                      'Verified by PT. Primalayan Citra Mandiri'
                    )}
                  </span>
                </div>
              </div>
            );
          })}

          {/* 6th Card: Direct Consultation CTA Card with Animated Sun */}
          <div className="rounded-2xl bg-[#0B1528] text-white border border-slate-800 p-7 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                <Sun className="w-4 h-4 animate-sun-corona" />
                <span>{c('services.cta.badge')}</span>
              </div>
              <h3 className="text-xl font-extrabold text-white">
                {c('services.cta.title')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {c('services.cta.desc')}
              </p>
            </div>

            <div className="pt-6 flex flex-col gap-2.5 relative z-10">
              <button
                type="button"
                onClick={() => onNavigate('kontak-kami')}
                className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{c('services.cta.btnPrimary')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('brosur')}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer"
              >
                {c('services.cta.btnSecondary')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ANIMASI PERBANDINGAN SKEMA SISTEM PLTS (ON-GRID, HYBRID, OFF-GRID, INDUSTRI) */}
      <section className="py-16 sm:py-20 px-6 bg-[#070E1C] text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-bold text-amber-400">
                {c('services.sim.kicker')}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                {c('services.sim.title')}
              </h2>
            </div>

            {/* System Selector Buttons */}
            <div className="flex flex-wrap gap-2">
              {localizedServices.map((srv, idx) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setSelectedServiceIdx(idx)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedServiceIdx === idx
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {srv.title.split('(')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Animated Schematic Diagram for Selected Service (Bright Sunlit Daylight Theme) */}
            <div className="lg:col-span-7 bg-gradient-to-br from-sky-50 via-white to-amber-50/70 rounded-3xl border border-sky-200 p-6 sm:p-8 space-y-5 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono-num font-bold text-amber-700">
                    {t('SKEMA ANIMASI SISTEM', 'ANIMATED SYSTEM SCHEMATIC')} ·{' '}
                    {activeService.efficiencyBadge.toUpperCase()}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
                    {activeService.title}
                  </h3>
                </div>
                <Zap className="w-6 h-6 text-amber-500" />
              </div>

              <svg
                viewBox="0 0 680 340"
                className="w-full h-auto rounded-2xl bg-[#E0F2FE] border border-sky-200 shadow-inner"
                role="img"
                aria-label={t(`Skema Animasi ${activeService.title}`, `Animated Schematic: ${activeService.title}`)}
                data-testid="service-solar-schematic"
              >
                <defs>
                  <linearGradient id="srvSkyDaylight" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#7DD3FC" />
                    <stop offset="48%" stopColor="#CFEFFF" />
                    <stop offset="100%" stopColor="#FEFCE8" />
                  </linearGradient>
                  <radialGradient id="srvSunWash" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
                    <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="srvSunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="38%" stopColor="#FEF08A" stopOpacity="0.95" />
                    <stop offset="72%" stopColor="#F59E0B" stopOpacity="0.52" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Bright Sunlit Sky Backdrop & Soft Daylight Clouds */}
                <rect x="0" y="0" width="680" height="340" fill="url(#srvSkyDaylight)" />
                <circle cx="80" cy="75" r="150" fill="url(#srvSunWash)" />
                <g fill="#FFFFFF" fillOpacity="0.55">
                  <ellipse cx="375" cy="148" rx="46" ry="15" />
                  <ellipse cx="405" cy="144" rx="30" ry="12" />
                  <ellipse cx="120" cy="282" rx="52" ry="15" />
                  <ellipse cx="600" cy="154" rx="44" ry="14" />
                </g>

                {/* Animated Sun */}
                <g transform="translate(80, 75)">
                  <circle
                    cx="0"
                    cy="0"
                    r="50"
                    fill="url(#srvSunGlow)"
                    className="animate-sun-corona"
                  />
                  <circle cx="0" cy="0" r="19" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3.2" />
                  <text x="0" y="62" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="800">
                    {t('SINAR MATAHARI', 'SUNLIGHT')}
                  </text>
                </g>

                {/* Sunbeams to Solar Panel */}
                <line
                  x1="122"
                  y1="75"
                  x2="195"
                  y2="75"
                  stroke="#D97706"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="animate-energy-flow-fast"
                />

                {/* Solar Panel Node */}
                <g transform="translate(195, 38)">
                  <rect
                    x="0"
                    y="0"
                    width="140"
                    height="74"
                    rx="10"
                    fill="#1D4ED8"
                    stroke="#0284C7"
                    strokeWidth="2.5"
                  />
                  <line x1="46" y1="0" x2="46" y2="74" stroke="#93C5FD" strokeOpacity="0.35" />
                  <line x1="94" y1="0" x2="94" y2="74" stroke="#93C5FD" strokeOpacity="0.35" />
                  <line x1="0" y1="37" x2="140" y2="37" stroke="#93C5FD" strokeOpacity="0.35" />
                  <text x="70" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
                    {t('PANEL GRADE A', 'GRADE A PANELS')}
                  </text>
                  <text x="70" y="52" textAnchor="middle" fill="#FEF08A" fontSize="10" fontWeight="700">
                    {t('Tier-1 (+/- 25 Thn)', 'Tier-1 (+/- 25 Yrs)')}
                  </text>
                </g>

                {/* DC Cable to Inverter */}
                <line
                  x1="335"
                  y1="75"
                  x2="415"
                  y2="75"
                  stroke="#D97706"
                  strokeWidth="4"
                  className="animate-energy-flow-fast"
                />
                <text x="375" y="61" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="800">
                  {t('ARUS DC', 'DC POWER')}
                </text>

                {/* Smart Inverter Node */}
                <g transform="translate(415, 38)">
                  <rect
                    x="0"
                    y="0"
                    width="175"
                    height="74"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                  />
                  <text x="87" y="32" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                    {t('INVERTER TIER-1', 'TIER-1 INVERTER')}
                  </text>
                  <text x="87" y="52" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">
                    {t('Garansi 5 Thn + App HP', '5-Yr Warranty + Live App')}
                  </text>
                </g>

                {/* Branch to Battery (Active in Hybrid & Off-Grid) */}
                <path
                  d="M 502 112 L 502 225 L 345 225"
                  fill="none"
                  stroke={
                    activeService.slug === 'hybrid' || activeService.slug === 'off-grid'
                      ? '#059669'
                      : '#94A3B8'
                  }
                  strokeWidth="4"
                  className={
                    activeService.slug === 'hybrid' || activeService.slug === 'off-grid'
                      ? 'animate-energy-flow-fast'
                      : ''
                  }
                />

                {/* Battery Bank Node */}
                <g transform="translate(185, 188)">
                  <rect
                    x="0"
                    y="0"
                    width="160"
                    height="74"
                    rx="10"
                    fill={
                      activeService.slug === 'hybrid' || activeService.slug === 'off-grid'
                        ? '#ECFDF5'
                        : '#F8FAFC'
                    }
                    stroke={
                      activeService.slug === 'hybrid' || activeService.slug === 'off-grid'
                        ? '#059669'
                        : '#94A3B8'
                    }
                    strokeWidth="2.5"
                  />
                  <text x="80" y="32" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                    {t('BATERAI LITHIUM', 'LITHIUM BATTERY')}
                  </text>
                  <text
                    x="80"
                    y="52"
                    textAnchor="middle"
                    fill={
                      activeService.slug === 'hybrid' || activeService.slug === 'off-grid'
                        ? '#047857'
                        : '#64748B'
                    }
                    fontSize="10"
                    fontWeight="700"
                  >
                    {activeService.slug === 'hybrid' || activeService.slug === 'off-grid'
                      ? t('AKTIF: Backup Siang/Malam', 'ACTIVE: Day/Night Backup')
                      : t('Opsional (Tanpa Baterai)', 'Optional (Battery-Free)')}
                  </text>
                </g>

                {/* AC Supply to Building */}
                <path
                  d="M 545 112 L 545 225"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="4"
                  className="animate-energy-flow-fast"
                />
                <g transform="translate(445, 225)">
                  <rect
                    x="0"
                    y="0"
                    width="195"
                    height="74"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#0284C7"
                    strokeWidth="2.5"
                  />
                  <text x="97" y="32" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                    {t('BEBAN RUMAH / GEDUNG', 'BUILDING / HOME LOAD')}
                  </text>
                  <text x="97" y="52" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="700">
                    {t('AC, Lampu, Server & Mesin', 'HVAC, Lighting, Servers & Plant')}
                  </text>
                </g>
              </svg>

              <div className="p-4 rounded-2xl bg-white border border-sky-200 text-xs text-slate-700 shadow-xs">
                <strong className="text-amber-700">
                  {t('Sangat Cocok Untuk:', 'Ideal For:')}
                </strong>{' '}
                {activeService.idealFor}
              </div>
            </div>

            {/* Active Service Detailed Specs */}
            <div className="lg:col-span-5 bg-slate-900 rounded-3xl border border-amber-500/40 p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-400">
                  {t('MULAI', 'FROM')} {activeService.startingCapacityKwp} KWP
                </span>
                <span className="font-mono-num text-emerald-400 font-semibold">
                  {t(
                    `Garansi Performa ${activeService.warrantyYears} Tahun`,
                    `${activeService.warrantyYears}-Year Performance Warranty`
                  )}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-white">
                {activeService.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeService.description}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-slate-800">
                <div className="text-xs font-bold text-amber-400">
                  {t('TAHAPAN CARA KERJA SISTEM:', 'HOW THE SYSTEM WORKS:')}
                </div>
                {activeService.howItWorks.map((step, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                    <span className="font-mono-num font-bold text-amber-400 shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="text-xs font-bold text-emerald-400">
                  {t('SPESIFIKASI KOMPONEN TIER-1:', 'TIER-1 COMPONENT SPECIFICATIONS:')}
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {activeService.tier1Components.map((comp, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EDUKASI ARTIKEL & TANYA JAWAB (FAQ SCHEMA) */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Articles */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {c('services.articles.kicker')}
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('services.articles.title')}
              </h2>
            </div>

            <div className="space-y-4">
              {localizedArticles.map((article) => (
                <article
                  key={article.id}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 dark:hover:border-amber-400/60 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTimeMinutes} {t('menit baca', 'min read')}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1.5">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {article.content}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {c('services.faq.kicker')}
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('services.faq.title')}
              </h2>
            </div>

            <div className="space-y-3">
              {localizedFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors"
                    >
                      <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
