import { CustomerTestimonial } from '../types/solar';

export type TestimonialSectorFilter = 'Semua' | 'Residensial' | 'Komersial' | 'Industri';

export function calculateSavingsPercent(billBeforeIdr: number, billAfterIdr: number): number {
  const before = Number.isFinite(billBeforeIdr) ? Math.max(0, billBeforeIdr) : 0;
  const after = Number.isFinite(billAfterIdr) ? Math.max(0, billAfterIdr) : 0;
  if (before <= 0) return 0;
  const saved = Math.max(0, before - after);
  return Math.min(100, Math.round((saved / before) * 100));
}

export function createNewTestimonial(
  overrides?: Partial<CustomerTestimonial>
): CustomerTestimonial {
  const before = overrides?.billBeforeIdr ?? 12000000;
  const after = overrides?.billAfterIdr ?? 3600000;
  const pct =
    overrides?.savingsPercent !== undefined
      ? overrides.savingsPercent
      : calculateSavingsPercent(before, after);

  return {
    id: overrides?.id || `testi-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    clientName: overrides?.clientName ?? '',
    clientRole: overrides?.clientRole ?? 'Pemilik / Manajemen',
    clientRoleEn: overrides?.clientRoleEn ?? 'Owner / Management',
    companyOrResidence: overrides?.companyOrResidence ?? '',
    city: overrides?.city ?? 'Jakarta',
    sector: overrides?.sector ?? 'Komersial',
    systemType: overrides?.systemType ?? 'On-Grid',
    capacityKwp: overrides?.capacityKwp ?? 25,
    billBeforeIdr: before,
    billAfterIdr: after,
    savingsPercent: pct,
    rating: overrides?.rating ?? 5,
    installedDate: overrides?.installedDate ?? '2026',
    quoteId: overrides?.quoteId ?? '',
    quoteEn: overrides?.quoteEn ?? '',
    verifiedBadge: overrides?.verifiedBadge ?? 'Klien Terverifikasi Prima Solar Energi',
    verifiedBadgeEn: overrides?.verifiedBadgeEn ?? 'Verified Prima Solar Energi Client'
  };
}

export function moveTestimonialItem(
  items: CustomerTestimonial[],
  index: number,
  direction: -1 | 1
): CustomerTestimonial[] {
  const targetIndex = index + direction;
  if (index < 0 || index >= items.length || targetIndex < 0 || targetIndex >= items.length) {
    return items;
  }
  const next = [...items];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

export function filterTestimonialsList(
  items: CustomerTestimonial[],
  sector: TestimonialSectorFilter,
  query: string
): CustomerTestimonial[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (sector !== 'Semua' && item.sector !== sector) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      item.clientName,
      item.clientRole,
      item.companyOrResidence,
      item.city,
      item.sector,
      item.systemType,
      item.quoteId,
      item.quoteEn
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
