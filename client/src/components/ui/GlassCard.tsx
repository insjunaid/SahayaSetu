import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING_CLASSES = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
} as const;

export function GlassCard({
  children,
  interactive = false,
  padding = 'md',
  className,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-surface rounded-card',
        PADDING_CLASSES[padding],
        interactive &&
          'transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover motion-reduce:hover:translate-y-0',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
