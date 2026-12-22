import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Menu as MenuIcon,
  Type,
  PanelBottom,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  RotateCcw,
  Save,
  MessageSquareQuote,
  Plus,
  Trash2,
  Building2
} from 'lucide-react';
import { AppCmsState } from '../../types/solar';
import {
  PRIMA_LOGO_IMG,
  INITIAL_CMS_STATE
} from '../../data/initialData';
import { SeoGeoFieldAssistant } from './SeoGeoFieldAssistant';
import { ImageUploadField } from './ImageUploadField';
import { AllPagesTextEditor } from './AllPagesTextEditor';
import { TestimonialsManager } from './TestimonialsManager';
import { getCopyEnText } from '../../utils/siteCopyHelper';
import {
  DEFAULT_BRAND_PARTNERS,
  applyCentralWhatsAppUpdate,
  createBrandPartnerRecord
} from '../../utils/contactBranchHelper';

interface WebsiteContentEditorProps {
  cmsState: AppCmsState;
  onUpdateState: (updater: (prev: AppCmsState) => AppCmsState) => void;
  onNotify: (message: string) => void;
}

type ContentSubTab = 'wording-hero' | 'testimoni' | 'logo-brand' | 'menu-nav' | 'footer-kontak';

export const WebsiteContentEditor: React.FC<WebsiteContentEditorProps> = ({
  cmsState,
  onUpdateState,
  onNotify
}) => {
  const [subTab, setSubTab] = useState<ContentSubTab>('wording-hero');
  const [showAddBrandForm, setShowAddBrandForm] = useState<boolean>(false);
  const [newBrandName, setNewBrandName] = useState<string>('');
  const [newBrandRoleId, setNewBrandRoleId] = useState<string>('');
  const [newBrandRoleEn, setNewBrandRoleEn] = useState<string>('');
  const [newBrandLogoUrl, setNewBrandLogoUrl] = useState<string>('');
  const [confirmDeleteBrandId, setConfirmDeleteBrandId] = useState<string | null>(null);

  const activeBrandPartners =
    cmsState.brandPartners && cmsState.brandPartners.length > 0
      ? cmsState.brandPartners
      : DEFAULT_BRAND_PARTNERS;

  const appendKeyword = (currentValue: string, kw: string): string => {
    const trimmed = currentValue.trim();
    if (!trimmed) return kw;
    return trimmed.endsWith('.') || trimmed.endsWith(',')
      ? `${trimmed} ${kw}`
      : `${trimmed} — ${kw}`;
  };

  const moveMenuItem = (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= cmsState.navigationMenu.length) return;
    onUpdateState((prev) => {
      const nextMenu = [...prev.navigationMenu];
      const [moved] = nextMenu.splice(index, 1);
      nextMenu.splice(targetIdx, 0, moved);
      return { ...prev, navigationMenu: nextMenu };
    });
    onNotify('Urutan menu navigasi diperbarui.');
  };

  return (
    <div className="space-y-6" data-testid="website-content-editor">
      {/* Header & Sub-Section Selector */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
              Manajemen Konten Lengkap + Indikator SEO &amp; GEO
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              Edit Wording, Gambar, Logo, Menu Navigasi &amp; Info Footer
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Setiap kolom teks dilengkapi analisis skor SEO &amp; GEO real-time agar setiap perubahan konten tetap optimal di Google dan AI Search.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNotify('Seluruh perubahan konten website berhasil disimpan ke live site!')}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 self-start sm:self-center cursor-pointer shrink-0 shadow-xs"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Semua Perubahan</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800" role="tablist" aria-label="Submenu Editor Konten Website">
          {(
            [
              { id: 'wording-hero', label: 'Semua Teks & Gambar (7 Halaman)', icon: Type },
              {
                id: 'testimoni',
                label: `Testimoni Pelanggan (${cmsState.testimonials.length})`,
                icon: MessageSquareQuote
              },
              { id: 'logo-brand', label: 'Logo Header & Brand Portofolio', icon: ImageIcon },
              { id: 'menu-nav', label: 'Edit Menu Navigasi', icon: MenuIcon },
              { id: 'footer-kontak', label: 'Info Footer & Kontak', icon: PanelBottom }
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = subTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`content-subtab-${item.id}`}
                onClick={() => setSubTab(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SUB-TAB 1: SEMUA TEKS & GAMBAR DI SEMUA 7 HALAMAN */}
      {subTab === 'wording-hero' && (
        <AllPagesTextEditor
          cmsState={cmsState}
          onUpdateState={onUpdateState}
          onNotify={onNotify}
          onOpenBrandLogos={() => setSubTab('logo-brand')}
        />
      )}

      {/* SUB-TAB 1B: TESTIMONI PELANGGAN */}
      {subTab === 'testimoni' && (
        <TestimonialsManager
          cmsState={cmsState}
          onUpdateState={onUpdateState}
          onNotify={onNotify}
        />
      )}

      {/* SUB-TAB 2: LOGO & BRAND HEADER */}
      {subTab === 'logo-brand' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Logo Header Website
            </h3>
            <ImageUploadField
              id="brand-logo-url"
              label="Logo Utama Header (PNG / SVG transparan disarankan)"
              value={cmsState.branding.logoUrl}
              defaultValue={PRIMA_LOGO_IMG}
              previewClassName="h-20 w-auto object-contain p-3 bg-white rounded-lg"
              helperText="Logo ini muncul di pojok kiri atas header dan di bagian footer website dalam bingkai oval."
              onChange={(url) => {
                onUpdateState((prev) => ({
                  ...prev,
                  branding: { ...prev.branding, logoUrl: url }
                }));
                onNotify('Logo Header berhasil diperbarui.');
              }}
            />

            <div>
              <label htmlFor="brand-logo-alt" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Teks Alt Logo (Untuk SEO Gambar &amp; Aksesibilitas)
              </label>
              <input
                id="brand-logo-alt"
                type="text"
                value={cmsState.branding.logoAlt}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    branding: { ...prev.branding, logoAlt: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
              />
              <SeoGeoFieldAssistant
                text={cmsState.branding.logoAlt}
                fieldLabel="Alt Logo"
                minChars={20}
                maxChars={100}
                onInsertKeyword={(kw) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    branding: {
                      ...prev.branding,
                      logoAlt: appendKeyword(prev.branding.logoAlt, kw)
                    }
                  }))
                }
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Identitas Brand &amp; Tombol CTA Header
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="brand-company-name" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Brand Website
                </label>
                <input
                  id="brand-company-name"
                  type="text"
                  value={cmsState.siteSettings.companyName}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      siteSettings: { ...prev.siteSettings, companyName: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="brand-legal-entity" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Badan Hukum (PT)
                </label>
                <input
                  id="brand-legal-entity"
                  type="text"
                  value={cmsState.siteSettings.legalEntity}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      siteSettings: { ...prev.siteSettings, legalEntity: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="brand-cta-id" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Teks Tombol CTA Header (ID)
                </label>
                <input
                  id="brand-cta-id"
                  type="text"
                  value={cmsState.branding.ctaButtonLabelId}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      branding: { ...prev.branding, ctaButtonLabelId: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="brand-cta-en" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Header CTA Button Text (EN)
                </label>
                <input
                  id="brand-cta-en"
                  type="text"
                  value={cmsState.branding.ctaButtonLabelEn}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      branding: { ...prev.branding, ctaButtonLabelEn: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="brand-tagline" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Tagline Utama Perusahaan
              </label>
              <textarea
                id="brand-tagline"
                rows={2}
                value={cmsState.siteSettings.tagline}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: { ...prev.siteSettings, tagline: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
              />
              <SeoGeoFieldAssistant
                text={cmsState.siteSettings.tagline}
                fieldLabel="Tagline"
                minChars={40}
                maxChars={200}
                onInsertKeyword={(kw) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: {
                      ...prev.siteSettings,
                      tagline: appendKeyword(prev.siteSettings.tagline, kw)
                    }
                  }))
                }
              />
            </div>
          </div>

          {/* BRAND PORTFOLIO LOGO MANAGER (BERANDA SECTION 7) */}
          <div
            className="lg:col-span-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5"
            data-testid="brand-portfolio-manager"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Beranda · Bagian Brand Portofolio</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                  Kelola Logo Brand &amp; Mitra Resmi ({activeBrandPartners.length} Brand)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Unggah gambar logo baru (PNG/JPG/SVG), tempel URL logo, ubah nama/deskripsi peran, atau tambah &amp; hapus kartu mitra brand di Halaman Beranda.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onUpdateState((prev) => ({
                      ...prev,
                      brandPartners: DEFAULT_BRAND_PARTNERS
                    }));
                    onNotify('Logo Brand Portofolio dikembalikan ke default.');
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Default</span>
                </button>
                <button
                  type="button"
                  data-testid="add-brand-partner-toggle"
                  onClick={() => setShowAddBrandForm((prev) => !prev)}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{showAddBrandForm ? 'Tutup Form Brand' : 'Tambah Logo Brand'}</span>
                </button>
              </div>
            </div>

            {showAddBrandForm && (
              <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/30 space-y-4">
                <div className="text-xs font-extrabold text-amber-800 dark:text-amber-300 uppercase tracking-wider">
                  Tambah Kartu Brand Mitra Baru
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="new-brand-name" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nama Brand *
                    </label>
                    <input
                      id="new-brand-name"
                      type="text"
                      placeholder="Contoh: Schneider Electric"
                      value={newBrandName}
                      onChange={(e) => setNewBrandName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-brand-role-id" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Peran / Keterangan (ID)
                    </label>
                    <input
                      id="new-brand-role-id"
                      type="text"
                      placeholder="Contoh: Authorized Service Partner"
                      value={newBrandRoleId}
                      onChange={(e) => setNewBrandRoleId(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-brand-role-en" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Role / Subtitle (EN)
                    </label>
                    <input
                      id="new-brand-role-en"
                      type="text"
                      placeholder="e.g. Authorized Service Partner"
                      value={newBrandRoleEn}
                      onChange={(e) => setNewBrandRoleEn(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
                <ImageUploadField
                  id="new-brand-logo-url"
                  label="Unggah Logo Brand Baru (PNG / JPG / SVG)"
                  value={newBrandLogoUrl}
                  onChange={setNewBrandLogoUrl}
                  previewClassName="max-h-14 w-auto object-contain p-2 bg-white rounded-lg"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddBrandForm(false)}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!newBrandName.trim()) {
                        onNotify('Nama brand wajib diisi.');
                        return;
                      }
                      const created = createBrandPartnerRecord({
                        name: newBrandName,
                        roleId: newBrandRoleId,
                        roleEn: newBrandRoleEn || newBrandRoleId,
                        logoUrl: newBrandLogoUrl
                      });
                      onUpdateState((prev) => ({
                        ...prev,
                        brandPartners: [...(prev.brandPartners || DEFAULT_BRAND_PARTNERS), created]
                      }));
                      setNewBrandName('');
                      setNewBrandRoleId('');
                      setNewBrandRoleEn('');
                      setNewBrandLogoUrl('');
                      setShowAddBrandForm(false);
                      onNotify(`Logo brand "${created.name}" ditambahkan ke Portofolio Beranda.`);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                  >
                    Simpan Brand Baru
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeBrandPartners.map((brand, idx) => {
                const defaultMatch = DEFAULT_BRAND_PARTNERS.find((d) => d.id === brand.id);
                const confirmingDelete = confirmDeleteBrandId === brand.id;
                return (
                  <div
                    key={brand.id}
                    data-testid={`brand-card-editor-${brand.id}`}
                    className="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
                        #{String(idx + 1).padStart(2, '0')} · {brand.name}
                      </span>
                      {confirmingDelete ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateState((prev) => ({
                                ...prev,
                                brandPartners: (prev.brandPartners || DEFAULT_BRAND_PARTNERS).filter(
                                  (item) => item.id !== brand.id
                                )
                              }));
                              setConfirmDeleteBrandId(null);
                              onNotify(`Brand "${brand.name}" dihapus dari portofolio.`);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold cursor-pointer"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteBrandId(null)}
                            className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteBrandId(brand.id)}
                          aria-label={`Hapus brand ${brand.name}`}
                          className="px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label htmlFor={`brand-name-${brand.id}`} className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          Nama Brand
                        </label>
                        <input
                          id={`brand-name-${brand.id}`}
                          type="text"
                          value={brand.name}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              brandPartners: (prev.brandPartners || DEFAULT_BRAND_PARTNERS).map((item) =>
                                item.id === brand.id ? { ...item, name: e.target.value } : item
                              )
                            }))
                          }
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label htmlFor={`brand-role-id-${brand.id}`} className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          Keterangan (ID)
                        </label>
                        <input
                          id={`brand-role-id-${brand.id}`}
                          type="text"
                          value={brand.roleId}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              brandPartners: (prev.brandPartners || DEFAULT_BRAND_PARTNERS).map((item) =>
                                item.id === brand.id ? { ...item, roleId: e.target.value } : item
                              )
                            }))
                          }
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label htmlFor={`brand-role-en-${brand.id}`} className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          Role (EN)
                        </label>
                        <input
                          id={`brand-role-en-${brand.id}`}
                          type="text"
                          value={brand.roleEn}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              brandPartners: (prev.brandPartners || DEFAULT_BRAND_PARTNERS).map((item) =>
                                item.id === brand.id ? { ...item, roleEn: e.target.value } : item
                              )
                            }))
                          }
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <ImageUploadField
                      id={`brand-logo-url-${brand.id}`}
                      label={`Gambar Logo ${brand.name}`}
                      value={brand.logoUrl}
                      defaultValue={defaultMatch?.logoUrl}
                      previewClassName="max-h-14 w-auto object-contain p-2 bg-white rounded-lg"
                      helperText={
                        brand.logoUrl
                          ? 'Menampilkan file gambar logo yang diunggah / URL kustom.'
                          : 'Menggunakan logo vektor SVG bawaan. Unggah gambar untuk mengganti logo.'
                      }
                      onChange={(url) => {
                        onUpdateState((prev) => ({
                          ...prev,
                          brandPartners: (prev.brandPartners || DEFAULT_BRAND_PARTNERS).map((item) =>
                            item.id === brand.id ? { ...item, logoUrl: url } : item
                          )
                        }));
                        onNotify(`Logo ${brand.name} diperbarui.`);
                      }}
                    />

                    {brand.logoUrl && brand.fallbackBrandKey && (
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateState((prev) => ({
                            ...prev,
                            brandPartners: (prev.brandPartners || DEFAULT_BRAND_PARTNERS).map((item) =>
                              item.id === brand.id ? { ...item, logoUrl: '' } : item
                            )
                          }));
                          onNotify(`Logo ${brand.name} dikembalikan ke ikon SVG bawaan.`);
                        }}
                        className="text-[11px] font-semibold text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 cursor-pointer"
                      >
                        Atau gunakan ikon vektor bawaan ({brand.fallbackBrandKey})
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: EDIT MENU NAVIGASI */}
      {subTab === 'menu-nav' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Pengaturan Menu Navigasi Header &amp; Footer
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Ubah label menu (Bahasa Indonesia &amp; English), atur urutan tampil, atau sembunyikan sementara halaman tertentu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onUpdateState((prev) => ({
                  ...prev,
                  navigationMenu: INITIAL_CMS_STATE.navigationMenu
                }));
                onNotify('Menu navigasi dikembalikan ke urutan default.');
              }}
              className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Menu Default</span>
            </button>
          </div>

          <div className="space-y-3">
            {cmsState.navigationMenu.map((item, idx) => (
              <div
                key={item.id}
                className={`p-4 rounded-xl border transition-all grid grid-cols-1 md:grid-cols-12 gap-3 items-center ${
                  item.visible
                    ? 'bg-slate-50/70 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                    : 'bg-slate-100/60 dark:bg-slate-950/40 border-dashed border-slate-300 dark:border-slate-700 opacity-70'
                }`}
              >
                <div className="md:col-span-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950 text-xs font-extrabold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                      {item.originalPath}
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono-num">#{item.id}</div>
                  </div>
                </div>

                <div className="md:col-span-4">
                  <label htmlFor={`menu-id-${item.id}`} className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Label Bahasa Indonesia
                  </label>
                  <input
                    id={`menu-id-${item.id}`}
                    type="text"
                    value={item.labelId}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        navigationMenu: prev.navigationMenu.map((m) =>
                          m.id === item.id ? { ...m, labelId: e.target.value } : m
                        )
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-1.5 text-xs font-semibold"
                  />
                </div>

                <div className="md:col-span-3">
                  <label htmlFor={`menu-en-${item.id}`} className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Label English
                  </label>
                  <input
                    id={`menu-en-${item.id}`}
                    type="text"
                    value={item.labelEn}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        navigationMenu: prev.navigationMenu.map((m) =>
                          m.id === item.id ? { ...m, labelEn: e.target.value } : m
                        )
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-1.5 text-xs"
                  />
                </div>

                <div className="md:col-span-3 flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveMenuItem(idx, -1)}
                    aria-label={`Pindahkan menu ${item.labelId} ke atas`}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === cmsState.navigationMenu.length - 1}
                    onClick={() => moveMenuItem(idx, 1)}
                    aria-label={`Pindahkan menu ${item.labelId} ke bawah`}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateState((prev) => ({
                        ...prev,
                        navigationMenu: prev.navigationMenu.map((m) =>
                          m.id === item.id ? { ...m, visible: !m.visible } : m
                        )
                      }));
                      onNotify(`Menu "${item.labelId}" ${item.visible ? 'disembunyikan' : 'ditampilkan'}.`);
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                      item.visible
                        ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {item.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{item.visible ? 'Tampil' : 'Sembunyi'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: INFO FOOTER & KONTAK PUSAT */}
      {subTab === 'footer-kontak' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Konten Teks Footer Website (Dengan SEO &amp; GEO Assistant)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="footer-brand-main" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Teks Brand Footer (Putih)
                </label>
                <input
                  id="footer-brand-main"
                  type="text"
                  value={cmsState.footerConfig.brandHeadingMain}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      footerConfig: { ...prev.footerConfig, brandHeadingMain: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label htmlFor="footer-brand-accent" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Teks Brand Footer (Aksen Emas)
                </label>
                <input
                  id="footer-brand-accent"
                  type="text"
                  value={cmsState.footerConfig.brandHeadingAccent}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      footerConfig: { ...prev.footerConfig, brandHeadingAccent: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label htmlFor="footer-operated-by" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Sub-Baris Legalitas Footer
              </label>
              <input
                id="footer-operated-by"
                type="text"
                value={cmsState.footerConfig.operatedByText}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    footerConfig: { ...prev.footerConfig, operatedByText: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label htmlFor="footer-desc" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Deskripsi Utama Footer
              </label>
              <textarea
                id="footer-desc"
                rows={3}
                value={cmsState.footerConfig.descriptionText}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    footerConfig: { ...prev.footerConfig, descriptionText: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm"
              />
              <SeoGeoFieldAssistant
                text={cmsState.footerConfig.descriptionText}
                fieldLabel="Deskripsi Footer"
                minChars={80}
                maxChars={320}
                defaultExpanded
                onInsertKeyword={(kw) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    footerConfig: {
                      ...prev.footerConfig,
                      descriptionText: appendKeyword(prev.footerConfig.descriptionText, kw)
                    }
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="footer-copyright" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Baris Copyright Bawah Kiri
                </label>
                <input
                  id="footer-copyright"
                  type="text"
                  value={cmsState.footerConfig.copyrightText}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      footerConfig: { ...prev.footerConfig, copyrightText: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-xs"
                />
              </div>
              <div>
                <label htmlFor="footer-cert" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Baris Sertifikasi Bawah Kanan (ID)
                </label>
                <input
                  id="footer-cert"
                  type="text"
                  value={cmsState.footerConfig.bottomCertificationText}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      footerConfig: {
                        ...prev.footerConfig,
                        bottomCertificationText: e.target.value
                      }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-xs"
                />
              </div>
            </div>

            {/* English Footer Texts */}
            <div className="pt-5 mt-5 border-t border-sky-200 dark:border-sky-800/60 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 text-[11px] font-extrabold uppercase">
                <span>English Version (EN) — Footer Texts</span>
              </div>

              <div>
                <label htmlFor="footer-operated-by-en" className="block text-xs font-bold text-sky-900 dark:text-sky-200 mb-1">
                  Footer Legal Entity Sub-Line (EN)
                </label>
                <input
                  id="footer-operated-by-en"
                  type="text"
                  value={getCopyEnText(cmsState.siteCopyEn, 'footer.operatedBy')}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      siteCopyEn: { ...(prev.siteCopyEn || {}), 'footer.operatedBy': e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="footer-desc-en" className="block text-xs font-bold text-sky-900 dark:text-sky-200 mb-1">
                  Footer Main Description (EN)
                </label>
                <textarea
                  id="footer-desc-en"
                  rows={3}
                  value={getCopyEnText(cmsState.siteCopyEn, 'footer.description')}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      siteCopyEn: {
                        ...(prev.siteCopyEn || {}),
                        'footer.description': e.target.value
                      }
                    }))
                  }
                  className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="footer-copyright-en" className="block text-xs font-bold text-sky-900 dark:text-sky-200 mb-1">
                    Footer Bottom-Left Copyright (EN)
                  </label>
                  <input
                    id="footer-copyright-en"
                    type="text"
                    value={getCopyEnText(cmsState.siteCopyEn, 'footer.copyright')}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        siteCopyEn: {
                          ...(prev.siteCopyEn || {}),
                          'footer.copyright': e.target.value
                        }
                      }))
                    }
                    className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="footer-cert-en" className="block text-xs font-bold text-sky-900 dark:text-sky-200 mb-1">
                    Footer Bottom-Right Certification Line (EN)
                  </label>
                  <input
                    id="footer-cert-en"
                    type="text"
                    value={getCopyEnText(cmsState.siteCopyEn, 'footer.certification')}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        siteCopyEn: {
                          ...(prev.siteCopyEn || {}),
                          'footer.certification': e.target.value
                        }
                      }))
                    }
                    className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Informasi Kontak Kantor Pusat
            </h3>

            <div>
              <label htmlFor="footer-address" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Alamat Kantor Pusat
              </label>
              <textarea
                id="footer-address"
                rows={2}
                value={cmsState.siteSettings.address}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: { ...prev.siteSettings, address: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="footer-phone" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Telepon Kantor
                </label>
                <input
                  id="footer-phone"
                  type="text"
                  value={cmsState.siteSettings.phone}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      siteSettings: { ...prev.siteSettings, phone: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="footer-wa" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  WhatsApp Resmi Pusat
                </label>
                <input
                  id="footer-wa"
                  type="text"
                  value={cmsState.siteSettings.whatsapp}
                  onChange={(e) =>
                    onUpdateState((prev) => applyCentralWhatsAppUpdate(prev, e.target.value))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-mono-num"
                />
              </div>
            </div>

            <div>
              <label htmlFor="footer-email" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Email Resmi Perusahaan
              </label>
              <input
                id="footer-email"
                type="email"
                value={cmsState.siteSettings.email}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: { ...prev.siteSettings, email: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label htmlFor="footer-hours" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Jam Operasional Layanan
              </label>
              <input
                id="footer-hours"
                type="text"
                value={cmsState.siteSettings.operatingHours}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: { ...prev.siteSettings, operatingHours: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
              />
            </div>

            {/* Live Footer Preview Card */}
            <div className="p-4 rounded-xl bg-[#0B1528] text-slate-300 border border-slate-800 space-y-1.5">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Pratinjau Live Footer
              </div>
              <div className="pt-1 pb-1">
                <div className="inline-flex items-center justify-center bg-white px-4 py-1.5 rounded-full shadow-xs">
                  <img
                    src={cmsState.branding?.logoUrl || PRIMA_LOGO_IMG}
                    alt={cmsState.branding?.logoAlt || 'Prima Solar Energi'}
                    className="h-7 w-auto object-contain"
                  />
                </div>
              </div>
              <div className="text-sm font-extrabold text-white">
                {cmsState.footerConfig.brandHeadingMain}{' '}
                <span className="text-amber-400">{cmsState.footerConfig.brandHeadingAccent}</span>
              </div>
              <div className="text-[11px] font-semibold text-amber-400">
                {cmsState.footerConfig.operatedByText}
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2">
                {cmsState.footerConfig.descriptionText}
              </p>
              <div className="text-[11px] text-white font-mono-num pt-1">
                {cmsState.siteSettings.phone} · WA: {cmsState.siteSettings.whatsapp}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
