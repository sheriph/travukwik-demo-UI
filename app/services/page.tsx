import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';
import { ServiceCard } from '@/components/services/ServiceCard';
import { HowItWorks } from '@/components/home/HomeSections';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Flight reservations, hotel vouchers, tour itineraries, travel insurance, visa consultation, and study abroad placement from Travukwik.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-surface-alt pt-28 pb-14 lg:pt-36 lg:pb-16">
        <Container>
          <div className="max-w-2xl space-y-4">
            <Eyebrow>Our Services</Eyebrow>
            <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink-900">
              Everything your visa file needs
            </h1>
            <p className="text-base sm:text-lg leading-7 text-ink-600">
              Transparent naira pricing for visa-file reservations and advisory, custom quotes for travel insurance, and partner university placement for study abroad.
            </p>
          </div>
        </Container>
      </section>

      <HowItWorks compact />

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} notchBg="#FFFFFF" />
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-surface-line bg-surface-alt p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-bold tracking-[-0.015em] text-ink-900">
                Not sure which service you need?
              </h2>
              <p className="text-[15px] leading-6 text-ink-600">
                Call our Surulere desk or send a short message with your destination and visa type — we will point you to the exact documents required.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-surface-line bg-surface px-6 text-sm font-semibold text-ink-900 tabular-nums hover:bg-brand-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-white hover:bg-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
