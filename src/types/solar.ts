export type SystemType = 'on-grid' | 'off-grid' | 'hybrid';
export type AnimationIntensity = 'penuh' | 'elegan' | 'hemat';
export type WeatherCondition = 'cerah' | 'berawan' | 'malam';

export type PublicPageRoute =
  | 'beranda'
  | 'tentang-kami'
  | 'pelayanan-kami'
  | 'kegiatan'
  | 'video'
  | 'brosur'
  | 'kontak-kami';

export interface SiteSettings {
  companyName: string;
  legalEntity: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  operatingHours: string;
  aesiMemberCode: string;
  isoCertification: string;
  aboutHistory: string;
  servicePointsCount: number;
  yearsExperience: number;
}

export interface AnimationConfig {
  intensity: AnimationIntensity;
  sunRaysEnabled: boolean;
  particleFlowSpeed: number; // 1 = slow, 2 = normal, 3 = fast
  autoCycleTime: boolean;
  defaultHour: number; // 6 to 20
  defaultWeather: WeatherCondition;
  showRealtimeSavingsTicker: boolean;
}

export interface SolarService {
  id: string;
  slug: SystemType | 'industrial';
  title: string;
  subtitle: string;
  efficiencyBadge: string;
  description: string;
  howItWorks: string[];
  idealFor: string;
  tier1Components: string[];
  warrantyYears: number;
  startingCapacityKwp: number;
}

export interface PortfolioProject {
  id: string;
  title: string;
  clientType: 'Residensial' | 'Komersial' | 'Industri';
  city: string;
  capacityKwp: number;
  systemType: 'On-Grid' | 'Off-Grid' | 'Hybrid';
  monthlySavingsIdr: number;
  co2ReducedTonPerYear: number;
  installedYear: number;
  panelBrand: string;
  inverterBrand: string;
  imageUrl: string;
  summary: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  category: 'Instalasi Atap' | 'Komisioning Inverter' | 'Survei Teknis' | 'Serah Terima & O&M';
  location: string;
  date: string;
  capacityKwp: string;
  imageUrl: string;
  originalAssetCode: string;
  description: string;
  technicalHighlights: string[];
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  youtubeEmbedUrl: string;
  youtubeId: string;
  duration: string;
  category: 'Video Unggulan' | 'Edukasi Energi Bersih' | 'Profil & Instalasi';
  description: string;
  keyTakeaways: string[];
}

export interface BrochureItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  type: 'Brosur Visual' | 'Dokumen PDF' | 'Proposal Investasi';
  fileName: string;
  fileSize: string;
  pagesCount: number;
  previewImageUrl: string;
  highlights: string[];
  packageSpecs: {
    capacity: string;
    panels: string;
    inverter: string;
    estimatedOutput: string;
    targetBuilding: string;
  }[];
}

export interface CalculatorConfig {
  plnTariffPerKwh: number;
  pricePerKwpOnGrid: number;
  pricePerKwpHybrid: number;
  pricePerKwpOffGrid: number;
  panelWattPeak: number;
  panelAreaSqm: number;
  co2KgPerKwh: number;
  treesPerTonCo2: number;
  systemEfficiencyRatio: number;
}

export interface GeoBranch {
  id: string;
  city: string;
  province: string;
  slug: string;
  address: string;
  phone: string;
  whatsapp: string;
  whatsappLink: string;
  peakSunHours: number;
  completedProjectsCount: number;
  totalInstalledMw: number;
  localSeoTitle: string;
  localSeoDescription: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapPos: {
    x: number; // SVG 0-1000 coordinate
    y: number; // SVG 0-420 coordinate
  };
}

export interface ArticlePost {
  id: string;
  title: string;
  slug: string;
  category: string;
  publishedDate: string;
  readTimeMinutes: number;
  excerpt: string;
  content: string;
  author: string;
  featuredImage?: string;
  tags?: string[];
  focusKeyword?: string;
  seoTitle?: string;
  seoDescription?: string;
  isHtmlContent?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Teknis' | 'Biaya & ROI' | 'Regulasi PLN' | 'Garansi';
}

export type LeadFollowUpChannel = 'WhatsApp' | 'Telepon' | 'Email' | 'Meeting / Survei' | 'Catatan Internal';

export interface LeadFollowUpLog {
  id: string;
  createdAt: string;
  channel: LeadFollowUpChannel;
  note: string;
  nextFollowUpDate?: string;
  actor?: string;
}

export type LeadStatus =
  | 'Baru'
  | 'Dihubungi'
  | 'Survei Dijadwalkan'
  | 'Proposal Dikirim'
  | 'Selesai'
  | 'Ditunda';

export interface CustomerLead {
  id: string;
  fullName: string;
  companyOrHome: string;
  phone: string;
  email: string;
  city: string;
  monthlyBillIdr: number;
  recommendedKwp: number;
  systemType: SystemType;
  estimatedInvestmentIdr: number;
  status: LeadStatus;
  notes: string;
  createdAt: string;
  source?: string;
  nextFollowUpDate?: string;
  lastFollowUpAt?: string;
  followUpLogs?: LeadFollowUpLog[];
}

export interface NavMenuItemConfig {
  id: PublicPageRoute;
  labelId: string;
  labelEn: string;
  originalPath: string;
  visible: boolean;
}

export interface BrandingConfig {
  logoUrl: string;
  logoAlt: string;
  ctaButtonLabelId: string;
  ctaButtonLabelEn: string;
}

export interface FooterConfig {
  brandHeadingMain: string;
  brandHeadingAccent: string;
  operatedByText: string;
  descriptionText: string;
  copyrightText: string;
  bottomCertificationText: string;
}

export interface PageContentConfig {
  heroBackgroundImage: string;
  heroBadgeText: string;
  aboutHeroImage: string;
  servicesHeroImage: string;
  activityHeroImage?: string;
  videoHeroImage?: string;
  brochureHeroImage?: string;
  contactHeroImage: string;
  portfolioSectionTitle: string;
  portfolioSectionSubtitle: string;
}

export type AppLanguage = 'id' | 'en';
export type AppTheme = 'light' | 'dark';

export interface CustomerTestimonial {
  id: string;
  clientName: string;
  clientRole: string;
  clientRoleEn: string;
  companyOrResidence: string;
  city: string;
  sector: 'Residensial' | 'Komersial' | 'Industri';
  systemType: 'On-Grid' | 'Hybrid' | 'Off-Grid';
  capacityKwp: number;
  billBeforeIdr: number;
  billAfterIdr: number;
  savingsPercent: number;
  rating: number;
  installedDate: string;
  quoteId: string;
  quoteEn: string;
  verifiedBadge: string;
  verifiedBadgeEn: string;
}

export interface BrandPartnerItem {
  id: string;
  name: string;
  roleId: string;
  roleEn: string;
  logoUrl: string;
  fallbackBrandKey?: 'canon' | 'lenovo' | 'asus' | 'msi' | 'longi' | 'huawei' | 'sungrow' | 'trina';
}

export interface SeoMetaConfig {
  metaTitle: string;
  metaDescription: string;
  focusKeywords: string;
  canonicalDomain: string;
  enableJsonLdOrganization: boolean;
  enableJsonLdFaq: boolean;
  enableGeoAiSummary: boolean;
  geoAiCitationText: string;
}

export interface AppCmsState {
  siteSettings: SiteSettings;
  branding: BrandingConfig;
  brandPartners: BrandPartnerItem[];
  navigationMenu: NavMenuItemConfig[];
  footerConfig: FooterConfig;
  pageContent: PageContentConfig;
  siteCopy: Record<string, string>;
  siteCopyEn: Record<string, string>;
  animationConfig: AnimationConfig;
  services: SolarService[];
  projects: PortfolioProject[];
  activities: ActivityItem[];
  videos: VideoItem[];
  brochures: BrochureItem[];
  testimonials: CustomerTestimonial[];
  calculatorConfig: CalculatorConfig;
  geoBranches: GeoBranch[];
  articles: ArticlePost[];
  faqs: FaqItem[];
  leads: CustomerLead[];
  seoConfig: SeoMetaConfig;
}


