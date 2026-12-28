// FAKE DATA — design phase only. Replace with Payload / catalogue queries.

export interface ImageAsset {
  src: string;
  alt: string;
}

export const SITE_IMAGES = {
  heroWing: {
    src: '/images/hero-wing.jpg',
    alt: 'View from an aircraft window looking out over a white wing and bright sky-blue horizon above sunlit clouds',
  },
  studyCampus: {
    src: '/images/study-campus.jpg',
    alt: 'Sunlit international university campus quad combining sandstone historic halls and modern glass buildings',
  },
  maldives: {
    src: '/images/dest-maldives.jpg',
    alt: 'Overwater timber villas along a clear turquoise lagoon in the Maldives under a bright sky',
  },
  london: {
    src: '/images/dest-london.jpg',
    alt: 'London skyline across the River Thames showing Westminster, bridges, and glass towers in clear morning light',
  },
  dubai: {
    src: '/images/dest-dubai.jpg',
    alt: 'Dubai skyline rising beside a calm turquoise canal walkway under bright afternoon sky',
  },
  paris: {
    src: '/images/dest-paris.jpg',
    alt: 'Classic Parisian Haussmann boulevard leading toward the Eiffel Tower in golden morning light',
  },
} satisfies Record<string, ImageAsset>;
