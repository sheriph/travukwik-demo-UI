import { cn } from '@/lib/utils';

interface EyebrowProps {
  children: React.ReactNode;
  tone?: 'brand' | 'light';
  className?: string;
}

export function Eyebrow({ children, tone = 'brand', className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'text-xs font-bold uppercase tracking-[0.2em]',
        tone === 'light' ? 'text-white/85' : 'text-brand-600',
        className
      )}
    >
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'space-y-3',
        align === 'center' && 'mx-auto max-w-2xl text-center',
        align === 'left' && 'max-w-2xl',
        className
      )}
    >
      {eyebrow && (
        <Eyebrow tone={tone === 'light' ? 'light' : 'brand'}>{eyebrow}</Eyebrow>
      )}
      <h2
        className={cn(
          'text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.02em]',
          tone === 'light' ? 'text-white' : 'text-ink-900'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-base leading-6',
            tone === 'light' ? 'text-slate-200' : 'text-ink-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
