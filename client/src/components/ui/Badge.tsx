import { AlertTriangle, CheckCircle2, Clock, Info } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'default' | 'verified' | 'stale' | 'alwaysOpen' | 'info';

export interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'border-border-subtle bg-surface-elevated text-ink',
  verified: 'border-success/30 bg-success/10 text-success',
  stale: 'border-warning/30 bg-warning/10 text-warning',
  alwaysOpen: 'border-primary/30 bg-primary/10 text-primary',
  info: 'border-sky/40 bg-sky/15 text-ink',
};

const VARIANT_ICONS: Record<BadgeVariant, typeof Info | null> = {
  default: null,
  verified: CheckCircle2,
  stale: AlertTriangle,
  alwaysOpen: Clock,
  info: Info,
};

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  const Icon = VARIANT_ICONS[variant];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-chip border px-2.5 py-0.5 text-xs font-medium',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {Icon ? <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
      <span>{children}</span>
    </span>
  );
}
