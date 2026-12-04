import type { ReactNode } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { cn } from '@/lib/cn';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, icon, actions, className }: EmptyStateProps) {
  return (
    <GlassCard className={cn('mx-auto max-w-xl text-center', className)}>
      {icon ? <div className="mx-auto mb-3 flex justify-center text-primary">{icon}</div> : null}
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <p className="mt-2 text-sm text-ink-muted">{description}</p>
      {actions ? <div className="mt-5 flex flex-wrap justify-center gap-3">{actions}</div> : null}
    </GlassCard>
  );
}
