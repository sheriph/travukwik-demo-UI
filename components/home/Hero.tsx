import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Plane } from 'lucide-react';
import { SITE_IMAGES } from '@/data/images';
import { Container } from '@/components/layout/Container';

export function HomeHero() {
  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-ink-900 pt-24 pb-10 sm:pt-28 sm:pb-12">
      {/* Full-bleed sky & aircraft wing photograph */}
      <Image
        src={SITE_IMAGES.heroWing.src}
        alt={SITE_IMAGES.heroWing.alt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        referrerPolicy="no-referrer"
        className="object-cover object-[95%_48%] scale-[1.36] sm:scale-[1.42]"
      />

      {/* Contrast overlay */}
      <div aria-hidden="true" className="hero-overlay absolute inset-0" />

      <Container className="relative z-10 flex flex-1 flex-col justify-center py-8 sm:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7DD3FC]">
              Your Gateway to the World
            </p>

            <h1 className="text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.025em] text-white">
              Discover the World
              <span className="block bg-gradient-to-r from-brand-500 to-brand-500-alt bg-clip-text text-transparent">
                Without Boundaries
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-7 text-slate-100/90">
              From visa-file flight and hotel reservations to tailored holidays, travel insurance, and global university placement — handled by a real desk in Surulere, Lagos.
            </p>

            {/* Mobile glass route card stacked above CTAs */}
            <div className="lg:hidden max-w-xs rounded-2xl border border-white/15 bg-ink-900/45 p-4 text-white backdrop-blur-md">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-lg font-medium tracking-wide">LOS</p>
                  <p className="text-xs text-slate-200/80">Lagos</p>
                </div>
                <div className="flex flex-1 items-center gap-2">
                  <span className="h-px flex-1 border-t border-dashed border-white/45" />
                  <Plane className="h-4 w-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                  <span className="h-px flex-1 border-t border-dashed border-white/45" />
                </div>
                <div className="text-right">
                  <p className="font-mono text-lg font-medium tracking-wide">LHR</p>
                  <p className="text-xs text-slate-200/80">London</p>
                </div>
              </div>
              <p className="mt-2.5 border-t border-white/15 pt-2 text-xs text-slate-200">
                2–4 hours visa-file delivery
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/contact"
                className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-brand-500 px-7 text-[15px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
              >
                <span>Contact Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/destinations"
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 text-[15px] font-semibold text-white whitespace-nowrap backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
              >
                Explore Destinations
              </Link>
            </div>
          </div>

          {/* Desktop floating glass route card */}
          <div className="hidden lg:flex lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-xs rounded-2xl border border-white/20 bg-ink-900/45 p-5 text-white backdrop-blur-md shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7DD3FC]">
                Popular Route
              </p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-2xl font-medium tracking-wide">LOS</p>
                  <p className="text-[13px] text-slate-200">Lagos</p>
                </div>
                <div className="flex flex-1 items-center gap-2">
                  <span className="h-px flex-1 border-t border-dashed border-white/50" />
                  <Plane className="h-4 w-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                  <span className="h-px flex-1 border-t border-dashed border-white/50" />
                </div>
                <div className="text-right">
                  <p className="font-mono text-2xl font-medium tracking-wide">LHR</p>
                  <p className="text-[13px] text-slate-200">London</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-[13px] text-slate-200">
                <span>Visa-file reservation</span>
                <span className="font-semibold text-white">2–4 hours</span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="relative z-10 flex justify-center">
        <a
          href="#trust-bar"
          aria-label="Scroll to overview"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
