import {
  AlertTriangle,
  Building2,
  Compass,
  FileText,
  GraduationCap,
  Headphones,
  MapPin,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { RESERVATION_DISCLAIMER, type ServiceIconName } from '@/data/services';

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName | 'Compass' | 'Headphones';
  className?: string;
}) {
  switch (name) {
    case 'Plane':
      return <Plane className={className} aria-hidden="true" />;
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'MapPin':
      return <MapPin className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'FileText':
      return <FileText className={className} aria-hidden="true" />;
    case 'GraduationCap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'Compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'Headphones':
      return <Headphones className={className} aria-hidden="true" />;
  }
}

export function DisclaimerStrip({
  text = RESERVATION_DISCLAIMER,
  className,
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-2 rounded-xl bg-warning-bg px-3.5 py-2.5 text-[13px] leading-5 font-medium text-warning border border-amber-200/80',
        className
      )}
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('rounded-xl bg-slate-200/70', className)}
    />
  );
}
