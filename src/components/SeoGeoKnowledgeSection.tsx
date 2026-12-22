import React, { useState } from 'react';
import {
  Factory,
  Building2,
  Home,
  Landmark,
  BookOpen,
  ChevronDown,
  CheckCircle2,
  TrendingUp,
  Leaf,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { ArticlePost, FaqItem, PublicPageRoute } from '../types/solar';
import { useLanguage } from '../context/LanguageContext';
import { sanitizeArticleHtml } from '../utils/seoGeoAnalyzer';
import { getLocalizedCopyText } from '../utils/siteCopyHelper';
import { localizeArticle, localizeFaq } from '../data/englishContentTranslations';

interface SeoGeoKnowledgeSectionProps {
  articles: ArticlePost[];
  faqs: FaqItem[];
  siteCopy?: Record<string, string>;
  siteCopyEn?: Record<string, string>;
  onNavigate: (page: PublicPageRoute) => void;
  onScrollToCalculator?: () => void;
}

type SectorTab = 'industri' | 'komersial' | 'residensial' | 'pemerintah';

export const SeoGeoKnowledgeSection: React.FC<SeoGeoKnowledgeSectionProps> = ({
  articles,
  faqs,
  siteCopy,
  siteCopyEn,
  onNavigate,
  onScrollToCalculator
}) => {
  const { t, lang } = useLanguage();
  const c = (key: string) => getLocalizedCopyText(siteCopy, siteCopyEn, lang, key);
  const [activeSector, setActiveSector] = useState<SectorTab>('industri');
  const [selectedArticleId, setSelectedArticleId] = useState<string>(articles[0]?.id || 'art-1');
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id || 'faq-geo-1');

  const localizedArticles = articles.map((a) => localizeArticle(a, lang));
  const localizedFaqs = faqs.map((f) => localizeFaq(f, lang));
  const activeArticle =
    localizedArticles.find((a) => a.id === selectedArticleId) || localizedArticles[0];

  const sectors = {
    industri: {
      id: 'industri' as SectorTab,
      icon: Factory,
      badge: t('Industrial & Manufacturing', 'Industrial & Manufacturing'),
      title: c('home.geo.sectorIndTitle'),
      subtitle: c('home.geo.sectorIndSubtitle'),
      description: c('home.geo.sectorIndDesc'),
      highlights: [
        t(
          'Biaya instalasi solar panel 100 kWp (harga pemasangan PLTS pabrik): ± Rp 1,15 M – Rp 1,32 M dengan ROI investasi PLTS 3,5–4,8 tahun',
          '100 kWp Industrial Benchmark: ~IDR 1.15B – 1.32B CAPEX with 3.5–4.8 year ROI payback'
        ),
        t(
          'Penghematan listrik pabrik dengan PLTS sebesar 40%–70% per bulan + penurunan suhu ruang bawah atap 3–4°C',
          '40%–70% monthly factory power bill reduction + 3–4°C cooler indoor roof temperature'
        ),
        t(
          'Implementasi renewable energy untuk manufaktur, PLTS kebun sawit, Perijinan PLTS (SLO/NIDI), Analisa teknis PLTS, Survey PLTS, Penjual PLTS, Suku cadang PLTS & Perawatan PLTS',
          'Full industrial engineering: site survey, technical analysis, SLO/NIDI permits, spare parts & O&M maintenance'
        )
      ],
      metrics: [
        { label: t('Kapasitas Tipikal', 'Typical Capacity'), value: '100 kWp – 5 MWp' },
        { label: t('Balik Modal (ROI)', 'Payback ROI'), value: t('3,5 – 4,8 Tahun', '3.5 – 4.8 Years') },
        { label: t('Hemat Listrik', 'Power Savings'), value: t('Rp 19 Jt – Rp 900 Jt+/bln', 'IDR 19M – 900M+/mo') }
      ]
    },
    komersial: {
      id: 'komersial' as SectorTab,
      icon: Building2,
      badge: t('Commercial Building', 'Commercial Building'),
      title: c('home.geo.sectorComTitle'),
      subtitle: c('home.geo.sectorComSubtitle'),
      description: c('home.geo.sectorComDesc'),
      highlights: [
        t(
          'PLTS untuk rumah sakit, hotel & PLTS untuk villa tersedia skema Hybrid + baterai LiFePO4 bebas mati lampu (<10 ms transfer time)',
          'Hospitals, hotels & villas benefit from Hybrid BESS battery backup (<10 ms zero-flicker switchover)'
        ),
        t(
          'Mendukung sertifikasi Greenship / Green Building Indonesia, PLTS Gudang logistik & laporan carbon reduction solutions perusahaan',
          'Supports Greenship / Green Building Indonesia certification & annual carbon reduction solutions reporting'
        ),
        t(
          'Solusi spesifik sektor: PLTS rooftop pabrik makanan dan minuman, PLTS untuk pabrik tekstil, PLTS industri manufaktur otomotif, PLTS untuk pabrik plastik, PLTS untuk cold storage dan industri logistik, serta PLTS rooftop gudang dan kawasan industri (PLTS ongrid, PLTS Hybrid & PLIS Offgrid)',
          'Sector-tailored rooftops for F&B, textile, automotive, plastics, cold storage, and industrial warehouses across On-Grid, Hybrid & Off-Grid systems'
        )
      ],
      metrics: [
        { label: t('Kapasitas Komersial', 'Commercial Scale'), value: '15 kWp – 500 kWp' },
        { label: t('Hemat Beban Chiller', 'Chiller Offset'), value: '45% – 73%' },
        { label: t('Garansi Inverter', 'Inverter Warranty'), value: t('5 Tahun Resmi', '5 Years Official') }
      ]
    },
    residensial: {
      id: 'residensial' as SectorTab,
      icon: Home,
      badge: t('Residential', 'Residential'),
      title: c('home.geo.sectorResTitle'),
      subtitle: c('home.geo.sectorResSubtitle'),
      description: c('home.geo.sectorResDesc'),
      highlights: [
        t(
          'Harga panel surya rumah paket On-Grid 3,3 kWp – 5,5 kWp mulai Rp 13 jutaan/kWp (hemat 40%–70%/bulan)',
          'On-Grid residential packages (3.3–5.5 kWp) starting from IDR 13M/kWp—saving 40%–70% monthly'
        ),
        t(
          'Tersedia PLTS atap rumah tipe Hybrid + baterai Lithium agar rumah bebas mati lampu (AC, lampu & Wi-Fi tetap menyala)',
          'Hybrid home packages keep lights, Wi-Fi, and AC running seamlessly during grid outages'
        ),
        t(
          'Pemasangan rapi anti-bocor & layanan after sales PLTS dan maintenance PLTS di 263 authorized service point',
          'Neat leak-free rooftop mounting backed by 263 nationwide authorized service points'
        )
      ],
      metrics: [
        { label: t('Paket Rumah', 'Home Packages'), value: '2,2 kWp – 20 kWp' },
        { label: t('Umur Panel Grade A', 'Panel Lifespan'), value: t('+/- 25 Tahun', '+/- 25 Years') },
        { label: t('Balik Modal', 'Payback Period'), value: t('4,5 – 6 Tahun', '4.5 – 6 Years') }
      ]
    },
    pemerintah: {
      id: 'pemerintah' as SectorTab,
      icon: Landmark,
      badge: t('Government & Public', 'Government & Public'),
      title: c('home.geo.sectorGovTitle'),
      subtitle: c('home.geo.sectorGovSubtitle'),
      description: c('home.geo.sectorGovDesc'),
      highlights: [
        t(
          'Dokumen legalitas lengkap: ISO 9001:2015, TKDN compliance, SLO (Sertifikat Laik Operasi) & NIDI resmi',
          'Full compliance documentation: ISO 9001:2015, SLO, and official NIDI utility registration'
        ),
        t(
          'Cocok untuk gedung kementerian/pemda, kampus, PLTS untuk sekolah, maupun area kepulauan 3T (Off-Grid)',
          'Tailored for ministry offices, schools, universities, and off-grid remote island public facilities'
        ),
        t(
          'Dukungan teknisi lokal siap panggil di 14 cabang utama dari Medan, Jakarta, Surabaya, Makassar hingga Ambon',
          'Dedicated local engineers across 14 major branches from Medan and Jakarta to Makassar and Ambon'
        )
      ],
      metrics: [
        { label: t('Sertifikasi Mutu', 'Quality Standard'), value: 'ISO 9001:2015' },
        { label: t('Jaringan Cabang', 'Branch Network'), value: t('14 Cabang + 263 Servis', '14 Branches + 263 Points') },
        { label: t('Legalitas', 'Compliance'), value: 'SLO · NIDI · AESI' }
      ]
    }
  };

  const currentSector = sectors[activeSector];

  return (
    <section
      id="pusat-edukasi-geo"
      className="py-16 sm:py-20 px-6 bg-[#F8FAFC] dark:bg-[#070D1A] border-b border-slate-200 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* PART 1: B2B & RESIDENTIAL TARGET MARKET MATRIX + ESG BENCHMARKS */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                {c('home.geo.sectorKicker')}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('home.geo.sectorTitle')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
                {c('home.geo.sectorSubtitle')}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(sectors) as SectorTab[]).map((key) => {
                const item = sectors[key];
                const Icon = item.icon;
                const active = activeSector === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveSector(key)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950 shadow-md'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-amber-500/60 dark:hover:border-amber-400/60'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.badge}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Sector Detail Stage */}
          <div className="rounded-3xl bg-[#070E1C] text-white border border-slate-800 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{currentSector.badge.toUpperCase()} · PRIMA SOLAR ENERGI</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {currentSector.title}
              </h3>

              <p className="text-xs sm:text-sm font-semibold text-emerald-300">
                {currentSector.subtitle}
              </p>

              <p className="text-sm text-slate-300 leading-relaxed">
                {currentSector.description}
              </p>

              <ul className="space-y-2.5 pt-2 border-t border-slate-800">
                {currentSector.highlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                {onScrollToCalculator ? (
                  <button
                    type="button"
                    onClick={onScrollToCalculator}
                    className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <TrendingUp className="w-4 h-4" />
                    <span>
                      {t('Hitung ROI & Biaya Sektor Ini', 'Calculate Sector ROI & Cost')}
                    </span>
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => onNavigate('kontak-kami')}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {t('Jadwalkan Survei & Audit Energi Gratis', 'Schedule Free Site Survey & Audit')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Metrics & Corporate B2B Keyword Summary Box */}
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-1 gap-3">
                {currentSector.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <span className="text-xs font-semibold text-slate-400">{m.label}</span>
                    <span className="text-sm sm:text-base font-extrabold font-mono-num text-amber-400">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <Leaf className="w-4 h-4 shrink-0" />
                  <span>{c('home.geo.esgBoxTitle')}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {c('home.geo.esgBoxDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: GEO AI SEARCH KNOWLEDGE HUB — 8 ARTIKEL PANDUAN & 10+ FAQ SCHEMA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: 8 GEO Authoritative Guides */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                {c('home.geo.guidesKicker')}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('home.geo.guidesTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                {c('home.geo.guidesSubtitle')}
              </p>
            </div>

            {/* Selector List of 8 Articles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {localizedArticles.map((art, idx) => {
                const isSelected = activeArticle?.id === art.id;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => setSelectedArticleId(art.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B1528] dark:bg-slate-800 text-white border-amber-500 dark:border-amber-400 shadow-md'
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-amber-500/60 dark:hover:border-amber-400/60'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono-num mb-1">
                      <span className={isSelected ? 'text-amber-400 font-bold' : 'text-amber-700 dark:text-amber-400 font-bold'}>
                        0{idx + 1}. {art.category}
                      </span>
                      <span className={isSelected ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}>
                        {art.readTimeMinutes} {t('mnt', 'min')}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                      {art.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Article Reader Card */}
            {activeArticle && (
              <article
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4"
                data-testid="active-article-reader"
              >
                {activeArticle.featuredImage && (
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                    <img
                      src={activeArticle.featuredImage}
                      alt={activeArticle.title}
                      className="w-full h-52 sm:h-60 object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-400">
                    <BookOpen className="w-4 h-4" />
                    {activeArticle.category}
                  </span>
                  <span>
                    {activeArticle.author} · {activeArticle.publishedDate}
                  </span>
                </div>
                <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  {activeArticle.title}
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-amber-100 bg-amber-50 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-400/30 p-3 rounded-xl">
                  {activeArticle.excerpt}
                </p>

                {activeArticle.isHtmlContent || /<[a-z][\s\S]*>/i.test(activeArticle.content) ? (
                  <div
                    className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 [&_h2]:text-base [&_h2]:font-extrabold [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_h2]:mt-3 [&_h3]:text-sm [&_h3]:font-bold [&_h3]:text-slate-900 dark:[&_h3]:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_blockquote]:border-l-4 [&_blockquote]:border-amber-500 [&_blockquote]:pl-3 [&_blockquote]:italic [&_img]:rounded-xl [&_img]:my-3 [&_img]:max-h-72 [&_img]:object-cover [&_a]:text-amber-600 [&_a]:underline"
                    dangerouslySetInnerHTML={{
                      __html: sanitizeArticleHtml(activeArticle.content)
                    }}
                  />
                ) : (
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeArticle.content}
                  </p>
                )}

                {activeArticle.tags && activeArticle.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {activeArticle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-100 dark:border-slate-800">
                  <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    {lang === 'id'
                      ? 'Terverifikasi Engineering PT. Primalayan Citra Mandiri'
                      : 'Engineering Verified by PT. Primalayan Citra Mandiri'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('pelayanan-kami')}
                    className="text-amber-700 dark:text-amber-400 font-bold hover:underline cursor-pointer"
                  >
                    {t('Lihat Semua Artikel & Layanan →', 'View All Guides & Services →')}
                  </button>
                </div>
              </article>
            )}
          </div>

          {/* Right 5 cols: 10+ Q&A GEO Accordion (Schema.org FAQPage) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                {c('home.geo.faqKicker')}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('home.geo.faqTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                {c('home.geo.faqSubtitle')}
              </p>
            </div>

            <div className="space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
              {localizedFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors"
                    >
                      <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-2.5">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
