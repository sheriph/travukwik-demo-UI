import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { SERVICES } from '@/data/services';
import { DESTINATIONS } from '@/data/destinations';
import { DEMO_STUDY_STATS } from '@/data/study';
import { BLOG_POSTS } from '@/data/posts';
import { SITE_IMAGES } from '@/data/images';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/Typography';
import { ServiceIcon } from '@/components/ui/SharedPrimitives';
import { Reveal } from '@/components/ui/Reveal';
import { ServiceCard } from '@/components/services/ServiceCard';
import { DestinationCard } from '@/components/destinations/DestinationCard';
import { PostCard } from '@/components/blog/PostCard';

export function TrustBar() {
  return (
    <section
      id="trust-bar"
      className="border-b border-surface-line bg-surface py-10 sm:py-12"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-surface-line">
          {SITE_CONFIG.trustItems.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <ServiceIcon name={item.icon} className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-[15px] font-bold text-ink-900">
                  {item.title}
                </h2>
                <p className="mt-1 text-[13px] leading-5 text-ink-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HomeServices() {
  return (
    <section className="bg-surface-alt py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Our Services"
            title="Why Choose Travukwik?"
            description="Clear pricing, human confirmation from our Surulere desk, and fast email delivery for the documents your trip requires."
          />
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-600 whitespace-nowrap hover:text-ink-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded"
          >
            <span>Compare all services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delayMs={Math.min(index * 50, 200)}>
              <ServiceCard service={service} notchBg="#F8FAFC" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HomeDestinations() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Popular Choice"
            title="Top Destinations"
            description="Start planning your next getaway from Lagos. Tap any destination to open a prefilled enquiry with our desk."
          />
          <Link
            href="/destinations"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-600 whitespace-nowrap hover:text-ink-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded"
          >
            <span>View all destinations</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Horizontal scroll-snap on mobile, 4-col grid on desktop */}
        <div className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {DESTINATIONS.map((destination) => (
            <div
              key={destination.id}
              className="w-[78vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            >
              <DestinationCard destination={destination} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function StudyTeaser() {
  return (
    <section className="bg-surface-alt py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Course Finder"
              title="Find your course, then let our desk help"
              description="Shortlist international degrees by country, study level, and annual tuition budget — then send a quick expression of interest to our Lagos admissions desk."
            />

            <dl className="grid grid-cols-3 gap-4 border-y border-surface-line py-6">
              <div>
                <dt className="text-[13px] font-medium text-ink-500">
                  Destinations
                </dt>
                <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium text-ink-900 tabular-nums">
                  {DEMO_STUDY_STATS.destinations}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-ink-500">
                  Universities
                </dt>
                <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium text-ink-900 tabular-nums">
                  {DEMO_STUDY_STATS.universities.toLocaleString('en-US')}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-ink-500">
                  Programmes
                </dt>
                <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium text-brand-600 tabular-nums">
                  {DEMO_STUDY_STATS.programmes.toLocaleString('en-US')}
                </dd>
              </div>
            </dl>
            <p className="text-[13px] text-ink-500">
              Demo catalogue figures shown for preview. Our admissions desk confirms live intakes and fees.
            </p>

            <div>
              <Link
                href="/study-abroad"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brand-500 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                <span>Search programmes</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Link
              href="/study-abroad"
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-surface-line bg-ink-900 shadow-[var(--shadow-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              <Image
                src={SITE_IMAGES.studyCampus.src}
                alt={SITE_IMAGES.studyCampus.alt}
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7DD3FC]">
                  Global Partner Schools
                </p>
                <p className="mt-1.5 text-xl sm:text-2xl font-bold text-white">
                  UK · Canada · USA · Australia · Europe
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                  <span>Open course finder</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HowItWorks({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={
        compact
          ? 'border-y border-surface-line bg-surface py-10'
          : 'bg-surface py-16 sm:py-20 lg:py-24'
      }
    >
      <Container>
        {!compact && (
          <SectionHeading
            eyebrow="How It Works"
            title="Four clear steps, handled by a real desk"
            description="No confusing automated portals. Every request goes straight to our team in Surulere, Lagos."
          />
        )}

        <ol
          className={
            compact
              ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'
              : 'relative mt-12 grid grid-cols-1 gap-8 lg:grid-cols-4'
          }
        >
          {!compact && (
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-12 right-12 border-t border-dashed border-slate-300"
            />
          )}
          {SITE_CONFIG.howItWorks.map((item) => (
            <li
              key={item.step}
              className={
                compact
                  ? 'flex items-start gap-3.5'
                  : 'relative flex gap-4 lg:flex-col lg:gap-4'
              }
            >
              <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-100 bg-brand-50 font-mono text-sm font-medium text-brand-600 tabular-nums">
                {item.step}
              </span>
              <div>
                <h3 className={compact ? 'text-[15px] font-bold text-ink-900' : 'text-lg font-bold text-ink-900'}>
                  {item.title}
                </h3>
                <p className={compact ? 'mt-1 text-[13px] leading-5 text-ink-600' : 'mt-1.5 text-[15px] leading-6 text-ink-600'}>
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function BlogHighlights() {
  const latest = BLOG_POSTS.slice(0, 3);

  return (
    <section className="bg-surface-alt py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="The Travukwik Blog"
            title="Guides, visa tips & travel stories"
            description="Practical checklists written from questions travellers bring to our Lagos desk every week."
          />
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-600 whitespace-nowrap hover:text-ink-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded"
          >
            <span>Read the blog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
