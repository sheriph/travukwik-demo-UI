import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';
import { DestinationGrid } from '@/components/destinations/DestinationGrid';
import { CtaBanner } from '@/components/home/CtaBanner';

export const metadata: Metadata = {
  title: 'Destinations',
  description:
    'Explore top holiday and travel destinations departing from Lagos — Maldives, London, Dubai, Paris, New York, Santorini, Bali, and Zanzibar.',
};

export default function DestinationsPage() {
  return (
    <>
      <section className="bg-surface-alt pt-28 pb-12 lg:pt-36 lg:pb-16">
        <Container>
          <div className="max-w-2xl space-y-4">
            <Eyebrow>Destinations</Eyebrow>
            <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink-900">
              Where to next?
            </h1>
            <p className="text-base sm:text-lg leading-7 text-ink-600">
              Browse popular routes our Lagos desk arranges most often. Select any destination to open a prefilled enquiry and get a tailored quote.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <Container>
          <DestinationGrid />
        </Container>
      </section>

      <CtaBanner
        title="Have a different city in mind?"
        description="Tell our Surulere desk your dates, companions, and preferred airline — we prepare quotes for routes worldwide."
        showContactLink
      />
    </>
  );
}
