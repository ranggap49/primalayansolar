import { AppCmsState, BrandPartnerItem, FaqItem, GeoBranch } from '../types/solar';
import { getBranchMapPoint } from './indonesiaMapData';
import { normalizeIndonesianPhoneForWa, slugifyText } from './seoGeoAnalyzer';

export const DEFAULT_CENTRAL_WHATSAPP_DISPLAY = '+62 896-8426-8209';
export const DEFAULT_CENTRAL_WHATSAPP_DIGITS = '6289684268209';
export const LEGACY_CENTRAL_WHATSAPP_DISPLAY = '+62 896 1000-3384';
export const LEGACY_CENTRAL_WHATSAPP_DIGITS = '6289610003384';
export const DEFAULT_CONTACT_RECIPIENT_EMAIL = 'primasolarenergy@datascrip.co.id';

export const DEFAULT_BRAND_PARTNERS: BrandPartnerItem[] = [
  {
    id: 'brand-canon',
    name: 'Canon',
    roleId: 'Official After-Sales Partner Sejak 2008',
    roleEn: 'Official After-Sales Partner Since 2008',
    logoUrl: '/assets/aistudio/CANON_AUTHORISED_DISTRIBUTOR_1_1_RGB_f5b4a9ee.png',
    fallbackBrandKey: 'canon'
  },
  {
    id: 'brand-lenovo',
    name: 'Lenovo',
    roleId: 'Authorized Service Network Partner',
    roleEn: 'Authorized Service Network Partner',
    logoUrl: '/assets/aistudio/Logo_Lenovo_207e2c84.jpg',
    fallbackBrandKey: 'lenovo'
  },
  {
    id: 'brand-asus',
    name: 'ASUS',
    roleId: 'Authorized Service Center Partner',
    roleEn: 'Authorized Service Center Partner',
    logoUrl: '/assets/aistudio/Logo_ASUS_6d4c800b.jpg',
    fallbackBrandKey: 'asus'
  },
  {
    id: 'brand-msi',
    name: 'MSI',
    roleId: 'Authorized Service Partner Nasional',
    roleEn: 'National Authorized Service Partner',
    logoUrl: '/assets/aistudio/Logo_MSI_bd3df1cd.jpg',
    fallbackBrandKey: 'msi'
  },
  {
    id: 'brand-longi',
    name: 'LONGi Solar',
    roleId: 'Tier-1 Monocrystalline PV Module',
    roleEn: 'Tier-1 Monocrystalline PV Module',
    logoUrl: '/assets/aistudio/longi_924edb38.png',
    fallbackBrandKey: 'longi'
  },
  {
    id: 'brand-huawei',
    name: 'Huawei FusionSolar',
    roleId: 'Smart PV & Hybrid Inverter Tier-1',
    roleEn: 'Smart PV & Tier-1 Hybrid Inverter',
    logoUrl: '',
    fallbackBrandKey: 'huawei'
  },
  {
    id: 'brand-sungrow',
    name: 'Sungrow',
    roleId: 'Industrial & Hybrid Solar Inverter',
    roleEn: 'Industrial & Hybrid Solar Inverter',
    logoUrl: '/assets/aistudio/sungrow-logo-1024x133_3228f145.webp',
    fallbackBrandKey: 'sungrow'
  },
  {
    id: 'brand-trina',
    name: 'Trina Solar',
    roleId: 'BloombergNEF Tier-1 Solar Module',
    roleEn: 'BloombergNEF Tier-1 Solar Module',
    logoUrl: '/assets/aistudio/Trina_Solar_logo.svg_a4f99a06.webp',
    fallbackBrandKey: 'trina'
  }
];

export interface NewGeoBranchInput {
  city: string;
  province: string;
  address: string;
  whatsapp: string;
  phone?: string;
  peakSunHours?: number;
  lat?: number;
  lng?: number;
  localSeoTitle?: string;
  localSeoDescription?: string;
}

export function buildWhatsAppLink(phone: string): string {
  const digits = normalizeIndonesianPhoneForWa(phone);
  return `https://wa.me/${digits}`;
}

export function createGeoBranchRecord(
  input: NewGeoBranchInput,
  existingBranches: GeoBranch[] = []
): GeoBranch {
  const city = input.city.trim();
  const province = input.province.trim() || 'Indonesia';
  const whatsapp = input.whatsapp.trim() || DEFAULT_CENTRAL_WHATSAPP_DISPLAY;
  const phone = (input.phone || whatsapp).trim();
  const citySlug = slugifyText(city) || `cabang-${Date.now()}`;

  let idCandidate = `geo-${citySlug}`;
  if (existingBranches.some((b) => b.id === idCandidate)) {
    idCandidate = `geo-${citySlug}-${Date.now()}`;
  }

  const lat =
    typeof input.lat === 'number' && Number.isFinite(input.lat) ? input.lat : -6.2;
  const lng =
    typeof input.lng === 'number' && Number.isFinite(input.lng) ? input.lng : 106.85;
  const peakSunHours =
    typeof input.peakSunHours === 'number' && Number.isFinite(input.peakSunHours) && input.peakSunHours > 0
      ? Number(input.peakSunHours.toFixed(1))
      : 4.5;

  const mapPos = getBranchMapPoint(idCandidate, lat, lng);

  return {
    id: idCandidate,
    city,
    province,
    slug: `pasang-panel-surya-${citySlug}`,
    address: input.address.trim() || `Cabang Resmi Prima Solar Energi ${city}, ${province}`,
    phone,
    whatsapp,
    whatsappLink: buildWhatsAppLink(whatsapp),
    peakSunHours,
    completedProjectsCount: 18,
    totalInstalledMw: 1.5,
    localSeoTitle:
      input.localSeoTitle?.trim() ||
      `Jasa Instalasi & Kontraktor PLTS ${city} – Prima Solar Energi`,
    localSeoDescription:
      input.localSeoDescription?.trim() ||
      `Layanan survey PLTS, desain PLTS, dan instalasi panel surya Tier-1 resmi Prima Solar Energi di ${city}, ${province}.`,
    coordinates: { lat, lng },
    mapPos
  };
}

export function updateBranchWhatsApp(
  branches: GeoBranch[],
  branchId: string,
  nextWhatsapp: string
): GeoBranch[] {
  return branches.map((b) =>
    b.id === branchId
      ? {
          ...b,
          whatsapp: nextWhatsapp,
          whatsappLink: buildWhatsAppLink(nextWhatsapp)
        }
      : b
  );
}

export function removeGeoBranchRecord(branches: GeoBranch[], branchId: string): GeoBranch[] {
  return branches.filter((b) => b.id !== branchId);
}

export function applyCentralWhatsAppUpdate(
  prev: AppCmsState,
  nextWhatsapp: string
): AppCmsState {
  const cleaned = nextWhatsapp;
  const nextWaLink = buildWhatsAppLink(cleaned);
  const displayWa = cleaned.trim() || DEFAULT_CENTRAL_WHATSAPP_DISPLAY;

  const nextBranches = prev.geoBranches.map((b) =>
    b.id === 'geo-jkt-hq'
      ? { ...b, whatsapp: cleaned, whatsappLink: nextWaLink }
      : b
  );

  const prevIdWaBtn = prev.siteCopy?.['contact.hq.waButton'];
  const nextSiteCopy = { ...prev.siteCopy };
  if (
    !prevIdWaBtn ||
    prevIdWaBtn.startsWith('Chat WhatsApp Kantor Pusat (')
  ) {
    nextSiteCopy['contact.hq.waButton'] = `Chat WhatsApp Kantor Pusat (${displayWa})`;
  }

  const prevEnWaBtn = prev.siteCopyEn?.['contact.hq.waButton'];
  const nextSiteCopyEn = { ...prev.siteCopyEn };
  if (
    !prevEnWaBtn ||
    prevEnWaBtn.startsWith('Chat Head Office WhatsApp (')
  ) {
    nextSiteCopyEn['contact.hq.waButton'] = `Chat Head Office WhatsApp (${displayWa})`;
  }

  return {
    ...prev,
    siteSettings: {
      ...prev.siteSettings,
      whatsapp: cleaned
    },
    geoBranches: nextBranches,
    siteCopy: nextSiteCopy,
    siteCopyEn: nextSiteCopyEn
  };
}

export function createBrandPartnerRecord(input: {
  name: string;
  roleId?: string;
  roleEn?: string;
  logoUrl?: string;
}): BrandPartnerItem {
  const name = input.name.trim();
  const slug = slugifyText(name) || `brand-${Date.now()}`;
  return {
    id: `brand-${slug}-${Date.now().toString(36)}`,
    name,
    roleId: input.roleId?.trim() || 'Mitra Resmi Teknologi & Layanan',
    roleEn: input.roleEn?.trim() || 'Official Technology & Service Partner',
    logoUrl: input.logoUrl?.trim() || ''
  };
}

export function migrateLegacyCmsState(parsed: Partial<AppCmsState>): Partial<AppCmsState> {
  const next: Partial<AppCmsState> = { ...parsed };

  if (next.siteSettings && next.siteSettings.whatsapp === LEGACY_CENTRAL_WHATSAPP_DISPLAY) {
    next.siteSettings = {
      ...next.siteSettings,
      whatsapp: DEFAULT_CENTRAL_WHATSAPP_DISPLAY
    };
  }

  if (Array.isArray(next.geoBranches)) {
    next.geoBranches = next.geoBranches
      .filter((b) => b.id !== 'geo-fatmawati')
      .map((b) =>
        b.id === 'geo-jkt-hq' && b.whatsapp === LEGACY_CENTRAL_WHATSAPP_DISPLAY
          ? {
              ...b,
              whatsapp: DEFAULT_CENTRAL_WHATSAPP_DISPLAY,
              whatsappLink: buildWhatsAppLink(DEFAULT_CENTRAL_WHATSAPP_DISPLAY)
            }
          : b
      );
  }

  if (next.siteCopy && next.siteCopy['contact.hq.waButton']?.includes(LEGACY_CENTRAL_WHATSAPP_DISPLAY)) {
    next.siteCopy = {
      ...next.siteCopy,
      'contact.hq.waButton': `Chat WhatsApp Kantor Pusat (${DEFAULT_CENTRAL_WHATSAPP_DISPLAY})`
    };
  }

  if (next.siteCopyEn && next.siteCopyEn['contact.hq.waButton']?.includes(LEGACY_CENTRAL_WHATSAPP_DISPLAY)) {
    next.siteCopyEn = {
      ...next.siteCopyEn,
      'contact.hq.waButton': `Chat Head Office WhatsApp (${DEFAULT_CENTRAL_WHATSAPP_DISPLAY})`
    };
  }

  if (Array.isArray(next.brandPartners)) {
    const defaultLogoById = new Map(
      DEFAULT_BRAND_PARTNERS.filter((b) => Boolean(b.logoUrl)).map((b) => [b.id, b.logoUrl || ''])
    );
    next.brandPartners = next.brandPartners.map((b) => {
      const upgradedLogo = defaultLogoById.get(b.id);
      if (upgradedLogo && (!b.logoUrl || !b.logoUrl.trim())) {
        return { ...b, logoUrl: upgradedLogo };
      }
      return b;
    });
  }

  return next;
}


export function mergeMissingSeedFaqs(existingFaqs: FaqItem[] = [], seedFaqs: FaqItem[] = []): FaqItem[] {
  if (!Array.isArray(existingFaqs) || existingFaqs.length === 0) {
    return seedFaqs;
  }
  const existingIds = new Set(existingFaqs.map((f) => f.id));
  const missing = seedFaqs.filter((f) => !existingIds.has(f.id));
  return missing.length > 0 ? [...existingFaqs, ...missing] : existingFaqs;
}

