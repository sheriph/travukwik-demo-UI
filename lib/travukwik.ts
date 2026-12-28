import { HOTEL_PRICING, TOUR_PRICING } from '@/data/services';
import type { CourseResult, StudyLevel } from '@/data/study';

export type HotelTier = 'third-party' | 'direct';

export interface TourPriceBreakdown {
  count: number;
  unitPrice: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  total: number;
  hasDiscount: boolean;
}

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function formatUsd(amount: number): string {
  return `$${Math.round(amount).toLocaleString('en-US')}`;
}

export function calculateHotelPrice(tier: HotelTier): number {
  return tier === 'direct' ? HOTEL_PRICING.direct : HOTEL_PRICING.thirdParty;
}

export function calculateTourTotal(tourCount: number): TourPriceBreakdown {
  const count = Math.max(0, Math.floor(tourCount));
  const unitPrice = TOUR_PRICING.perTour;
  const subtotal = count * unitPrice;
  const hasDiscount = count >= TOUR_PRICING.discountThreshold;
  const discountRate = hasDiscount ? TOUR_PRICING.discountRate : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const total = subtotal - discountAmount;

  return {
    count,
    unitPrice,
    subtotal,
    discountRate,
    discountAmount,
    total,
    hasDiscount,
  };
}

const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Generates a deterministic-format Travukwik reference like TKW-8F3K2P.
 * Accepts an optional seed for unit testing.
 */
export function generateOrderReference(seed?: number): string {
  let code = '';
  let state = seed ?? Math.floor(Date.now() + Math.random() * 1_000_000);
  for (let i = 0; i < 6; i++) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const idx = state % REF_ALPHABET.length;
    code += REF_ALPHABET[idx];
  }
  return `TKW-${code}`;
}

export interface StudyFilterCriteria {
  destination?: string;
  keyword?: string;
  level?: 'All' | StudyLevel;
  maxTuitionUsd?: number | null;
  sort?: 'recommended' | 'tuition' | 'duration';
}

export function filterAndSortProgrammes(
  programmes: CourseResult[],
  criteria: StudyFilterCriteria
): CourseResult[] {
  const query = (criteria.keyword ?? '').trim().toLowerCase();
  const destination = (criteria.destination ?? '').trim();
  const level = criteria.level ?? 'All';
  const maxTuition = criteria.maxTuitionUsd ?? null;

  const filtered = programmes.filter((item) => {
    if (destination && destination !== 'All' && item.countryCode !== destination) {
      return false;
    }
    if (level !== 'All' && item.level !== level) {
      return false;
    }
    if (maxTuition !== null && item.tuitionAnnualUsd > maxTuition) {
      return false;
    }
    if (query) {
      const haystack = [
        item.name,
        item.university,
        item.city,
        item.country,
        item.level,
        ...item.areas,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  const sortMode = criteria.sort ?? 'recommended';

  if (sortMode === 'tuition') {
    sorted.sort((a, b) => a.tuitionAnnualUsd - b.tuitionAnnualUsd);
  } else if (sortMode === 'duration') {
    sorted.sort((a, b) => a.durationMonths - b.durationMonths);
  } else {
    sorted.sort((a, b) => {
      const rankA = a.qsRank ?? 9999;
      const rankB = b.qsRank ?? 9999;
      return rankA - rankB;
    });
  }

  return sorted;
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number
): { items: T[]; totalPages: number; currentPage: number } {
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * safeSize;
  return {
    items: items.slice(start, start + safeSize),
    totalPages,
    currentPage,
  };
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}
