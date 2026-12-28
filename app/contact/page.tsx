import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';
import { ContactForm } from '@/components/contact/ContactForm';
import { Skeleton } from '@/components/ui/SharedPrimitives';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Visit Travukwik at 9 Bode Thomas St, Surulere, Lagos, call 0909 512 1909, or send a message to our travel desk.',
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-surface-alt pt-28 pb-12 lg:pt-36 lg:pb-16">
        <Container>
          <div className="max-w-2xl space-y-4">
            <Eyebrow>Contact Us</Eyebrow>
            <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink-900">
              Talk to our Lagos desk
            </h1>
            <p className="text-base sm:text-lg leading-7 text-ink-600">
              Reach us directly for visa-file support, tailored holiday quotes, or study abroad guidance.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left contact info & stylized address card (no maps API) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-start gap-4 rounded-2xl border border-surface-line bg-surface-alt p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-ink-900">Visit us</h2>
                    <p className="mt-1 text-[15px] text-ink-700">{SITE_CONFIG.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-surface-line bg-surface-alt p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-ink-900">Email</h2>
                    <a
                      href={SITE_CONFIG.emailHref}
                      className="mt-1 block text-[15px] font-medium text-brand-600 hover:text-ink-900 transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-surface-line bg-surface-alt p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-ink-900">Phone</h2>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-1 block text-[15px] font-medium text-brand-600 tabular-nums hover:text-ink-900 transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Stylized Lagos address panel */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 via-brand-600 to-ink-900 p-7 text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 180"
                  fill="none"
                  className="absolute inset-0 h-full w-full opacity-20"
                >
                  <path d="M0 45H360M0 90H360M0 135H360M72 0V180M144 0V180M216 0V180M288 0V180" stroke="white" />
                  <circle cx="268" cy="76" r="24" stroke="white" strokeWidth="1.5" />
                  <circle cx="268" cy="76" r="5" fill="white" />
                </svg>
                <div className="relative z-10 space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#BAE6FD]">
                    06°29′N 03°21′E
                  </p>
                  <h2 className="text-2xl font-bold">Surulere, Lagos</h2>
                  <p className="text-sm text-slate-100/90">{SITE_CONFIG.address}</p>
                </div>
              </div>

              {/* Social buttons (Facebook and Instagram only) */}
              <div className="flex items-center gap-3 pt-1">
                {SITE_CONFIG.socials.map((social) => {
                  const Icon = social.name === 'Facebook' ? Facebook : Instagram;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-surface-line bg-surface px-5 text-sm font-semibold text-ink-800 hover:border-brand-500 hover:text-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {social.name}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-surface-line bg-surface p-8 space-y-4">
                    <Skeleton className="h-7 w-48" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-32 w-full" />
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
