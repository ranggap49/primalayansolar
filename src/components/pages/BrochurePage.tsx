import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Sparkles,
  Sun,
  Zap
} from 'lucide-react';
import { PROJECT_COMMERCIAL_IMG } from '../../data/initialData';
import { AppCmsState, BrochureItem, PublicPageRoute } from '../../types/solar';
import { AnimatedPageHeader } from '../AnimatedPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedCopyText } from '../../utils/siteCopyHelper';
import {
  localizeBrochure,
  localizeCompanyAddress,
  localizeGeoBranch
} from '../../data/englishContentTranslations';

interface BrochurePageProps {
  cmsState: AppCmsState;
  onNavigate: (page: PublicPageRoute) => void;
}

export const BrochurePage: React.FC<BrochurePageProps> = ({
  cmsState,
  onNavigate
}) => {
  const { lang, t } = useLanguage();
  const c = (key: string) => getLocalizedCopyText(cmsState.siteCopy, cmsState.siteCopyEn, lang, key);
  const [selectedBrochureId, setSelectedBrochureId] = useState<string>(
    cmsState.brochures[0]?.id || 'brc-1'
  );
  const [downloadFeedback, setDownloadFeedback] = useState<string>('');

  const localizedBrochures = cmsState.brochures.map((b) => localizeBrochure(b, lang));
  const activeBrochure: BrochureItem =
    localizedBrochures.find((b) => b.id === selectedBrochureId) ||
    localizedBrochures[0];

  const handleDownloadBrochure = (item: BrochureItem) => {
    const branches = cmsState.geoBranches.map((b) => localizeGeoBranch(b, lang));
    const localizedAddress = localizeCompanyAddress(cmsState.siteSettings.address, lang);
    const content =
      lang === 'en'
        ? `======================================================================
OFFICIAL DOCUMENT: ${item.title.toUpperCase()}
Document Code : ${item.code}
Company       : ${cmsState.siteSettings.companyName} (${cmsState.siteSettings.legalEntity})
Certification : ${cmsState.siteSettings.isoCertification}
Head Office   : ${localizedAddress}
Phone / WA    : ${cmsState.siteSettings.phone} / ${cmsState.siteSettings.whatsapp}
Official Email: ${cmsState.siteSettings.email}
======================================================================

DOCUMENT SUMMARY:
${item.subtitle}

KEY SPECIFICATIONS & SERVICE HIGHLIGHTS:
${item.highlights.map((h, idx) => `${idx + 1}. ${h}`).join('\n')}

PRIMA SOLAR ENERGI FLAGSHIP HARDWARE STANDARDS:
- Grade A / Tier-1 solar panels rated for +/- 25 years operational lifespan.
- Official 5-year warranty Tier-1 smart inverter with live smartphone monitoring.
- TUV-certified dedicated Solar DC cabling built for tropical durability.
- Complete electrical safety protection suite (SPD, MCB, Fuse, Grounding).

DIRECTORY OF 14 OFFICIAL PRIMA SOLAR ENERGI BRANCHES:
${branches.map((b) => `- ${b.city}: WhatsApp ${b.whatsapp}`).join('\n')}
======================================================================
`
        : `======================================================================
DOKUMEN RESMI: ${item.title.toUpperCase()}
Kode Dokumen : ${item.code}
Perusahaan   : ${cmsState.siteSettings.companyName} (${cmsState.siteSettings.legalEntity})
Sertifikasi  : ${cmsState.siteSettings.isoCertification}
Kantor Pusat : ${cmsState.siteSettings.address}
Telepon / WA : ${cmsState.siteSettings.phone} / ${cmsState.siteSettings.whatsapp}
Email Resmi  : ${cmsState.siteSettings.email}
======================================================================

RINGKASAN ISI DOKUMEN:
${item.subtitle}

POIN UTAMA SPESIFIKASI & LAYANAN:
${item.highlights.map((h, idx) => `${idx + 1}. ${h}`).join('\n')}

SPESIFIKASI PRODUK UNGGULAN PRIMA SOLAR ENERGI:
- Menggunakan panel surya Grade A / Tier-1 dengan masa pemakaian +/- 25 tahun.
- Menggunakan inverter Tier-1 bergaransi 5 tahun dengan fitur real-time monitoring via smartphone.
- Menggunakan kabel khusus untuk PLTS sehingga awet dan masa pemakaian lebih panjang.
- Dilengkapi dengan alat pengaman kelistrikan yang memadai sehingga keamanan lebih terjamin.

DAFTAR 14 CABANG RESMI PRIMA SOLAR ENERGI:
${branches.map((b) => `- ${b.city}: WhatsApp ${b.whatsapp}`).join('\n')}
======================================================================
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.fileName.replace(
      /\.pdf$/i,
      lang === 'en' ? '_Official_Summary.txt' : '_Ringkasan_Resmi.txt'
    );
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloadFeedback(
      lang === 'en'
        ? `Document "${item.title}" has been downloaded to your device!`
        : `Dokumen "${item.title}" berhasil diunduh ke perangkat Anda!`
    );
    setTimeout(() => setDownloadFeedback(''), 4000);
  };

  return (
    <div>
      {/* FULL-ANIMATED PAGE HEADER */}
      <AnimatedPageHeader
        badgeText={c('brochure.header.badge')}
        title={c('brochure.header.title')}
        subtitle={c('brochure.header.subtitle')}
        breadcrumbLabel="Brosur"
        backgroundImage={cmsState.pageContent?.brochureHeroImage || PROJECT_COMMERCIAL_IMG}
        animationConfig={cmsState.animationConfig}
        onNavigate={onNavigate}
        rightMetrics={[
          {
            label: 'Katalog Visual',
            value: 'Brosur 1 & 2',
            subtext: 'Paket & Spesifikasi'
          },
          {
            label: 'Dokumen Resmi',
            value: 'Brosur PDF',
            subtext: 'Company Profile PLTS'
          },
          {
            label: 'Kajian ROI',
            value: 'Proposal PDF',
            subtext: 'Simulasi Investasi'
          },
          {
            label: 'Standar Mutu',
            value: 'ISO 9001:2015',
            subtext: '263 Service Point'
          }
        ]}
      />

      {/* SECTION 1: 4 OFFICIAL BROCHURE & PROPOSAL CARDS (EXACT MATCH TO PRIMASOLARENERGI.COM/BROCHURE) */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto space-y-12">
        {downloadFeedback && (
          <div className="p-4 rounded-2xl bg-emerald-900 text-white text-sm font-semibold flex items-center gap-2.5 shadow-md">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{downloadFeedback}</span>
          </div>
        )}

        <div className="max-w-3xl">
          <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
            {c('brochure.dl.kicker')}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
            {c('brochure.dl.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
            {c('brochure.dl.subtitle')}
          </p>
        </div>

        {/* 4 Brochure Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {localizedBrochures.map((brc) => {
            const isSelected = activeBrochure.id === brc.id;
            return (
              <div
                key={brc.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'bg-[#0B1528] text-white border-amber-500 shadow-xl'
                    : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200 dark:border-slate-800 hover:border-amber-500/60 dark:hover:border-amber-400/60'
                }`}
              >
                <div>
                  <div className="relative h-44 rounded-xl overflow-hidden bg-slate-900 mb-4">
                    <img
                      src={brc.previewImageUrl}
                      alt={brc.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-num">
                      <span className="px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 font-bold">
                        {brc.code}
                      </span>
                      <span className="px-2 py-1 rounded-md bg-slate-950/80 text-white">
                        {brc.fileSize} · {brc.pagesCount} {t('Hal', 'Pages')}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`text-xs font-bold ${
                      isSelected ? 'text-amber-400' : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {brc.type}
                  </div>
                  <h3 className="text-base font-extrabold mt-1 leading-snug">
                    {brc.title}
                  </h3>
                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {brc.subtitle}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-200/80 dark:border-slate-700/60 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedBrochureId(brc.id)}
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-slate-800 text-amber-300'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{t('Buka Pratinjau Interaktif', 'Open Interactive Preview')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadBrochure(brc)}
                    className="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t('Unduh Dokumen', 'Download Document')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Animated Digital Brochure Viewer Stage */}
        <div className="rounded-3xl bg-[#070E1C] text-white border border-slate-800 p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono-num font-bold text-amber-400">
                <Sun className="w-4 h-4 animate-sun-corona" />
                <span>{t('PRATINJAU INTERAKTIF', 'INTERACTIVE PREVIEW')} · {activeBrochure.code}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {activeBrochure.title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                {activeBrochure.subtitle}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-slate-800">
                <div className="text-xs font-bold text-amber-400">
                  {t('ISI POKOK DOKUMEN INI:', 'DOCUMENT HIGHLIGHTS:')}
                </div>
                {activeBrochure.highlights.map((hl, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleDownloadBrochure(activeBrochure)}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {t(
                      `Unduh ${activeBrochure.code} Sekarang`,
                      `Download ${activeBrochure.code} Now`
                    )}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('kontak-kami')}
                  className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-xs sm:text-sm cursor-pointer"
                >
                  {c('brochure.dl.ctaProposal')}
                </button>
              </div>
            </div>

            {/* Right Interactive Specification Sheet & Blueprint */}
            <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                  <FileText className="w-4 h-4" />
                  <span>
                    {t('LEMBAR SPESIFIKASI TEKNIS RESMI', 'OFFICIAL TECHNICAL SPECIFICATION SHEET')} ({activeBrochure.fileName})
                  </span>
                </div>
                <span className="text-xs font-mono-num text-emerald-400">
                  ISO 9001:2015 Certified
                </span>
              </div>

              {activeBrochure.packageSpecs.length > 0 ? (
                <div className="space-y-3">
                  {activeBrochure.packageSpecs.map((pkg, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      <div>
                        <div className="text-xs font-bold text-amber-400">
                          {pkg.capacity}
                        </div>
                        <div className="text-sm font-bold text-white mt-0.5">
                          {pkg.panels}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">
                          {pkg.inverter}
                        </div>
                      </div>
                      <div className="sm:text-right flex flex-col justify-center">
                        <div className="text-xs font-mono-num font-bold text-emerald-400">
                          {pkg.estimatedOutput}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {t('Peruntukan:', 'Recommended For:')} {pkg.targetBuilding}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 text-xs text-slate-300">
                  {lang === 'en' ? (
                    <>
                      <div className="font-bold text-amber-400 text-sm">
                        Standard Component &amp; EPC Quality Benchmarks — PT. Primalayan Citra Mandiri:
                      </div>
                      <p>
                        1. <strong>Grade A / Tier-1 Solar Panels:</strong> High-efficiency photovoltaic modules engineered for +/- 25 years of dependable output.
                      </p>
                      <p>
                        2. <strong>Tier-1 Smart Inverters (5-Year Warranty):</strong> Built-in Wi-Fi telemetry and live mobile app monitoring.
                      </p>
                      <p>
                        3. <strong>Dedicated Solar DC Cabling:</strong> UV-resistant TUV-certified XLPO conductors built for tropical roofs.
                      </p>
                      <p>
                        4. <strong>Complete Electrical Protection:</strong> AC/DC surge arresters, circuit breakers, fuses, and grounding for total building safety.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="font-bold text-amber-400 text-sm">
                        Standar Baku Komponen &amp; Layanan PT. Primalayan Citra Mandiri:
                      </div>
                      <p>
                        1. <strong>Panel Surya Grade A / Tier-1:</strong> Waktu penggunaan mencapai +/- 25 tahun dengan efisiensi tinggi.
                      </p>
                      <p>
                        2. <strong>Inverter Tier-1 Garansi 5 Tahun:</strong> Dilengkapi fitur real-time monitoring via smartphone.
                      </p>
                      <p>
                        3. <strong>Kabel Khusus PLTS:</strong> Awet, tahan panas matahari tropis, dan masa pemakaian lebih panjang.
                      </p>
                      <p>
                        4. <strong>Alat Pengaman Kelistrikan Memadai:</strong> Menjamin keamanan instalasi rumah, kantor, maupun pabrik Anda.
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
