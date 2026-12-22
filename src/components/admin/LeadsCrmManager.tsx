import React, { useMemo, useState } from 'react';
import {
  Search,
  Download,
  PhoneCall,
  Mail,
  MessageCircle,
  Calendar,
  Clock,
  CheckCircle2,
  PlusCircle,
  Building2,
  MapPin,
  Trash2,
  Send
} from 'lucide-react';
import {
  AppCmsState,
  CustomerLead,
  LeadFollowUpChannel,
  LeadFollowUpLog,
  LeadStatus
} from '../../types/solar';
import { formatRupiah } from '../../utils/solarCalculations';
import { buildWhatsAppFollowUpUrl, exportLeadsToCsv } from '../../utils/seoGeoAnalyzer';

interface LeadsCrmManagerProps {
  cmsState: AppCmsState;
  onUpdateState: (updater: (prev: AppCmsState) => AppCmsState) => void;
  onNotify: (message: string) => void;
}

const LEAD_STATUS_OPTIONS: LeadStatus[] = [
  'Baru',
  'Dihubungi',
  'Survei Dijadwalkan',
  'Proposal Dikirim',
  'Selesai',
  'Ditunda'
];

const FOLLOW_UP_CHANNELS: LeadFollowUpChannel[] = [
  'WhatsApp',
  'Telepon',
  'Email',
  'Meeting / Survei',
  'Catatan Internal'
];

function statusBadgeStyle(status: LeadStatus): string {
  switch (status) {
    case 'Baru':
      return 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/40';
    case 'Dihubungi':
      return 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-500/40';
    case 'Survei Dijadwalkan':
      return 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-500/40';
    case 'Proposal Dikirim':
      return 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/40';
    case 'Selesai':
      return 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40';
    case 'Ditunda':
    default:
      return 'bg-slate-200 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
  }
}

export const LeadsCrmManager: React.FC<LeadsCrmManagerProps> = ({
  cmsState,
  onUpdateState,
  onNotify
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedLeadId, setSelectedLeadId] = useState<string>(cmsState.leads[0]?.id || '');

  // Follow-up composer state
  const [fuChannel, setFuChannel] = useState<LeadFollowUpChannel>('WhatsApp');
  const [fuNote, setFuNote] = useState<string>('');
  const [fuNextDate, setFuNextDate] = useState<string>('');
  const [fuNextStatus, setFuNextStatus] = useState<LeadStatus | ''>('');

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cmsState.leads.filter((lead) => {
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      const matchesQuery =
        !q ||
        lead.fullName.toLowerCase().includes(q) ||
        lead.companyOrHome.toLowerCase().includes(q) ||
        lead.city.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        (lead.source || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [cmsState.leads, searchQuery, statusFilter]);

  const activeLead: CustomerLead | undefined =
    filteredLeads.find((l) => l.id === selectedLeadId) || filteredLeads[0] || cmsState.leads[0];

  const stats = useMemo(() => {
    const total = cmsState.leads.length;
    const baru = cmsState.leads.filter((l) => l.status === 'Baru').length;
    const inProgress = cmsState.leads.filter((l) =>
      ['Dihubungi', 'Survei Dijadwalkan', 'Proposal Dikirim'].includes(l.status)
    ).length;
    const closed = cmsState.leads.filter((l) => l.status === 'Selesai').length;
    return { total, baru, inProgress, closed };
  }, [cmsState.leads]);

  const handleStatusChange = (leadId: string, nextStatus: LeadStatus, leadName: string) => {
    onUpdateState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === leadId ? { ...l, status: nextStatus } : l))
    }));
    onNotify(`Status prospek "${leadName}" diperbarui menjadi ${nextStatus}.`);
  };

  const handleAddFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLead || !fuNote.trim()) return;

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const newLog: LeadFollowUpLog = {
      id: `fu-${Date.now()}`,
      createdAt: timestamp,
      channel: fuChannel,
      note: fuNote.trim(),
      nextFollowUpDate: fuNextDate || undefined,
      actor: 'Admin CRM Prima Solar Energi'
    };

    const updatedStatus: LeadStatus =
      fuNextStatus || (activeLead.status === 'Baru' ? 'Dihubungi' : activeLead.status);

    onUpdateState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) =>
        l.id === activeLead.id
          ? {
              ...l,
              status: updatedStatus,
              lastFollowUpAt: timestamp,
              nextFollowUpDate: fuNextDate || l.nextFollowUpDate,
              followUpLogs: [newLog, ...(l.followUpLogs || [])]
            }
          : l
      )
    }));

    setFuNote('');
    setFuNextDate('');
    setFuNextStatus('');
    onNotify(`Aktivitas follow-up (${fuChannel}) untuk ${activeLead.fullName} berhasil dicatat.`);
  };

  const handleExportCsv = () => {
    const csv = exportLeadsToCsv(filteredLeads);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Leads-Prima-Solar-Energi-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify(`Berhasil mengekspor ${filteredLeads.length} data form masuk ke file CSV.`);
  };

  return (
    <div className="space-y-6" data-testid="leads-crm-manager">
      {/* Header & KPI Metrics */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              CRM Prospek &amp; Form Website Masuk
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              Kotak Masuk Formulir, Status Prospek &amp; Riwayat Follow Up
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Kelola seluruh pengisian formulir dari Kalkulator ROI dan halaman Kontak Kami, pantau status pipeline, dan lakukan follow-up 1-klik via WhatsApp, Telepon, atau Email.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 self-start sm:self-center cursor-pointer shrink-0 shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV ({filteredLeads.length})</span>
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Form Masuk</div>
            <div className="text-2xl font-extrabold font-mono-num text-slate-900 dark:text-white mt-1">
              {stats.total}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60">
            <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">Prospek Baru</div>
            <div className="text-2xl font-extrabold font-mono-num text-amber-700 dark:text-amber-400 mt-1">
              {stats.baru}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/60">
            <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">Sedang Follow Up</div>
            <div className="text-2xl font-extrabold font-mono-num text-sky-700 dark:text-sky-400 mt-1">
              {stats.inProgress}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60">
            <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Selesai / Closing</div>
            <div className="text-2xl font-extrabold font-mono-num text-emerald-700 dark:text-emerald-400 mt-1">
              {stats.closed}
            </div>
          </div>
        </div>

        {/* Search & Status Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="leads-search-input" className="sr-only">
              Cari nama, perusahaan, kota, atau nomor HP prospek
            </label>
            <input
              id="leads-search-input"
              type="text"
              placeholder="Cari nama, perusahaan, kota, nomor WhatsApp, atau sumber form..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pl-10 pr-4 py-2.5 text-sm"
            />
          </div>
          <div className="sm:w-56">
            <label htmlFor="leads-status-filter" className="sr-only">
              Filter status prospek
            </label>
            <select
              id="leads-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm font-semibold"
            >
              <option value="all">Semua Status ({cmsState.leads.length})</option>
              {LEAD_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Split View: Left Inbox List + Right Detail & Follow-Up Workbench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left 5 cols: Leads List */}
        <div className="xl:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 max-h-[760px] overflow-y-auto">
          <div className="px-1 text-xs font-bold text-slate-500 dark:text-slate-400">
            DAFTAR FORM MASUK ({filteredLeads.length})
          </div>

          {filteredLeads.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
              Tidak ada data formulir yang cocok dengan filter pencarian.
            </div>
          ) : (
            filteredLeads.map((lead) => {
              const isSelected = activeLead?.id === lead.id;
              return (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => setSelectedLeadId(lead.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-[#0B1528] text-white border-amber-500 shadow-md'
                      : 'bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-amber-500/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">{lead.fullName}</div>
                      <div
                        className={`text-xs truncate ${
                          isSelected ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {lead.companyOrHome}
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold border shrink-0 ${statusBadgeStyle(
                        lead.status
                      )}`}
                    >
                      {lead.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-num">
                    <span className={isSelected ? 'text-amber-400 font-bold' : 'text-amber-700 dark:text-amber-400 font-bold'}>
                      {lead.recommendedKwp} kWp · {lead.systemType.toUpperCase()}
                    </span>
                    <span className={isSelected ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}>
                      {lead.city}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-200/20 text-[10px]">
                    <span className={isSelected ? 'text-slate-400' : 'text-slate-500'}>
                      {lead.source || 'Form Website'} · {lead.createdAt}
                    </span>
                    <span className={isSelected ? 'text-emerald-300 font-semibold' : 'text-emerald-700 dark:text-emerald-400 font-semibold'}>
                      {lead.followUpLogs?.length || 0} Follow-Up
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right 7 cols: Selected Lead Detail + Quick Follow-Up Actions + Timeline */}
        <div className="xl:col-span-7 space-y-6">
          {activeLead ? (
            <>
              {/* Lead Profile & Direct Action Card */}
              <div
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5"
                data-testid="active-lead-detail"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-bold">
                        {activeLead.source || 'Form Website'}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                        Masuk: {activeLead.createdAt}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      {activeLead.fullName}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Building2 className="w-3.5 h-3.5 text-amber-500" />
                        {activeLead.companyOrHome}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-sky-500" />
                        {activeLead.city}
                      </span>
                    </div>
                  </div>

                  {/* Status Control */}
                  <div className="flex items-center gap-2 shrink-0">
                    <div>
                      <label htmlFor="active-lead-status" className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Ubah Status Prospek
                      </label>
                      <select
                        id="active-lead-status"
                        value={activeLead.status}
                        onChange={(e) =>
                          handleStatusChange(
                            activeLead.id,
                            e.target.value as LeadStatus,
                            activeLead.fullName
                          )
                        }
                        className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-xs font-bold"
                      >
                        {LEAD_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="button"
                      aria-label={`Hapus prospek ${activeLead.fullName}`}
                      onClick={() => {
                        onUpdateState((prev) => ({
                          ...prev,
                          leads: prev.leads.filter((l) => l.id !== activeLead.id)
                        }));
                        onNotify(`Prospek "${activeLead.fullName}" dihapus dari daftar.`);
                      }}
                      className="mt-4 p-2 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Technical Sizing Summary Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500 uppercase">Tagihan PLN/Bln</div>
                    <div className="text-xs sm:text-sm font-extrabold font-mono-num text-slate-900 dark:text-white mt-0.5">
                      {formatRupiah(activeLead.monthlyBillIdr)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500 uppercase">Rekomendasi</div>
                    <div className="text-xs sm:text-sm font-extrabold font-mono-num text-amber-600 dark:text-amber-400 mt-0.5">
                      {activeLead.recommendedKwp} kWp ({activeLead.systemType.toUpperCase()})
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500 uppercase">Estimasi Nilai</div>
                    <div className="text-xs sm:text-sm font-extrabold font-mono-num text-emerald-700 dark:text-emerald-400 mt-0.5">
                      {formatRupiah(activeLead.estimatedInvestmentIdr)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500 uppercase">Next Follow Up</div>
                    <div className="text-xs sm:text-sm font-extrabold font-mono-num text-sky-700 dark:text-sky-400 mt-0.5">
                      {activeLead.nextFollowUpDate || 'Belum dijadwalkan'}
                    </div>
                  </div>
                </div>

                {/* Client Notes & Contact Info */}
                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/30 space-y-1.5 text-xs">
                  <div className="font-bold text-slate-900 dark:text-amber-200">
                    Catatan &amp; Kebutuhan Klien:
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {activeLead.notes}
                  </p>
                  <div className="pt-1 text-slate-600 dark:text-slate-400 font-mono-num">
                    HP/WA: {activeLead.phone} · Email: {activeLead.email}
                  </div>
                </div>

                {/* 1-Click Follow-Up Channel Buttons */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppFollowUpUrl(activeLead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="lead-wa-followup-btn"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Follow Up via WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${activeLead.phone.replace(/[^+\d]/g, '')}`}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Telepon Langsung</span>
                  </a>
                  <a
                    href={`mailto:${activeLead.email}?subject=${encodeURIComponent(
                      `Follow Up Konsultasi PLTS ${activeLead.recommendedKwp} kWp — Prima Solar Energi`
                    )}&body=${encodeURIComponent(
                      `Halo ${activeLead.fullName},\n\nTerima kasih telah menghubungi Prima Solar Energi (PT. Primalayan Citra Mandiri). Berikut tindak lanjut estimasi sistem PLTS ${activeLead.systemType.toUpperCase()} (${activeLead.recommendedKwp} kWp) untuk ${activeLead.companyOrHome} di ${activeLead.city}.\n\nSalam,\nTim Engineering Prima Solar Energi`
                    )}`}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Kirim Email Penawaran</span>
                  </a>
                </div>
              </div>

              {/* Log New Follow-Up Activity Form */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                <div className="flex items-center gap-2">
                  <PlusCircle className="w-4 h-4 text-amber-500" />
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Catat Aktivitas &amp; Jadwal Follow Up
                  </h4>
                </div>

                <form onSubmit={handleAddFollowUp} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="fu-channel" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Kanal Follow Up
                      </label>
                      <select
                        id="fu-channel"
                        value={fuChannel}
                        onChange={(e) => setFuChannel(e.target.value as LeadFollowUpChannel)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-xs font-semibold"
                      >
                        {FOLLOW_UP_CHANNELS.map((ch) => (
                          <option key={ch} value={ch}>
                            {ch}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="fu-next-date" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Jadwal Follow Up Berikutnya
                      </label>
                      <input
                        id="fu-next-date"
                        type="date"
                        value={fuNextDate}
                        onChange={(e) => setFuNextDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-xs font-mono-num"
                      />
                    </div>

                    <div>
                      <label htmlFor="fu-next-status" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Update Status (Opsional)
                      </label>
                      <select
                        id="fu-next-status"
                        value={fuNextStatus}
                        onChange={(e) => setFuNextStatus(e.target.value as LeadStatus | '')}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-xs font-semibold"
                      >
                        <option value="">Otomatis / Tetap</option>
                        {LEAD_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            Ubah ke: {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="fu-note" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Hasil Diskusi / Catatan Follow Up *
                    </label>
                    <textarea
                      id="fu-note"
                      rows={3}
                      required
                      placeholder="Contoh: Sudah menghubungi PIC via WhatsApp, klien meminta revisi proposal paket 100 kWp & jadwal survei hari Kamis..."
                      value={fuNote}
                      onChange={(e) => setFuNote(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Simpan Catatan Follow Up</span>
                  </button>
                </form>

                {/* Follow-Up Timeline History */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="text-xs font-extrabold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                    <span>Riwayat Aktivitas Follow Up ({activeLead.followUpLogs?.length || 0})</span>
                    {activeLead.lastFollowUpAt && (
                      <span className="text-[11px] font-normal text-slate-500 font-mono-num">
                        Terakhir: {activeLead.lastFollowUpAt}
                      </span>
                    )}
                  </div>

                  {activeLead.followUpLogs && activeLead.followUpLogs.length > 0 ? (
                    <div className="space-y-2.5" data-testid="lead-followup-timeline">
                      {activeLead.followUpLogs.map((log) => (
                        <div
                          key={log.id}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="inline-flex items-center gap-1.5 font-extrabold text-amber-700 dark:text-amber-400">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                              {log.channel}
                              {log.actor ? ` · ${log.actor}` : ''}
                            </span>
                            <span className="text-slate-500 font-mono-num inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {log.createdAt}
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                            {log.note}
                          </p>
                          {log.nextFollowUpDate && (
                            <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-400 inline-flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>Target Follow Up Berikutnya: {log.nextFollowUpDate}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 text-center">
                      Belum ada riwayat follow-up untuk prospek ini. Gunakan tombol WhatsApp di atas atau catat aktivitas pertama Anda.
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
              Pilih salah satu formulir masuk di sebelah kiri untuk melihat detail &amp; melakukan follow-up.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
