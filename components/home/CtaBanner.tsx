import Link from 'next/link';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  showContactLink?: boolean;
}

export function CtaBanner({
  eyebrow = 'Lagos Travel Desk',
  title = 'Ready to go? Our Lagos desk is one message away.',
  description = 'Speak directly with an advisor about visa-file reservations, holiday quotes, or international degree applications. No chatbots — a real person replies.',
  showContactLink = false,
}: CtaBannerProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface">
      <Container>
        <div className="cta-banner-bg relative overflow-hidden rounded-3xl px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <Eyebrow tone="light">{eyebrow}</Eyebrow>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
                {title}
              </h2>
              <p className="text-base leading-6 text-slate-100/90 max-w-xl">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:items-end xl:flex-row shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-ink-900 whitespace-nowrap transition-colors hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900 tabular-nums"
              >
                <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={SITE_CONFIG.emailHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>
              {showContactLink && (
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-white/40 bg-ink-900/40 px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-ink-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Send a message</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
