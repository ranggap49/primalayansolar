import React, { useState } from 'react';
import {
  Calculator,
  TrendingUp,
  Sun,
  Leaf,
  CheckCircle2,
  Building2,
  Send,
  Layers
} from 'lucide-react';
import {
  CalculatorConfig,
  CustomerLead,
  GeoBranch,
  SystemType
} from '../types/solar';
import { calculateSolarRoi, formatRupiah } from '../utils/solarCalculations';

interface SolarCalculatorSectionProps {
  calculatorConfig: CalculatorConfig;
  geoBranches: GeoBranch[];
  onSubmitLead: (lead: Omit<CustomerLead, 'id' | 'createdAt' | 'status'>) => void;
}

export const SolarCalculatorSection: React.FC<SolarCalculatorSectionProps> = ({
  calculatorConfig,
  geoBranches,
  onSubmitLead
}) => {
  const [monthlyBillIdr, setMonthlyBillIdr] = useState<number>(4500000);
  const [plnPowerVa, setPlnPowerVa] = useState<number>(5500);
  const [systemType, setSystemType] = useState<SystemType>('hybrid');
  const [selectedCity, setSelectedCity] = useState<string>(geoBranches[0]?.city || 'Jakarta');

  // Lead Submission Form State
  const [fullName, setFullName] = useState<string>('');
  const [companyOrHome, setCompanyOrHome] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);

  const activeBranch =
    geoBranches.find((b) => b.city === selectedCity) || geoBranches[0];
  const peakSunHours = activeBranch ? activeBranch.peakSunHours : 4.5;

  const roiResult = calculateSolarRoi({
    monthlyBillIdr,
    plnPowerVa,
    systemType,
    peakSunHours,
    config: calculatorConfig
  });

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setFormError('Mohon lengkapi Nama Lengkap dan Nomor Telepon / WhatsApp aktif Anda.');
      return;
    }
    setFormError('');

    onSubmitLead({
      fullName: fullName.trim(),
      companyOrHome: companyOrHome.trim() || 'Hunian Pribadi',
      phone: phone.trim(),
      email: email.trim() || '-',
      city: selectedCity,
      monthlyBillIdr,
      recommendedKwp: roiResult.recommendedKwp,
      systemType,
      estimatedInvestmentIdr: roiResult.estimatedInvestmentIdr,
      notes: notes.trim() || `Daya PLN ${plnPowerVa} VA, Estimasi ${roiResult.panelCount} panel.`
    });

    setSubmittedSuccess(true);
    setFullName('');
    setCompanyOrHome('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  return (
    <div className="space-y-10" data-testid="solar-calculator-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* LEFT COLUMN: Calculator Input Controls */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div className="space-y-6">
            <div>
              <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                Simulasi Perhitungan Presisi · PT. Primalayan Citra Mandiri
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                Parameter Tagihan & Lokasi Bangunan
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Sesuaikan rata-rata tagihan listrik bulanan dan lokasi kota Anda untuk melihat rekomendasi kapasitas PLTS.
              </p>
            </div>

            {/* Input 1: Monthly Electricity Bill */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="calc-bill-input" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Tagihan Listrik Bulanan PLN:
                </label>
                <span className="font-mono-num text-base font-bold text-amber-600 dark:text-amber-400">
                  {formatRupiah(monthlyBillIdr)} / bln
                </span>
              </div>
              <input
                id="calc-bill-input"
                type="range"
                min={1000000}
                max={100000000}
                step={500000}
                value={monthlyBillIdr}
                onChange={(e) => {
                  setMonthlyBillIdr(Number(e.target.value));
                  setSubmittedSuccess(false);
                }}
                className="w-full accent-amber-600 dark:accent-amber-500 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-mono-num">
                <span>Rp 1 Juta (Rumah)</span>
                <span>Rp 25 Juta (Kantor)</span>
                <span>Rp 100 Juta (Pabrik)</span>
              </div>

              {/* Quick Bill Preset Buttons */}
              <div className="grid grid-cols-4 gap-2 mt-3">
                {[2500000, 4500000, 15000000, 50000000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setMonthlyBillIdr(preset)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-mono-num font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      monthlyBillIdr === preset
                        ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500'
                        : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    Rp {preset / 1000000} Jt
                  </button>
                ))}
              </div>
            </div>

            {/* Input 2: City / Solar Irradiance (PSH) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-city-select" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Kota Lokasi Pemasangan
                </label>
                <select
                  id="calc-city-select"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                >
                  {geoBranches.map((branch) => (
                    <option key={branch.id} value={branch.city}>
                      {branch.city} ({branch.peakSunHours} Jam Terik/Hari)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="calc-va-select" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Daya PLN Terpasang
                </label>
                <select
                  id="calc-va-select"
                  value={plnPowerVa}
                  onChange={(e) => setPlnPowerVa(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                >
                  <option value={2200}>2.200 VA (Residensial)</option>
                  <option value={4400}>4.400 VA (Residensial)</option>
                  <option value={5500}>5.500 VA (Rumah Besar)</option>
                  <option value={11000}>11.000 VA (Home Luxury)</option>
                  <option value={33000}>33.000 VA (Komersial)</option>
                  <option value={197000}>197 kVA+ (Industri / Pabrik)</option>
                </select>
              </div>
            </div>

            {/* Input 3: System Type Selection */}
            <div>
              <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Pilih Konfigurasi Sistem PLTS:
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'on-grid', label: 'On-Grid', sub: 'Hemat Siang' },
                    { id: 'hybrid', label: 'Hybrid BESS', sub: 'Siang + Malam' },
                    { id: 'off-grid', label: 'Off-Grid', sub: '100% Mandiri' }
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSystemType(item.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      systemType === item.id
                        ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-500 dark:border-amber-400 text-slate-900 dark:text-white shadow-xs'
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold whitespace-nowrap">{item.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 whitespace-nowrap">{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Tarif Acuan PLN: Rp {calculatorConfig.plnTariffPerKwh.toLocaleString('id-ID')}/kWh</span>
            <span>Modul: {calculatorConfig.panelWattPeak} Wp Tier-1</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Engineering Output & Lead Capture Form */}
        <div className="lg:col-span-7 bg-[#0F172A] text-white rounded-2xl border border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-amber-400">
                  Hasil Rekomendasi Engineering Prima Solar Energi
                </span>
                <h3 className="text-2xl font-bold text-white mt-0.5">
                  Kapasitas Optimal: {roiResult.recommendedKwp} kWp ({roiResult.panelCount} Modul Panel Surya)
                </h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-emerald-400 font-semibold">
                  Potensi Hemat Tagihan hingga {roiResult.billReductionPercent}%
                </span>
              </div>
            </div>

            {/* Primary Financial Outcomes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-xs text-slate-400">Penghematan per Bulan</div>
                <div
                  className="text-xl font-bold font-mono-num text-emerald-400 mt-1"
                  data-testid="calc-monthly-savings"
                >
                  {formatRupiah(roiResult.monthlySavingsIdr)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Produksi ~{roiResult.monthlyProductionKwh.toLocaleString('id-ID')} kWh/bln
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-xs text-slate-400">Penghematan per Tahun</div>
                <div className="text-xl font-bold font-mono-num text-amber-400 mt-1">
                  {formatRupiah(roiResult.annualSavingsIdr)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Balik Modal (ROI): ~{roiResult.paybackPeriodYears} Tahun
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-xs text-slate-400">Akumulasi Hemat 25 Tahun</div>
                <div className="text-xl font-bold font-mono-num text-sky-400 mt-1">
                  {formatRupiah(roiResult.savings25YearsIdr)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Garansi Output Linear 25 Tahun
                </div>
              </div>
            </div>

            {/* Technical & ESG Breakdown Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs mb-6">
              <div>
                <span className="text-slate-400 block">Estimasi Investasi</span>
                <strong className="font-mono-num text-white text-sm mt-0.5 block">
                  {formatRupiah(roiResult.estimatedInvestmentIdr)}
                </strong>
              </div>
              <div>
                <span className="text-slate-400 block">Kebutuhan Luas Atap</span>
                <strong className="font-mono-num text-white text-sm mt-0.5 block">
                  ± {roiResult.requiredRoofAreaSqm} m²
                </strong>
              </div>
              <div>
                <span className="text-slate-400 block">Reduksi Emisi CO₂</span>
                <strong className="font-mono-num text-emerald-400 text-sm mt-0.5 block">
                  {roiResult.co2ReductionTonPerYear} Ton/Thn
                </strong>
              </div>
              <div>
                <span className="text-slate-400 block">Setara Pohon Ditanam</span>
                <strong className="font-mono-num text-emerald-400 text-sm mt-0.5 block">
                  {roiResult.equivalentTreesPlanted} Pohon/Thn
                </strong>
              </div>
            </div>
          </div>

          {/* Lead Capture Form to Save directly to Admin CMS & MySQL */}
          <form onSubmit={handleLeadSubmit} className="pt-4 border-t border-slate-800 space-y-4">
            <div className="text-sm font-semibold text-amber-300">
              Dapatkan Proposal Teknis Resmi & Jadwal Survei Atap Gratis ({selectedCity}):
            </div>

            {formError && (
              <div className="p-3 rounded-lg bg-red-950/80 border border-red-700 text-xs text-red-200">
                {formError}
              </div>
            )}

            {submittedSuccess && (
              <div
                className="p-3.5 rounded-xl bg-emerald-950/90 border border-emerald-600 text-xs text-emerald-200 flex items-center gap-2"
                data-testid="lead-submit-success"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Permintaan proposal PLTS {roiResult.recommendedKwp} kWp Anda berhasil tercatat di sistem kami! Tim Engineer PT. Primalayan Citra Mandiri akan segera menghubungi Anda.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="lead-name" className="sr-only">
                  Nama Lengkap Anda
                </label>
                <input
                  id="lead-name"
                  type="text"
                  placeholder="Nama Lengkap Bapak/Ibu *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="lead-phone" className="sr-only">
                  Nomor WhatsApp / Telepon
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  placeholder="No. WhatsApp / HP *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="lead-company" className="sr-only">
                  Nama Perusahaan atau Perumahan
                </label>
                <input
                  id="lead-company"
                  type="text"
                  placeholder="Nama Perusahaan / Perumahan"
                  value={companyOrHome}
                  onChange={(e) => setCompanyOrHome(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>Kirim Hasil Simulasi & Ajukan Survei Lokasi Gratis</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
