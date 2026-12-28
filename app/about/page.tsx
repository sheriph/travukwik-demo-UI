import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { DESTINATIONS } from '@/data/destinations';
import { SITE_IMAGES } from '@/data/images';
import { formatUsd } from '@/lib/travukwik';
import { Container } from '@/components/layout/Container';
import { Eyebrow, SectionHeading } from '@/components/ui/Typography';
import { ServiceIcon } from '@/components/ui/SharedPrimitives';
import { CtaBanner } from '@/components/home/CtaBanner';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet the Travukwik travel desk in Surulere, Lagos — real people helping travellers and students move confidently around the world.',
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-surface-alt pt-28 pb-14 lg:pt-36 lg:pb-20">
        <Container>
          <div className="max-w-3xl space-y-5">
            <Eyebrow>About Us</Eyebrow>
            <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink-900">
              Your trusted partner in travel
            </h1>
            <p className="text-base sm:text-lg leading-7 text-ink-600">
              Travukwik is a Lagos-based travel and visa-support desk built for people who prefer clear guidance over guesswork. Every reservation, consultation, and study enquiry is reviewed by a real advisor before it leaves our office.
            </p>
            <p className="inline-flex items-center gap-2 text-sm font-medium text-ink-700">
              <MapPin className="h-4 w-4 text-brand-600 shrink-0" aria-hidden="true" />
              {SITE_CONFIG.address}
            </p>
          </div>
        </Container>
      </section>

      {/* Story two-column */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Our Story"
                title="A Lagos desk that answers when plans matter"
              />
              <p className="text-base leading-7 text-ink-600">
                Preparing a visa file or choosing an overseas degree should not mean refreshing silent ticketing portals or risking non-refundable airfare. From Surulere, we work alongside Nigerian travellers, families, and graduate applicants every step of the way.
              </p>
              <p className="text-base leading-7 text-ink-600">
                Whether you need a clean flight and hotel reservation in 2–4 hours, compliant travel insurance for Schengen biometrics, or a calm review of partner university options across the UK, Canada, and Europe, you always speak directly with a human advisor.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-surface-line bg-ink-900 shadow-[var(--shadow-card)]">
                <Image
                  src={SITE_IMAGES.london.src}
                  alt={SITE_IMAGES.london.alt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-surface-alt py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="What Guides Us"
            title="Built around reliability and clarity"
            description="Four commitments behind every reservation, quote, and advisory call."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.trustItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-surface-line bg-surface p-6 shadow-[var(--shadow-card)] space-y-3"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <ServiceIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-ink-900">{item.title}</h3>
                <p className="text-[14px] leading-6 text-ink-600">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Static From Lagos to the world strip */}
      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <div className="space-y-6">
            <SectionHeading
              eyebrow="From Lagos to the World"
              title="Popular routes we arrange"
            />
            <div className="flex flex-wrap gap-3">
              {DESTINATIONS.map((dest) => (
                <Link
                  key={dest.id}
                  href={`/contact?destination=${encodeURIComponent(dest.name)}`}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-surface-line bg-surface-alt px-5 text-sm font-semibold text-ink-900 transition-colors hover:border-brand-500 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <span>{dest.name}</span>
                  <span aria-hidden="true" className="text-ink-500">·</span>
                  <span className="text-brand-600 tabular-nums">
                    {formatUsd(dest.startingPriceUsd)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="Talk to a real person"
        title={`Call our Lagos desk — ${SITE_CONFIG.phoneDisplay}`}
        description="Visit us on Bode Thomas Street in Surulere, call directly, or write to info@travukwik.com."
        showContactLink
      />
    </>
  );
}
