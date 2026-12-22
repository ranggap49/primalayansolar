import React, { useState } from 'react';
import {
  Star,
  Quote,
  CheckCircle2,
  TrendingDown,
  MapPin,
  Zap,
  Building2,
  ArrowRight
} from 'lucide-react';
import { CustomerTestimonial, PublicPageRoute } from '../types/solar';
import { formatRupiah } from '../utils/solarCalculations';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedCopyText } from '../utils/siteCopyHelper';

interface TestimonialsSectionProps {
  testimonials: CustomerTestimonial[];
  siteCopy?: Record<string, string>;
  siteCopyEn?: Record<string, string>;
  onNavigate?: (page: PublicPageRoute) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials,
  siteCopy,
  siteCopyEn,
  onNavigate
}) => {
  const { lang, t, tr } = useLanguage();
  const c = (key: string) => getLocalizedCopyText(siteCopy, siteCopyEn, lang, key);
  const [selectedSector, setSelectedSector] = useState<'Semua' | 'Residensial' | 'Komersial' | 'Industri'>('Semua');
  const [activeSpotlightId, setActiveSpotlightId] = useState<string>(
    testimonials[0]?.id || 'testi-1'
  );

  const filteredTestimonials =
    selectedSector === 'Semua'
      ? testimonials
      : testimonials.filter((item) => item.sector === selectedSector);

  const spotlightItem =
    testimonials.find((item) => item.id === activeSpotlightId) ||
    filteredTestimonials[0] ||
    testimonials[0];

  const monthlySavedIdr = spotlightItem
    ? Math.max(0, spotlightItem.billBeforeIdr - spotlightItem.billAfterIdr)
    : 0;

  return (
    <section
      id="testimoni-pelanggan"
      className="py-16 sm:py-20 px-6 bg-gradient-to-b from-slate-950 via-[#0B1528] to-slate-950 text-white border-y border-slate-800 relative overflow-hidden"
    >
      {/* Subtle Decorative Solar Glow in Background */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header + Aggregate Satisfaction Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-400 uppercase tracking-wider">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{c('home.testi.kicker')}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1.5 leading-tight">
              {c('home.testi.title')}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              {c('home.testi.subtitle')}
            </p>
          </div>

          {/* Aggregate Rating Box */}
          <div className="flex items-center gap-4 bg-slate-900/90 border border-slate-700/80 rounded-2xl px-5 py-4 shrink-0">
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1.5 text-base font-extrabold text-white font-mono">
                  4.98 / 5.0
                </span>
              </div>
              <div className="text-xs text-slate-300 mt-1">
                {c('home.testi.ratingNote')}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Sector Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div
            className="inline-flex flex-wrap items-center gap-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800"
            role="tablist"
            aria-label={t('Filter Sektor Testimoni', 'Filter Testimonials by Sector')}
          >
            {(
              [
                { id: 'Semua', labelId: 'Semua Sektor', labelEn: 'All Sectors' },
                { id: 'Residensial', labelId: 'Residensial / Rumah', labelEn: 'Residential' },
                { id: 'Komersial', labelId: 'Komersial & Resort', labelEn: 'Commercial & Resort' },
                { id: 'Industri', labelId: 'Pabrik & Industri', labelEn: 'Industrial Plants' }
              ] as const
            ).map((tab) => {
              const isActive = selectedSector === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSector(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {t(tab.labelId, tab.labelEn)}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-400">
            {t(
              'Klik salah satu kartu testimoni untuk melihat perbandingan tagihan PLN sebelum & sesudah PLTS',
              'Click any testimonial card to inspect its Before & After PLN electricity bill comparison'
            )}
          </div>
        </div>

        {/* Featured Spotlight Comparison Card (Before vs After PLTS Bill Animation) */}
        {spotlightItem && (
          <div className="mb-10 rounded-2xl bg-gradient-to-r from-slate-900 via-[#101F3C] to-slate-900 border border-amber-400/30 p-6 sm:p-8 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left 7 Cols: Highlighted Quote & Client Profile */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {lang === 'en' ? spotlightItem.verifiedBadgeEn : spotlightItem.verifiedBadge}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
                    <Zap className="w-3.5 h-3.5" />
                    {t('Sistem', 'System')}: {tr(spotlightItem.systemType)} ({spotlightItem.capacityKwp}{' '}
                    kWp)
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    {tr(spotlightItem.city)}
                  </span>
                </div>

                <div className="relative">
                  <Quote
                    className="w-8 h-8 text-amber-400/30 absolute -top-2 -left-2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <blockquote className="pl-6 text-base sm:text-lg lg:text-xl font-medium text-white leading-relaxed italic">
                    “{lang === 'en' ? spotlightItem.quoteEn : spotlightItem.quoteId}”
                  </blockquote>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                  <div>
                    <div className="text-base sm:text-lg font-extrabold text-amber-400">
                      {spotlightItem.clientName}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-300">
                      {lang === 'en' ? spotlightItem.clientRoleEn : spotlightItem.clientRole} —{' '}
                      <strong className="text-white">{tr(spotlightItem.companyOrResidence)}</strong>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: spotlightItem.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Animated Before vs After Monthly Electricity Bill Comparison */}
              <div className="lg:col-span-5 bg-slate-950/85 border border-white/15 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    {t(
                      'Perbandingan Tagihan Listrik Bulanan',
                      'Monthly Electricity Bill Comparison'
                    )}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 font-mono text-xs font-extrabold flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5" />
                    -{spotlightItem.savingsPercent}%
                  </span>
                </div>

                {/* Before PLTS Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {t('Sebelum Pasang PLTS (PLN 100%)', 'Before Solar PV (100% Grid)')}
                    </span>
                    <span className="font-mono font-bold text-rose-400 line-through">
                      {formatRupiah(spotlightItem.billBeforeIdr, lang)}
                      {t('/bln', '/mo')}
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-rose-500/80 rounded-full w-full" />
                  </div>
                </div>

                {/* After PLTS Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-emerald-300 font-semibold">
                      {t('Sesudah Pasang Prima Solar Energi', 'After Prima Solar Energi Installation')}
                    </span>
                    <span className="font-mono font-extrabold text-emerald-400">
                      {formatRupiah(spotlightItem.billAfterIdr, lang)}
                      {t('/bln', '/mo')}
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(15, 100 - spotlightItem.savingsPercent)}%`
                      }}
                    />
                  </div>
                </div>

                {/* Net Monthly Savings Highlight */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">
                      {t('Penghematan Bersih Setiap Bulan', 'Net Monthly Savings')}
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-amber-400 font-mono mt-0.5">
                      {formatRupiah(monthlySavedIdr, lang)} / {t('bulan', 'month')}
                    </div>
                  </div>
                  {onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('kontak-kami')}
                      className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>{t('Konsultasi', 'Consult Now')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Grid of Client Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((item) => {
            const isSelected = spotlightItem?.id === item.id;
            const savedPerMonth = Math.max(0, item.billBeforeIdr - item.billAfterIdr);

            return (
              <article
                key={item.id}
                onClick={() => setActiveSpotlightId(item.id)}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-slate-900 border-amber-400 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900/65 hover:bg-slate-900 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="space-y-4">
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-bold text-amber-300">
                      <Building2 className="w-3 h-3 text-amber-400" />
                      {tr(item.sector)} · {item.capacityKwp} kWp
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-extrabold">
                      {t('Hemat', 'Save')} {item.savingsPercent}%
                    </span>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-[11px] text-slate-400 ml-1.5">
                      • {tr(item.city)}
                    </span>
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    “{lang === 'en' ? item.quoteEn : item.quoteId}”
                  </p>
                </div>

                {/* Bottom Client Info & Savings Pill */}
                <div className="pt-4 mt-5 border-t border-slate-800/90 space-y-2.5">
                  <div>
                    <div className="text-sm font-extrabold text-white">{item.clientName}</div>
                    <div className="text-xs text-slate-400">
                      {lang === 'en' ? item.clientRoleEn : item.clientRole} ·{' '}
                      <span className="text-slate-300 font-medium">{tr(item.companyOrResidence)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-slate-950/80 px-3 py-2 rounded-lg border border-slate-800">
                    <span className="text-slate-400">
                      {t('Penghematan/Bln:', 'Monthly Savings:')}
                    </span>
                    <strong className="font-mono text-emerald-400">
                      {formatRupiah(savedPerMonth, lang)}
                    </strong>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
