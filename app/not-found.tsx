import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-surface-alt pt-28 pb-20">
      <Container>
        <div className="mx-auto max-w-xl text-center space-y-5">
          <Eyebrow>Page Not Found</Eyebrow>
          <p className="font-mono text-7xl sm:text-8xl font-medium tracking-tight text-brand-500 tabular-nums">
            404
          </p>
          <h1 className="text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-tight tracking-[-0.02em] text-ink-900">
            This page took a wrong turn.
          </h1>
          <p className="text-base leading-6 text-ink-600">
            We could not find the route you requested. Head back to the home page, browse our services, or speak with our Lagos desk.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-brand-500 px-6 text-sm font-semibold text-white hover:bg-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              Home
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-surface-line bg-surface px-6 text-sm font-semibold text-ink-900 hover:bg-brand-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-surface-line bg-surface px-6 text-sm font-semibold text-ink-900 hover:bg-brand-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
