// FAKE DATA — design phase only. Replace with Payload / catalogue queries.

export type OrderableServiceSlug =
  | 'flight'
  | 'hotel'
  | 'tour'
  | 'insurance'
  | 'consultation';

export type ServiceSlug = OrderableServiceSlug | 'study-abroad';

export type ServiceIconName =
  | 'Plane'
  | 'Building2'
  | 'MapPin'
  | 'ShieldCheck'
  | 'FileText'
  | 'GraduationCap';

export interface Service {
  id: string;
  slug: ServiceSlug;
  title: string;
  category: string;
  delivery: string;
  priceLabel: string;
  priceSubtext: string;
  basePriceNgn: number | null;
  description: string;
  longDescription: string;
  hasReservationDisclaimer: boolean;
  ctaLabel: string;
  href: string;
  icon: ServiceIconName;
  highlights: string[];
  code: string;
}

export const RESERVATION_DISCLAIMER =
  'Visa file only — not a ticket or a stay. Real bookings: ask the desk for a quote.';

export const HOTEL_PRICING = {
  thirdParty: 10000,
  direct: 15000,
} as const;

export const TOUR_PRICING = {
  perTour: 10000,
  discountThreshold: 3,
  discountRate: 0.3,
} as const;

export const SERVICES: Service[] = [
  {
    id: 'srv-flight',
    slug: 'flight',
    title: 'Flight Reservation',
    category: 'Visa Support',
    delivery: '2–4 hours',
    priceLabel: '₦10,000',
    priceSubtext: 'Per traveller reservation',
    basePriceNgn: 10000,
    description:
      'Verifiable round-trip or one-way flight itinerary prepared specifically for embassy and visa application files.',
    longDescription:
      'Our Lagos desk prepares a properly formatted flight reservation matching your intended travel dates, departure hub, and embassy checklist. Ideal for Schengen, UK, US, and Canadian visa applications before purchasing a non-refundable ticket.',
    hasReservationDisclaimer: true,
    ctaLabel: 'Order reservation',
    href: '/services/flight',
    icon: 'Plane',
    code: 'FLT',
    highlights: [
      'Matches your passport name and travel window',
      'Supports one-way and return itineraries',
      'Delivered as a clean PDF directly to your email',
    ],
  },
  {
    id: 'srv-hotel',
    slug: 'hotel',
    title: 'Hotel Reservation',
    category: 'Visa Support',
    delivery: '2–4 hours',
    priceLabel: '₦10,000',
    priceSubtext: '3rd-party · ₦15,000 direct',
    basePriceNgn: 10000,
    description:
      'Proof of accommodation tailored to your city itinerary — choose standard third-party or direct hotel confirmation.',
    longDescription:
      'Select between a standard third-party booking confirmation (₦10,000) or a direct property confirmation (₦15,000) aligned with your flight dates and visa application form.',
    hasReservationDisclaimer: true,
    ctaLabel: 'Order voucher',
    href: '/services/hotel',
    icon: 'Building2',
    code: 'HTL',
    highlights: [
      'Choice of 3rd-party (₦10,000) or direct (₦15,000)',
      'Aligned to your destination city and check-in dates',
      'Ready to attach to embassy submission portals',
    ],
  },
  {
    id: 'srv-tour',
    slug: 'tour',
    title: 'Tour Itinerary',
    category: 'Visa Support',
    delivery: '2–4 hours',
    priceLabel: '₦10,000',
    priceSubtext: 'Per tour · 30% off at 3+',
    basePriceNgn: 10000,
    description:
      'Structured day-by-day activity reservations and sightseeing proof for tourist visa submissions.',
    longDescription:
      'Add one or more city tours to demonstrate a credible, realistic travel plan in your visa file. Bundle three or more tours in a single request to receive an automatic 30% multi-tour discount.',
    hasReservationDisclaimer: true,
    ctaLabel: 'Build itinerary',
    href: '/services/tour',
    icon: 'MapPin',
    code: 'TUR',
    highlights: [
      '₦10,000 per tour with live bundle math',
      'Automatic 30% discount when ordering 3+ tours',
      'Day-by-day schedule formatted for visa officers',
    ],
  },
  {
    id: 'srv-insurance',
    slug: 'insurance',
    title: 'Travel Insurance',
    category: 'Protection',
    delivery: 'Same day',
    priceLabel: 'Custom Quote',
    priceSubtext: 'Based on trip duration',
    basePriceNgn: null,
    description:
      'Schengen-compliant and global medical coverage quoted around your age, destination zone, and length of stay.',
    longDescription:
      'Share your trip dates and destination so our desk can issue a tailored quote matching embassy minimum coverage rules. No surprise fees — we confirm the exact premium before you transfer.',
    hasReservationDisclaimer: false,
    ctaLabel: 'Request quote',
    href: '/services/insurance',
    icon: 'ShieldCheck',
    code: 'INS',
    highlights: [
      'Quoted accurately to your trip length and destination',
      'Medical, repatriation, and trip-interruption options',
      'Optional NIN field stored only if insurer requires it',
    ],
  },
  {
    id: 'srv-consultation',
    slug: 'consultation',
    title: 'Visa Consultation',
    category: 'Advisory',
    delivery: 'Scheduled session',
    priceLabel: '₦150,000',
    priceSubtext: 'Full-service advisory',
    basePriceNgn: 150000,
    description:
      'Dedicated one-on-one review with our Lagos visa desk covering document audits, timelines, and refusal history.',
    longDescription:
      'Sit down with an advisor in Surulere or online to map out your complete application strategy. We inspect supporting bank statements, employment letters, travel history, and draft cover-letter guidance.',
    hasReservationDisclaimer: false,
    ctaLabel: 'Book advisory',
    href: '/services/consultation',
    icon: 'FileText',
    code: 'ADV',
    highlights: [
      'Full document-by-document readiness review',
      'Honest assessment of travel history and weak spots',
      'Practical next-step timeline from our Surulere desk',
    ],
  },
  {
    id: 'srv-study',
    slug: 'study-abroad',
    title: 'Study Abroad',
    category: 'Education',
    delivery: 'Admissions desk',
    priceLabel: 'Partner placement',
    priceSubtext: 'Global partner schools',
    basePriceNgn: null,
    description:
      'Browse international degree programmes by country, budget, and intake, then register interest with our admissions desk.',
    longDescription:
      'Explore our study abroad course finder to shortlist undergraduate, postgraduate, and doctoral options across global partner universities. Send an expression of interest and our desk will walk you through admissions.',
    hasReservationDisclaimer: false,
    ctaLabel: 'Search programmes',
    href: '/study-abroad',
    icon: 'GraduationCap',
    code: 'EDU',
    highlights: [
      'Filter by destination, level, and tuition budget',
      'View entry requirements and upcoming intakes',
      'Human admissions desk support from Lagos',
    ],
  },
];

export const ORDERABLE_SERVICES = SERVICES.filter(
  (s): s is Service & { slug: OrderableServiceSlug } => s.slug !== 'study-abroad'
);

export function getServiceBySlug(slug: string): (Service & { slug: OrderableServiceSlug }) | undefined {
  return ORDERABLE_SERVICES.find((s) => s.slug === slug);
}
