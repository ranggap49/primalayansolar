import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  PhoneCall,
  Search,
  Send,
  Sun
} from 'lucide-react';
import { HERO_SOLAR_VILLA_IMG } from '../../data/initialData';
import {
  AppCmsState,
  CustomerLead,
  PublicPageRoute,
  SystemType
} from '../../types/solar';
import { AnimatedPageHeader } from '../AnimatedPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedCopyText } from '../../utils/siteCopyHelper';
import {
  buildWhatsAppLink,
  DEFAULT_CONTACT_RECIPIENT_EMAIL
} from '../../utils/contactBranchHelper';
import {
  localizeCompanyAddress,
  localizeGeoBranch,
  localizeOperatingHours
} from '../../data/englishContentTranslations';

interface ContactUsPageProps {
  cmsState: AppCmsState;
  onNavigate: (page: PublicPageRoute) => void;
  onSubmitLead: (
    lead: Omit<CustomerLead, 'id' | 'createdAt' | 'status'> & {
      id?: string;
      createdAt?: string;
    }
  ) => void;
}

export const ContactUsPage: React.FC<ContactUsPageProps> = ({
  cmsState,
  onNavigate,
  onSubmitLead
}) => {
  const { lang, t } = useLanguage();
  const c = (key: string) => getLocalizedCopyText(cmsState.siteCopy, cmsState.siteCopyEn, lang, key);
  const [branchSearch, setBranchSearch] = useState<string>('');
  const [selectedGeoBranchId, setSelectedGeoBranchId] = useState<string>(
    cmsState.geoBranches[0]?.id || ''
  );

  // Contact Form State
  const [fullName, setFullName] = useState<string>('');
  const [companyOrHome, setCompanyOrHome] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [city, setCity] = useState<string>(
    cmsState.geoBranches[0]?.city || 'Jakarta Utara (Kantor Pusat)'
  );
  const [monthlyBillIdr, setMonthlyBillIdr] = useState<number>(3500000);
  const [systemType, setSystemType] = useState<SystemType>('hybrid');
  const [notes, setNotes] = useState<string>('');
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [lastSubmittedRecipient, setLastSubmittedRecipient] = useState<string>(
    DEFAULT_CONTACT_RECIPIENT_EMAIL
  );

  const recipientEmail =
    (cmsState.siteSettings.email || '').trim() || DEFAULT_CONTACT_RECIPIENT_EMAIL;

  const localizedBranches = cmsState.geoBranches.map((b) => localizeGeoBranch(b, lang));

  const filteredBranches = localizedBranches.filter(
    (b) =>
      b.city.toLowerCase().includes(branchSearch.toLowerCase()) ||
      b.province.toLowerCase().includes(branchSearch.toLowerCase()) ||
      b.whatsapp.toLowerCase().includes(branchSearch.toLowerCase())
  );

  const activeGeoBranch =
    localizedBranches.find((b) => b.id === selectedGeoBranchId) ||
    localizedBranches[0];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !fullName.trim() || !phone.trim()) return;

    setSubmitError('');
    setSubmittedSuccess(false);
    setIsSubmitting(true);

    const estimatedKwp = Number(
      ((monthlyBillIdr / cmsState.calculatorConfig.plnTariffPerKwh) * 0.75 / (30 * 4.5 * 0.85)).toFixed(1)
    );
    const recommendedKwp = Math.max(2.2, estimatedKwp);
    const pricePerKwp =
      systemType === 'hybrid'
        ? cmsState.calculatorConfig.pricePerKwpHybrid
        : systemType === 'off-grid'
        ? cmsState.calculatorConfig.pricePerKwpOffGrid
        : cmsState.calculatorConfig.pricePerKwpOnGrid;
    const estimatedInvestmentIdr = Math.round(recommendedKwp * pricePerKwp);
    const cleanCompany = companyOrHome.trim() || t('Hunian / Perusahaan', 'Home / Company');
    const cleanNotes =
      notes.trim() ||
      t('Permintaan konsultasi dari halaman Kontak Kami.', 'Consultation request from Contact Us page.');

    try {
      const response = await fetch('/api/contact-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyOrHome: cleanCompany,
          phone: phone.trim(),
          email: email.trim(),
          city,
          systemType,
          monthlyBillIdr,
          recommendedKwp,
          estimatedInvestmentIdr,
          notes: cleanNotes
        })
      });

      const result = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            error?: string;
            recipient?: string;
            lead?: { id?: string; createdAt?: string };
          }
        | null;

      if (!response.ok || !result?.ok) {
        setSubmitError(
          result?.error ||
            t(
              'Terjadi kendala saat mengirim formulir. Silakan periksa kembali data Anda dan coba lagi.',
              'Could not send the form right now. Please check your details and try again.'
            )
        );
        return;
      }

      onSubmitLead({
        id: result.lead?.id,
        createdAt: result.lead?.createdAt,
        fullName: fullName.trim(),
        companyOrHome: cleanCompany,
        phone: phone.trim(),
        email: email.trim() || 'klien@primasolarenergi.com',
        city,
        monthlyBillIdr,
        recommendedKwp,
        systemType,
        estimatedInvestmentIdr,
        notes: cleanNotes,
        source: 'Form Kontak Kami'
      });

      setLastSubmittedRecipient(result.recipient || recipientEmail);
      setSubmittedSuccess(true);
      setFullName('');
      setCompanyOrHome('');
      setPhone('');
      setEmail('');
      setNotes('');
    } catch {
      setSubmitError(
        t(
          'Koneksi ke server gagal. Silakan coba kirim ulang beberapa saat lagi.',
          'Unable to reach the server. Please try submitting again shortly.'
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* FULL-ANIMATED PAGE HEADER */}
      <AnimatedPageHeader
        badgeText={c('contact.header.badge')}
        title={c('contact.header.title')}
        subtitle={c('contact.header.subtitle')}
        breadcrumbLabel={t('Kontak Kami', 'Contact Us')}
        backgroundImage={cmsState.pageContent?.contactHeroImage || HERO_SOLAR_VILLA_IMG}
        animationConfig={cmsState.animationConfig}
        onNavigate={onNavigate}
        rightMetrics={[
          {
            label: t('Telepon Pusat', 'Head Office Hotline'),
            value: cmsState.siteSettings.phone,
            subtext: t('Mangga Dua Raya Jkt', 'Mangga Dua Raya, North Jakarta')
          },
          {
            label: t('WhatsApp Pusat', 'Head Office WhatsApp'),
            value: cmsState.siteSettings.whatsapp,
            subtext: t('Respon Cepat', 'Fast Response')
          },
          {
            label: t('Cabang Utama', 'Main Branches'),
            value: t(`${cmsState.geoBranches.length} Lokasi`, `${cmsState.geoBranches.length} Locations`),
            subtext: t('WhatsApp Cabang Aktif', 'Active Branch WhatsApp')
          },
          {
            label: t('Service Point', 'Service Points'),
            value: t('263 Titik', '263 Points'),
            subtext: t('Seluruh Indonesia', 'Across Indonesia')
          }
        ]}
      />

      {/* SECTION 1: KANTOR PUSAT & FORMULIR KONSULTASI / SURVEI */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Official Head Office Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {c('contact.hq.kicker')}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('contact.hq.title')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                {c('contact.hq.subtitle')}
              </p>
            </div>

            <div className="rounded-3xl bg-[#0B1528] text-white p-7 border border-slate-800 space-y-5 shadow-lg">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-400">
                    {t('ALAMAT KANTOR PUSAT', 'HEAD OFFICE ADDRESS')}
                  </div>
                  <div className="text-sm font-semibold text-white mt-1 leading-relaxed">
                    {localizeCompanyAddress(cmsState.siteSettings.address, lang)}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-400">
                    {t('TELEPON & WHATSAPP RESMI', 'OFFICIAL PHONE & WHATSAPP')}
                  </div>
                  <div className="text-sm font-mono-num font-bold text-white mt-1">
                    {t('Telp:', 'Phone:')} {cmsState.siteSettings.phone}
                  </div>
                  <div className="text-sm font-mono-num font-bold text-amber-300 mt-0.5">
                    WhatsApp: {cmsState.siteSettings.whatsapp}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-sky-400">
                    {t('EMAIL KORPORAT RESMI', 'OFFICIAL CORPORATE EMAIL')}
                  </div>
                  <div className="text-sm font-mono-num font-semibold text-white mt-1">
                    {cmsState.siteSettings.email}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {localizeOperatingHours(cmsState.siteSettings.operatingHours, lang)}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(cmsState.siteSettings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{c('contact.hq.waButton')}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Direct Lead & Survey Request Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
            <div className="mb-6">
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {c('contact.form.kicker')}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('contact.form.title')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                {c('contact.form.subtitle')}
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-2xl bg-rose-950/90 text-rose-100 border border-rose-700/60 text-xs sm:text-sm font-medium"
              >
                {submitError}
              </div>
            )}

            {submittedSuccess && (
              <div
                data-testid="contact-email-sent-banner"
                className="mb-6 p-4 sm:p-5 rounded-2xl bg-emerald-950 text-white border border-emerald-700/60"
              >
                <div className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div>{c('contact.form.successMessage')}</div>
                    <div className="text-[11px] sm:text-xs text-emerald-200 mt-1 font-normal">
                      {t('Dikirim langsung ke:', 'Sent directly to:')}{' '}
                      <strong className="font-mono-num text-amber-300">
                        {lastSubmittedRecipient}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t('Nama Lengkap Anda *', 'Your Full Name *')}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder={t('Contoh: Bpk. Hendra Wijaya', 'e.g. Mr. Hendra Wijaya')}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t('Nama Perusahaan / Hunian', 'Company / Residence Name')}
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder={t('Contoh: PT. Maju Bersama / Rumah Pribadi', 'e.g. PT. Maju Bersama / Private Home')}
                    value={companyOrHome}
                    onChange={(e) => setCompanyOrHome(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t('Nomor WhatsApp Aktif *', 'Active WhatsApp Number *')}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder={t('Contoh: 0812-3456-7890', 'e.g. +62 812-3456-7890')}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-3.5 py-2.5 text-sm font-mono-num focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t('Alamat Email', 'Email Address')}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder={t('nama@perusahaan.com', 'name@company.com')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="contact-city"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t('Pilih Lokasi Cabang Terdekat', 'Select Nearest Branch')}
                  </label>
                  <select
                    id="contact-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                  >
                    {localizedBranches.map((b, idx) => (
                      <option key={b.id} value={cmsState.geoBranches[idx]?.city || b.city}>
                        {b.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-system"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t('Tipe Sistem PLTS Diminati', 'Preferred Solar System')}
                  </label>
                  <select
                    id="contact-system"
                    value={systemType}
                    onChange={(e) => setSystemType(e.target.value as SystemType)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="hybrid">{t('PLTS Hybrid (+ Baterai)', 'Hybrid Solar PV (+ Battery)')}</option>
                    <option value="on-grid">{t('PLTS On-Grid (Hemat Siang)', 'On-Grid Solar PV (Daytime Savings)')}</option>
                    <option value="off-grid">{t('PLTS Off-Grid Mandiri', 'Standalone Off-Grid Solar PV')}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-bill"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {t('Rata-Rata Tagihan Listrik / Bln (Rp)', 'Avg. Monthly Electricity Bill (IDR)')}
                  </label>
                  <input
                    id="contact-bill"
                    type="number"
                    step="250000"
                    value={monthlyBillIdr}
                    onChange={(e) => setMonthlyBillIdr(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2.5 text-sm font-mono-num focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                >
                  {t(
                    'Pesan / Kebutuhan Khusus (Luas Atap, Daya VA PLN, Jadwal Survei)',
                    'Notes / Special Requirements (Roof Area, PLN Power VA, Preferred Survey Date)'
                  )}
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  placeholder={t(
                    'Tuliskan lokasi bangunan atau jadwal survei yang diinginkan...',
                    'Describe your building location or preferred site survey schedule...'
                  )}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? t('Mengirim Formulir...', 'Sending Form...')
                    : c('contact.form.submitLabel')}
                </span>
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 text-center">
                <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>
                  {t('Formulir diteruskan langsung ke email resmi:', 'Form routed directly to official email:')}{' '}
                  <strong className="font-mono-num text-slate-700 dark:text-slate-200">
                    {recipientEmail}
                  </strong>
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 2: DAFTAR LENGKAP 14 LOKASI CABANG & NOMOR WHATSAPP RESMI (EXACT MATCH TO PRIMASOLARENERGI.COM/CONTACT-US) */}
      <section className="py-16 sm:py-20 px-6 bg-white dark:bg-[#0B1528] border-t border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {c('contact.branches.kicker')}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                {c('contact.branches.title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1">
                {c('contact.branches.subtitle')}
              </p>
            </div>

            {/* Search Filter */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                aria-label={t('Cari kota cabang atau nomor WhatsApp', 'Search branch city or WhatsApp number')}
                placeholder={t(
                  'Cari kota cabang (misal: Surabaya, Bali)...',
                  'Search branch city (e.g. Surabaya, Bali)...'
                )}
                value={branchSearch}
                onChange={(e) => setBranchSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Official Branch Table + Cards */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B1528] dark:bg-slate-950 text-white text-xs uppercase tracking-wider border-b border-slate-800">
                  <th className="py-4 px-5 font-bold">No</th>
                  <th className="py-4 px-5 font-bold">{t('Lokasi Cabang', 'Branch Location')}</th>
                  <th className="py-4 px-5 font-bold">{t('Provinsi / Wilayah', 'Province / Region')}</th>
                  <th className="py-4 px-5 font-bold">{t('No. WhatsApp Resmi', 'Official WhatsApp')}</th>
                  <th className="py-4 px-5 font-bold">{t('Jam Terik Surya (PSH)', 'Peak Sun Hours (PSH)')}</th>
                  <th className="py-4 px-5 font-bold text-right">{t('Aksi Cepat', 'Quick Action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm bg-white dark:bg-slate-900">
                {filteredBranches.map((branch, idx) => {
                  const isSelected = activeGeoBranch?.id === branch.id;
                  return (
                    <tr
                      key={branch.id}
                      onClick={() => setSelectedGeoBranchId(branch.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-amber-50/70 dark:bg-amber-500/15'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/80'
                      }`}
                    >
                      <td className="py-4 px-5 font-mono-num text-xs text-slate-500 dark:text-slate-400">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-4 px-5 font-bold text-slate-900 dark:text-white">
                        {branch.city}
                      </td>
                      <td className="py-4 px-5 text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                        {branch.province}
                      </td>
                      <td className="py-4 px-5 font-mono-num font-bold text-emerald-700 dark:text-emerald-400">
                        {branch.whatsapp}
                      </td>
                      <td className="py-4 px-5 font-mono-num text-xs text-slate-700 dark:text-slate-300">
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400">
                          <Sun className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                          {branch.peakSunHours} {t('Jam/Hari', 'Hrs/Day')}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <a
                          href={branch.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>{t('Chat WA', 'Chat WhatsApp')}</span>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Local GEO SEO Landing Page Preview for Selected City */}
          {activeGeoBranch && (
            <div className="rounded-3xl bg-[#070E1C] text-white border border-slate-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono-num font-bold text-amber-400">
                  <Globe className="w-4 h-4" />
                  <span>
                    LOCAL GEO-SEO LANDING PAGE: primasolarenergi.com/{activeGeoBranch.slug}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {activeGeoBranch.localSeoTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeGeoBranch.localSeoDescription}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-2.5">
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                  <div className="text-slate-400">
                    {t('Koordinat Geografis Schema.org:', 'Schema.org Geographic Coordinates:')}
                  </div>
                  <div className="font-mono-num font-bold text-amber-400">
                    Lat: {activeGeoBranch.coordinates.lat}, Lng:{' '}
                    {activeGeoBranch.coordinates.lng}
                  </div>
                  <div className="text-slate-300">
                    {t('WhatsApp Cabang:', 'Branch WhatsApp:')} <strong>{activeGeoBranch.whatsapp}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
