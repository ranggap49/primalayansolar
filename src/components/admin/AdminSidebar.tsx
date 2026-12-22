import React from 'react';
import {
  LayoutTemplate,
  Inbox,
  FileText,
  Briefcase,
  Sparkles,
  Calculator,
  HelpCircle,
  Globe,
  Code2,
  X,
  Sun,
  MessageSquareQuote,
  KeyRound
} from 'lucide-react';

export type AdminSectionId =
  | 'konten-website'
  | 'testimoni'
  | 'leads-crm'
  | 'artikel-blog'
  | 'layanan-portofolio'
  | 'animasi-hero'
  | 'kalkulator-roi'
  | 'faq-schema'
  | 'seo-geo'
  | 'php-mysql'
  | 'keamanan-admin';

interface AdminSidebarProps {
  activeSection: AdminSectionId;
  onSelectSection: (section: AdminSectionId) => void;
  newLeadsCount: number;
  totalLeadsCount: number;
  articlesCount: number;
  testimonialsCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface SidebarGroup {
  groupLabel: string;
  items: {
    id: AdminSectionId;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
    badgeAccent?: 'amber' | 'emerald' | 'slate';
  }[];
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeSection,
  onSelectSection,
  newLeadsCount,
  totalLeadsCount,
  articlesCount,
  testimonialsCount,
  mobileOpen,
  onCloseMobile
}) => {
  const groups: SidebarGroup[] = [
    {
      groupLabel: 'KONTEN & TAMPILAN',
      items: [
        {
          id: 'konten-website',
          label: 'Konten Website',
          subtitle: 'Wording, Gambar, Logo, Menu & Footer',
          icon: LayoutTemplate
        },
        {
          id: 'testimoni',
          label: 'Testimoni Pelanggan',
          subtitle: 'Edit, Tambah & Kelola Ulasan Klien',
          icon: MessageSquareQuote,
          badge: testimonialsCount,
          badgeAccent: 'slate'
        },
        {
          id: 'artikel-blog',
          label: 'Artikel & Blog',
          subtitle: 'WYSIWYG, Gambar, Kategori, Tag & SEO',
          icon: FileText,
          badge: articlesCount,
          badgeAccent: 'slate'
        },
        {
          id: 'layanan-portofolio',
          label: 'Layanan & Portofolio',
          subtitle: 'Daftar Proyek & Studi Kasus',
          icon: Briefcase
        }
      ]
    },
    {
      groupLabel: 'PROSPEK & CRM',
      items: [
        {
          id: 'leads-crm',
          label: 'Form Masuk & Follow Up',
          subtitle: `${totalLeadsCount} total form · CRM & Status`,
          icon: Inbox,
          badge: newLeadsCount > 0 ? `${newLeadsCount} Baru` : totalLeadsCount,
          badgeAccent: newLeadsCount > 0 ? 'amber' : 'emerald'
        }
      ]
    },
    {
      groupLabel: 'PENGATURAN & SEO',
      items: [
        {
          id: 'animasi-hero',
          label: 'Animasi & Simulasi',
          subtitle: 'Matahari, Sinar & Aliran Energi',
          icon: Sparkles
        },
        {
          id: 'kalkulator-roi',
          label: 'Rumus Kalkulator ROI',
          subtitle: 'Tarif PLN & Harga per kWp',
          icon: Calculator
        },
        {
          id: 'faq-schema',
          label: 'FAQ Schema (Q&A AI)',
          subtitle: 'Tanya Jawab JSON-LD',
          icon: HelpCircle
        },
        {
          id: 'seo-geo',
          label: 'SEO, GEO Kota & PDF',
          subtitle: 'Audit 96 Keyword & 14 Cabang',
          icon: Globe
        },
        {
          id: 'php-mysql',
          label: 'Export PHP & MySQL',
          subtitle: 'Source Code & Database SQL',
          icon: Code2
        },
        {
          id: 'keamanan-admin',
          label: 'Keamanan & Password',
          subtitle: 'Ubah Username & Password Admin',
          icon: KeyRound
        }
      ]
    }
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B1528] text-slate-200 border-r border-slate-800">
      {/* Sidebar Brand Header */}
      <div className="px-5 py-5 border-b border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-sm">
            <Sun className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-white tracking-tight truncate">
              PRIMA <span className="text-amber-400">ADMIN CMS</span>
            </div>
            <div className="text-[11px] text-slate-400 truncate">
              PT. Primalayan Citra Mandiri
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Tutup Menu Sidebar Admin"
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Left Menu List */}
      <nav
        aria-label="Menu Utama Admin CMS"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
        data-testid="admin-left-sidebar-nav"
      >
        {groups.map((group) => (
          <div key={group.groupLabel} className="space-y-1.5">
            <div className="px-3 text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
              {group.groupLabel}
            </div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      onSelectSection(item.id);
                      onCloseMobile();
                    }}
                    className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer group ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isActive
                          ? 'text-slate-950'
                          : 'text-amber-400 group-hover:text-amber-300'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold truncate">{item.label}</span>
                        {item.badge !== undefined && (
                          <span
                            className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                              isActive
                                ? 'bg-slate-950 text-amber-400'
                                : item.badgeAccent === 'amber'
                                ? 'bg-amber-500 text-slate-950'
                                : item.badgeAccent === 'emerald'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-[11px] truncate mt-0.5 ${
                          isActive ? 'text-slate-900/80 font-medium' : 'text-slate-400'
                        }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Compact Status Box */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60">
        <div className="text-[11px] text-slate-400 leading-relaxed">
          Semua perubahan tersimpan otomatis &amp; langsung tampil pada website live serta skrip MySQL.
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Persistent Desktop Left Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Responsive Mobile Left Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
