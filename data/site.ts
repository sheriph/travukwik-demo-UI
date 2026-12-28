// FAKE DATA — design phase only. Replace with Payload / catalogue queries.

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: 'Facebook' | 'Instagram';
  href: string;
  label: string;
}

export interface DemoBankDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
  sortNote: string;
  isDemo: true;
}

export const SITE_CONFIG = {
  brandName: 'Travukwik',
  tagline: 'Your Lagos desk for flights, visa-file reservations, insurance, and global study abroad guidance.',
  phoneDisplay: '0909 512 1909',
  phoneHref: 'tel:+2349095121909',
  email: 'info@travukwik.com',
  emailHref: 'mailto:info@travukwik.com',
  address: '9 Bode Thomas St, Surulere, Lagos',
  shortCity: 'Surulere, Lagos',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'Study Abroad', href: '/study-abroad' },
    { label: 'Blog', href: '/blog' },
  ] satisfies NavItem[],
  quickLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Services', href: '/services' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'Study Abroad', href: '/study-abroad' },
    { label: 'Blog', href: '/blog' },
  ] satisfies NavItem[],
  socials: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/travukwik',
      label: 'Travukwik on Facebook',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/travukwikltd/',
      label: 'Travukwik on Instagram',
    },
  ] satisfies SocialLink[],
  demoBank: {
    bankName: 'Demo Bank',
    accountName: 'Travukwik Ltd',
    accountNumber: '0000 0000 00',
    sortNote: 'Use your order reference as the transfer narration. Real account details are emailed by our Lagos desk after submission.',
    isDemo: true,
  } satisfies DemoBankDetails,
  trustItems: [
    {
      title: 'Expert Visa Consultation',
      description: 'Structured document review by experienced Lagos advisors before you book biometrics.',
      icon: 'ShieldCheck' as const,
    },
    {
      title: '24/7 Customer Support',
      description: 'Reach a real person at the desk whenever itineraries shift or embassies ask for updates.',
      icon: 'Headphones' as const,
    },
    {
      title: 'Tailored Holiday Packages',
      description: 'Itineraries shaped around your travel dates, companion style, and preferred pacing.',
      icon: 'Compass' as const,
    },
    {
      title: 'Best Flight Rates Guaranteed',
      description: 'Transparent quotes and flexible options across major Lagos departure carriers.',
      icon: 'Plane' as const,
    },
  ],
  howItWorks: [
    {
      step: '01',
      title: 'Tell us what you need',
      description: 'Pick a service and share your travel dates, route, or study interests in a short form.',
    },
    {
      step: '02',
      title: 'We record your request',
      description: 'You receive an instant reference code so our Surulere desk can track your file.',
    },
    {
      step: '03',
      title: 'Pay by bank transfer',
      description: 'Settle via bank transfer once we send your invoice — no card payment required.',
    },
    {
      step: '04',
      title: 'We deliver by email',
      description: 'Your verified documents or consultation schedule arrive directly in your inbox.',
    },
  ],
} as const;
