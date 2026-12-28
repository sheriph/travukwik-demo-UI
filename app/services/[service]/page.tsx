import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ChevronRight, Clock } from 'lucide-react';
import { getServiceBySlug, ORDERABLE_SERVICES } from '@/data/services';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';
import { OrderForm } from '@/components/services/OrderForm';

export function generateStaticParams() {
  return ORDERABLE_SERVICES.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: 'Service not found' };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <section className="bg-surface-alt pt-28 pb-20 lg:pt-36 lg:pb-24">
      <Container>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-ink-500"
        >
          <Link href="/" className="hover:text-brand-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/services" className="hover:text-brand-600 transition-colors">
            Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-ink-900">{service.title}</span>
        </nav>

        <div className="mb-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Eyebrow>{service.category}</Eyebrow>
            <span aria-hidden="true" className="text-ink-500">·</span>
            <span className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-600">
              <Clock className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
              {service.delivery}
            </span>
          </div>

          <h1 className="text-[clamp(2.1rem,4.5vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-ink-900">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg leading-7 text-ink-600">
            {service.longDescription}
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-ink-700">
            {service.highlights.map((highlight) => (
              <li key={highlight} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <OrderForm service={service} />
      </Container>
    </section>
  );
}
