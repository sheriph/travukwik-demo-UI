import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import type { Service } from '@/data/services';
import { cn } from '@/lib/utils';
import { DisclaimerStrip, ServiceIcon } from '@/components/ui/SharedPrimitives';

interface ServiceCardProps {
  service: Service;
  notchBg?: string;
  className?: string;
}

export function ServiceCard({
  service,
  notchBg = '#FFFFFF',
  className,
}: ServiceCardProps) {
  return (
    <article
      style={{ '--ticket-notch-bg': notchBg } as React.CSSProperties}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-surface-line bg-surface p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]',
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <ServiceIcon name={service.icon} className="h-5 w-5" />
        </span>
        <span className="font-mono text-xs font-medium tracking-wider text-ink-500">
          {service.code}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-ink-500">
        <span>{service.category}</span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {service.delivery}
        </span>
      </div>

      <h3 className="mt-2 text-xl font-bold tracking-[-0.01em] text-ink-900">
        {service.title}
      </h3>

      <p className="mt-2.5 flex-1 text-[15px] leading-6 text-ink-600">
        {service.description}
      </p>

      {service.hasReservationDisclaimer && (
        <DisclaimerStrip className="mt-4" />
      )}

      <div className="ticket-perforation mt-6 pt-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="text-xl font-bold text-brand-600 tabular-nums">
            {service.priceLabel}
          </p>
          <p className="text-[13px] text-ink-500">
            {service.priceSubtext}
          </p>
        </div>

        <Link
          href={service.href}
          className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-full bg-brand-50 px-5 text-sm font-semibold text-brand-600 whitespace-nowrap transition-colors hover:bg-brand-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          <span>{service.ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
