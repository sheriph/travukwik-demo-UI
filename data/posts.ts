// FAKE DATA — design phase only. Replace with Payload / catalogue queries.

export type PostCategory =
  | 'Visa Tips'
  | 'Study Abroad'
  | 'Destinations'
  | 'Travel Insurance';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  date: string;
  readTime: string;
  heroImage?: string;
  heroAlt?: string;
  accentGradient: string;
  featured?: boolean;
  keyTakeaways?: string[];
  pullQuote: string;
  sections: Array<{
    heading?: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export const POST_CATEGORIES: Array<'All' | PostCategory> = [
  'All',
  'Visa Tips',
  'Study Abroad',
  'Destinations',
  'Travel Insurance',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'schengen-visa-file-checklist-lagos',
    title: 'How to Build a Clean Schengen Visa File Before You Book Biometrics',
    excerpt:
      'What European consulates in Lagos actually check first — from matching flight and hotel dates to writing a clear travel itinerary.',
    category: 'Visa Tips',
    date: '14 Dec 2026',
    readTime: '6 min read',
    heroImage: '/images/dest-paris.jpg',
    heroAlt: 'Classic Parisian boulevard leading toward the Eiffel Tower under clear morning light',
    accentGradient: 'from-[#0084CC] to-[#0F172B]',
    featured: true,
    keyTakeaways: [
      'Align every flight, hotel, and tour reservation date down to the exact night.',
      'Avoid purchasing non-refundable tickets until the embassy issues a decision.',
      'Pair travel insurance coverage of at least €30,000 with a realistic daily itinerary.',
    ],
    pullQuote:
      'Most preventable refusals are not about missing money — they are about mismatched dates across three documents.',
    sections: [
      {
        paragraphs: [
          'Submitting a Schengen visa application from Lagos often feels overwhelming because consulates evaluate your entire trip as one coherent story. When a flight reservation lands on Tuesday night, a hotel voucher starts on Thursday, and your cover letter mentions seven days in Paris, officers immediately pause.',
          'Before printing anything, build a master single-page timeline showing your departure airport (LOS), transit hub, arrival date, every hotel check-in and check-out date, and planned day tours. Every supporting PDF should mirror that sheet.',
        ],
      },
      {
        heading: 'Use visa-file reservations instead of risky non-refundable tickets',
        paragraphs: [
          'Consulates explicitly advise applicants not to buy final airline tickets before a visa is granted. A verifiable flight reservation and hotel booking confirmation satisfy embassy checks while protecting your travel budget if processing takes longer than expected.',
        ],
        bullets: [
          'Check that your full name matches your passport bio-data page letter for letter.',
          'Confirm the hotel city matches your primary Schengen entry or longest stay.',
          'Include a day-by-day tour outline if you are applying as a first-time tourist.',
        ],
      },
      {
        heading: 'Close the file with compliant medical coverage',
        paragraphs: [
          'Travel insurance is mandatory for every Schengen submission. Choose a policy covering emergency medical care and repatriation across all member states for your entire travel window — plus a couple of buffer days in case your return shifts.',
        ],
      },
    ],
  },
  {
    slug: 'uk-vs-canada-postgraduate-costs-2027',
    title: 'UK vs Canada for Postgraduate Study in 2027: Comparing Tuition & Timelines',
    excerpt:
      'A practical side-by-side look at one-year UK master’s degrees versus two-year Canadian programmes for Nigerian graduates.',
    category: 'Study Abroad',
    date: '09 Dec 2026',
    readTime: '5 min read',
    heroImage: '/images/study-campus.jpg',
    heroAlt: 'Sunlit university campus quad with sandstone buildings and modern glass halls',
    accentGradient: 'from-[#0284C7] to-[#1D293D]',
    keyTakeaways: [
      'UK taught master’s programmes generally finish in 12 months, lowering total living expense duration.',
      'Canadian programmes run 16–24 months and often build extended work terms into the degree.',
      'Start collecting transcripts and referee contacts 6–9 months before your target intake.',
    ],
    pullQuote:
      'Comparing sticker tuition alone hides the biggest variable: how many months you will pay rent.',
    sections: [
      {
        paragraphs: [
          'When Nigerian graduates start shortlisting destinations, London and Toronto almost always sit at the top of the list. Both offer world-class research institutions, English-medium teaching, and strong alumni networks — yet the financial rhythm of each degree differs significantly.',
          'A UK taught MSc usually compresses coursework and dissertation into twelve focused months. That means higher tuition per year on paper, but only one year of accommodation, groceries, and local transport before entering the workforce.',
        ],
      },
      {
        heading: 'Why intakes matter for your preparation calendar',
        paragraphs: [
          'Canada’s September intake closes earlier than many UK programmes, and provincial attestation paperwork requires calm, early preparation. Working backwards nine months from departure gives your desk time to review documents without rushing.',
        ],
      },
    ],
  },
  {
    slug: 'best-time-to-visit-maldives-from-lagos',
    title: 'Planning a Maldives Trip from Lagos: Seasons, Routes & Resort Transfers',
    excerpt:
      'How to time dry-season skies, understand seaplane versus speedboat transfers, and budget realistically.',
    category: 'Destinations',
    date: '02 Dec 2026',
    readTime: '4 min read',
    heroImage: '/images/dest-maldives.jpg',
    heroAlt: 'Wooden overwater villas along a crystal-clear turquoise lagoon in the Maldives',
    accentGradient: 'from-[#00A5EF] to-[#0F172B]',
    keyTakeaways: [
      'November through April brings the driest skies and calmest lagoon visibility.',
      'Factor domestic seaplane or speedboat transfers directly into your resort quote.',
      'Evening arrivals into Malé may require an overnight stay near the airport island.',
    ],
    pullQuote:
      'The best Maldives itinerary accounts for the final 40 minutes between the runway and your jetty.',
    sections: [
      {
        paragraphs: [
          'Flying from Lagos to Malé typically routes smoothly through Middle Eastern hubs like Doha or Dubai. Because seaplanes operate exclusively in daylight, choosing the right arrival flight saves both money and a night in transit.',
          'For couples and families travelling during December holidays, booking accommodations early locks in preferred overwater villa categories before peak rates take over.',
        ],
      },
      {
        heading: 'Speedboat vs seaplane islands',
        paragraphs: [
          'Atolls within 45 minutes of Velana International Airport use speedboat transfers that run late into the evening. Outer atolls reward you with quieter reefs and panoramic seaplane views, so decide which pace fits your arrival window.',
        ],
      },
    ],
  },
  {
    slug: 'dubai-family-holiday-guide-first-timers',
    title: 'Five Days in Dubai: A Calm, Family-Friendly First Itinerary',
    excerpt:
      'Balance landmark views, marina walks, and desert afternoons without turning your holiday into a rushed checklist.',
    category: 'Destinations',
    date: '25 Nov 2026',
    readTime: '5 min read',
    heroImage: '/images/dest-dubai.jpg',
    heroAlt: 'Dubai skyline rising beside a calm turquoise canal walkway in golden light',
    accentGradient: 'from-[#0EA5E9] to-[#0F172B]',
    pullQuote:
      'Dubai rewards late mornings and golden-hour walks — schedule indoor museums when the midday sun peaks.',
    sections: [
      {
        paragraphs: [
          'Dubai remains one of the easiest international breaks from Lagos, especially between October and April when daytime temperatures stay comfortable for walking along the canal and waterfront promenades.',
          'Instead of criss-crossing the city twice a day, group activities by corridor: Downtown for day one, Old Dubai and the creek on day two, Marina and beach time on day three, and a late-afternoon desert camp for day four.',
        ],
      },
      {
        heading: 'Book transfers ahead for stress-free arrivals',
        paragraphs: [
          'If you are travelling with children or heavy shopping luggage, pre-arranging airport pickup and verifying hotel check-in times ensures nobody waits in lobby queues after an overnight flight.',
        ],
      },
    ],
  },
  {
    slug: 'travel-insurance-mistakes-to-avoid',
    title: 'Four Common Travel Insurance Mistakes That Delay Visa Approvals',
    excerpt:
      'Why choosing the cheapest policy PDF can backfire — and what embassy officers check on your insurance certificate.',
    category: 'Travel Insurance',
    date: '18 Nov 2026',
    readTime: '4 min read',
    accentGradient: 'from-[#0084CC] via-[#3080FF] to-[#0F172B]',
    keyTakeaways: [
      'Always verify geographic zone wording (e.g., “Schengen States” vs “Worldwide excluding USA”).',
      'Check zero-deductible requirements for certain European embassies.',
      'Ensure policy dates match your departure from Lagos through your return landing.',
    ],
    pullQuote:
      'An insurance certificate only works for your visa file if the coverage wording matches the embassy checklist verbatim.',
    sections: [
      {
        paragraphs: [
          'Travel insurance is often treated as an afterthought at the end of a visa checklist. Yet a wrong birth date, a truncated surname, or an inaccurate region code can hold up your entire submission packet.',
          'When requesting a quote from our desk, always share the exact country you are applying to and your full passport dates so we match policy duration and zone properly.',
        ],
      },
      {
        heading: 'Do not forget buffer days',
        paragraphs: [
          'Adding two or three extra days past your planned return costs very little on most quotes and prevents lapses if an airline reschedules your flight home.',
        ],
      },
    ],
  },
  {
    slug: 'london-autumn-weekend-neighbourhood-guide',
    title: 'Beyond Zone 1: Four Quiet London Neighbourhoods Worth Staying In',
    excerpt:
      'Better value, calmer mornings, and effortless Underground access from South Kensington to Greenwich.',
    category: 'Destinations',
    date: '11 Nov 2026',
    readTime: '5 min read',
    heroImage: '/images/dest-london.jpg',
    heroAlt: 'London skyline across the River Thames in clear morning sunlight',
    accentGradient: 'from-[#1E3A8A] to-[#0084CC]',
    pullQuote:
      'Stay near a reliable Underground line rather than right beside a tourist square — your sleep and budget will thank you.',
    sections: [
      {
        paragraphs: [
          'First-time visitors flying from Lagos to Heathrow often gravitate toward Oxford Street hotels, only to find noisy evenings and cramped rooms. Shifting two stops outward unlocks larger family rooms and neighbourhood cafés.',
          'South Kensington keeps museums on your doorstep, Greenwich pairs riverside history with leafy park hills, Marylebone stays walkable and calm, and Canary Wharf offers modern hotel value on weekends.',
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  const others = BLOG_POSTS.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
