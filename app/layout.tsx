import type { Metadata } from 'next';
import { Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Travukwik — Your Gateway to the World',
    template: '%s | Travukwik',
  },
  description:
    'Flight reservations, hotel vouchers, tour itineraries, travel insurance, visa consultation, and study abroad advisory from our Lagos desk.',
  openGraph: {
    title: 'Travukwik — Your Gateway to the World',
    description:
      'Flight reservations, hotel vouchers, tour itineraries, travel insurance, visa consultation, and study abroad advisory from our Lagos desk.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travukwik — Your Gateway to the World',
    description:
      'Flight reservations, hotel vouchers, tour itineraries, travel insurance, visa consultation, and study abroad advisory from our Lagos desk.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="font-sans bg-surface text-ink-900 antialiased flex min-h-screen flex-col"
        suppressHydrationWarning
      >
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
