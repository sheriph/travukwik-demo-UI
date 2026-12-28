// FAKE DATA — design phase only. Replace with Payload / catalogue queries.

export type DestinationRegion =
  | 'Europe'
  | 'Middle East & Asia'
  | 'Americas'
  | 'Africa';

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: DestinationRegion;
  airportCode: string;
  rating: number;
  startingPriceUsd: number;
  bestTime: string;
  image?: string;
  imageAlt?: string;
  themeGradient: string;
  accentLabel: string;
  shortNote: string;
  coordinates: string;
}

export const DESTINATION_REGIONS: Array<'All' | DestinationRegion> = [
  'All',
  'Europe',
  'Middle East & Asia',
  'Americas',
  'Africa',
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    region: 'Middle East & Asia',
    airportCode: 'MLE',
    rating: 4.9,
    startingPriceUsd: 1650,
    bestTime: 'Nov – Apr',
    image: '/images/dest-maldives.jpg',
    imageAlt: 'Overwater timber villas along a clear turquoise lagoon in the Maldives',
    themeGradient: 'from-[#0284C7] via-[#0EA5E9] to-[#0F172B]',
    accentLabel: 'Indian Ocean Atolls',
    shortNote: 'Overwater stays, reef transfers, and calm honeymoon pacing.',
    coordinates: '03°12′N 73°13′E',
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    region: 'Europe',
    airportCode: 'LHR',
    rating: 4.8,
    startingPriceUsd: 1190,
    bestTime: 'May – Sep',
    image: '/images/dest-london.jpg',
    imageAlt: 'London skyline across the River Thames in clear morning sunlight',
    themeGradient: 'from-[#1D4ED8] via-[#0284C7] to-[#0F172B]',
    accentLabel: 'Direct from Lagos',
    shortNote: 'Theatre nights, riverside walks, and seamless family connections.',
    coordinates: '51°30′N 00°07′W',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East & Asia',
    airportCode: 'DXB',
    rating: 4.8,
    startingPriceUsd: 850,
    bestTime: 'Oct – Apr',
    image: '/images/dest-dubai.jpg',
    imageAlt: 'Dubai skyline rising beside a calm turquoise canal walkway',
    themeGradient: 'from-[#0284C7] via-[#38BDF8] to-[#0F172B]',
    accentLabel: 'Skyline & Desert',
    shortNote: 'Architectural city breaks, family resorts, and winter sun.',
    coordinates: '25°12′N 55°16′E',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    airportCode: 'CDG',
    rating: 4.9,
    startingPriceUsd: 1120,
    bestTime: 'Apr – Jun',
    image: '/images/dest-paris.jpg',
    imageAlt: 'Classic Parisian boulevard leading toward the Eiffel Tower',
    themeGradient: 'from-[#0369A1] via-[#3080FF] to-[#0F172B]',
    accentLabel: 'Schengen Favourite',
    shortNote: 'Museum mornings, boulevard cafés, and classic European rail links.',
    coordinates: '48°51′N 02°21′E',
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'United States',
    region: 'Americas',
    airportCode: 'JFK',
    rating: 4.8,
    startingPriceUsd: 1380,
    bestTime: 'Sep – Nov',
    themeGradient: 'from-[#0F172B] via-[#1E3A8A] to-[#0084CC]',
    accentLabel: 'Transatlantic Classic',
    shortNote: 'Five boroughs of art, dining, Broadway, and skyline energy.',
    coordinates: '40°42′N 74°00′W',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    airportCode: 'JTR',
    rating: 4.9,
    startingPriceUsd: 1240,
    bestTime: 'May – Oct',
    themeGradient: 'from-[#0084CC] via-[#00A5EF] to-[#1D293D]',
    accentLabel: 'Aegean Coast',
    shortNote: 'Whitewashed caldera cliffs, slow sunsets, and island ferries.',
    coordinates: '36°23′N 25°27′E',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Middle East & Asia',
    airportCode: 'DPS',
    rating: 4.7,
    startingPriceUsd: 1080,
    bestTime: 'Apr – Oct',
    themeGradient: 'from-[#0369A1] via-[#0EA5E9] to-[#1D293D]',
    accentLabel: 'Terraces & Surf',
    shortNote: 'Lush Ubud mornings, coastal villas, and restorative escapes.',
    coordinates: '08°24′S 115°11′E',
  },
  {
    id: 'zanzibar',
    name: 'Zanzibar',
    country: 'Tanzania',
    region: 'Africa',
    airportCode: 'ZNZ',
    rating: 4.8,
    startingPriceUsd: 680,
    bestTime: 'Jun – Oct',
    themeGradient: 'from-[#0084CC] via-[#3080FF] to-[#0F172B]',
    accentLabel: 'East African Coast',
    shortNote: 'Stone Town history paired with warm spice-island beaches.',
    coordinates: '06°09′S 39°11′E',
  },
];
