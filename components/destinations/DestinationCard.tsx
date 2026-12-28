import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Plane, Star } from 'lucide-react';
import type { Destination } from '@/data/destinations';
import { formatUsd } from '@/lib/travukwik';
import { cn } from '@/lib/utils';

interface DestinationCardProps {
  destination: Destination;
  priority?: boolean;
  className?: string;
}

export function DestinationCard({ destination, priority = false, className }: DestinationCardProps) {
  const contactHref = `/contact?destination=${encodeURIComponent(destination.name)}`;

  return (
    <Link
      href={contactHref}
      className={cn(
        'group relative block overflow-hidden rounded-2xl border border-surface-line bg-ink-900 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2',
        className
      )}
    >
      <div className="relative aspect-[4/5] sm:aspect-[4/3] w-full overflow-hidden">
        {destination.image ? (
          <Image
            src={destination.image}
            alt={destination.imageAlt ?? `${destination.name}, ${destination.country}`}
            fill
            priority={priority}
            sizes="(max-width: 639px) 82vw, (max-width: 1023px) 48vw, 24vw"
            referrerPolicy="no-referrer"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={cn(
              'absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-105',
              destination.themeGradient
            )}
          >
            {/* Subtle aviation route & coordinate motif for illustrated cards */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 260"
              fill="none"
              className="absolute inset-0 h-full w-full opacity-25"
            >
              <path
                d="M-20 205C60 115 155 75 265 48"
                stroke="white"
                strokeWidth="1.5"
                strokeDasharray="5 6"
              />
              <circle cx="265" cy="48" r="4" fill="white" />
              <circle cx="265" cy="48" r="14" stroke="white" strokeOpacity="0.45" />
              <path d="M0 90H320M0 165H320M85 0V260M215 0V260" stroke="white" strokeOpacity="0.16" />
            </svg>
            <div className="absolute top-12 left-4 right-4 flex items-center justify-between text-white/75">
              <span className="font-mono text-xs tracking-[0.14em]">
                {destination.coordinates}
              </span>
              <Plane className="h-4 w-4 text-white/70" aria-hidden="true" />
            </div>
            <p
              aria-hidden="true"
              className="absolute bottom-[42%] left-4 font-mono text-5xl font-medium tracking-tight text-white/90"
            >
              {destination.airportCode}
            </p>
          </div>
        )}

        {/* Scrim for guaranteed 4.5:1 legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/25 to-ink-900/15"
        />

        {/* Quiet rating readout in top corner */}
        <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-ink-900/65 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          <Star className="h-3.5 w-3.5 fill-star text-star" aria-hidden="true" />
          <span className="tabular-nums">{destination.rating.toFixed(1)}</span>
        </div>

        {/* Bottom editorial info */}
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <p className="inline-flex items-center gap-1 text-[13px] text-white/85">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{destination.country}</span>
          </p>
          <h3 className="mt-1 text-xl font-bold tracking-[-0.01em] text-white">
            {destination.name}
          </h3>
          <div className="mt-2.5 flex items-baseline justify-between gap-2 border-t border-white/20 pt-2.5">
            <p className="text-sm font-bold text-[#7DD3FC] tabular-nums">
              From {formatUsd(destination.startingPriceUsd)}
            </p>
            <span className="text-xs font-medium text-white/80 opacity-100 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100">
              Visa help available
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
