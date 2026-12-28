'use client';

import { useState } from 'react';
import {
  DESTINATION_REGIONS,
  DESTINATIONS,
  type DestinationRegion,
} from '@/data/destinations';
import { cn } from '@/lib/utils';
import { DestinationCard } from './DestinationCard';

export function DestinationGrid() {
  const [region, setRegion] = useState<'All' | DestinationRegion>('All');

  const visible =
    region === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === region);

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter destinations by region"
        className="flex flex-wrap items-center gap-2"
      >
        {DESTINATION_REGIONS.map((item) => {
          const active = region === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setRegion(item)}
              aria-pressed={active}
              className={cn(
                'min-h-[44px] rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
                active
                  ? 'bg-brand-500 text-white'
                  : 'border border-surface-line bg-surface text-ink-700 hover:border-brand-500/50 hover:text-brand-600'
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} destinations in {region}
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((destination, index) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            priority={index < 2}
          />
        ))}
      </div>
    </div>
  );
}
