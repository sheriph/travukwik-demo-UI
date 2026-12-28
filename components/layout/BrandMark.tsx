import { cn } from '@/lib/utils';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({ tone = 'dark', className }: BrandMarkProps) {
  const isLight = tone === 'light';
  return (
    <span className={cn('inline-flex items-center gap-2.5 whitespace-nowrap shrink-0', className)}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="16"
          cy="16"
          r="13"
          stroke={isLight ? '#FFFFFF' : '#0F172B'}
          strokeWidth="2"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="6.5"
          ry="13"
          stroke="#00A5EF"
          strokeWidth="2"
        />
        <path
          d="M3.5 16H28.5"
          stroke="#00A5EF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M6.2 9.5C9.4 11.2 12.6 12 16 12C19.4 12 22.6 11.2 25.8 9.5"
          stroke={isLight ? 'rgba(255,255,255,0.75)' : '#62748E'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M6.2 22.5C9.4 20.8 12.6 20 16 20C19.4 20 22.6 20.8 25.8 22.5"
          stroke={isLight ? 'rgba(255,255,255,0.75)' : '#62748E'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={cn(
          'text-xl font-extrabold tracking-tight',
          isLight ? 'text-white' : 'text-ink-900'
        )}
      >
        Travukwik
      </span>
    </span>
  );
}
