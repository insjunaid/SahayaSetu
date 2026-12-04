import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import type { ReactNode } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAppReducedMotion } from '@/hooks/useAppReducedMotion';
import { cn } from '@/lib/cn';

export interface FlipCardProps {
  flipped: boolean;
  onToggle: () => void;
  frontBadge: ReactNode;
  backBadge: ReactNode;
  frontContent: ReactNode;
  backContent: ReactNode;
  toggleLabel: string;
  footer?: ReactNode;
  className?: string;
}

export function FlipCard({
  flipped,
  onToggle,
  frontBadge,
  backBadge,
  frontContent,
  backContent,
  toggleLabel,
  footer,
  className,
}: FlipCardProps) {
  const reducedMotion = useAppReducedMotion();

  return (
    <GlassCard interactive className={cn('flex h-full flex-col justify-between gap-4', className)}>
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={flipped}
        className="flex flex-1 flex-col items-start gap-3 rounded-button text-left focus-visible:outline-none"
      >
        <div className="flex w-full items-center justify-between gap-2">
          {flipped ? backBadge : frontBadge}
          <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{toggleLabel}</span>
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={flipped ? 'fact' : 'myth'}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: -12 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, rotateX: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: 12 }}
            transition={{ duration: reducedMotion ? 0.12 : 0.2, ease: 'easeOut' }}
            className="w-full"
          >
            {flipped ? backContent : frontContent}
          </motion.div>
        </AnimatePresence>
      </button>

      {footer ? <div className="border-t border-border-subtle pt-3">{footer}</div> : null}
    </GlassCard>
  );
}
