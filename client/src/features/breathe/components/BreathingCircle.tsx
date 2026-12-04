import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { BreathingPhaseKind } from '@/features/breathe/utils/breathingPresets';

interface BreathingCircleProps {
  isActive: boolean;
  phase: BreathingPhaseKind | 'ready';
  phaseDurationSec: number;
  secondsRemaining: number;
  phaseProgress: number;
  cyclesCompleted: number;
  reducedMotion: boolean;
}

function getTargetScale(phase: BreathingPhaseKind | 'ready'): number {
  if (phase === 'inhale' || phase === 'holdIn') {
    return 1.45;
  }
  return 1;
}

export function BreathingCircle({
  isActive,
  phase,
  phaseDurationSec,
  secondsRemaining,
  phaseProgress,
  cyclesCompleted,
  reducedMotion,
}: BreathingCircleProps) {
  const { t } = useTranslation();

  const phaseLabel = t(`breathe.phases.${phase}`);
  const targetScale = getTargetScale(phase);
  const transitionDuration =
    phase === 'inhale' || phase === 'exhale' ? Math.max(0.4, phaseDurationSec) : 0.3;
  const progressPercent = Math.round(phaseProgress * 100);

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
        {!reducedMotion ? (
          <motion.div
            aria-hidden="true"
            animate={{
              scale: targetScale,
              opacity: phase === 'inhale' || phase === 'holdIn' ? 0.95 : 0.72,
            }}
            transition={{
              duration: isActive ? transitionDuration : 0.4,
              ease: 'easeInOut',
            }}
            className="absolute h-44 w-44 rounded-full bg-gradient-to-br from-primary/35 via-mint/45 to-sky/45 shadow-card-hover blur-[1px]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute h-44 w-44 rounded-full border-2 border-primary/40 bg-gradient-to-br from-primary/20 via-mint/25 to-sky/25"
          />
        )}

        <div className="glass-surface relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full px-4 text-center">
          <span className="font-heading text-base font-semibold text-ink">{phaseLabel}</span>
          {phase !== 'ready' ? (
            <span className="mt-1 font-heading text-2xl font-bold text-primary">
              {t('breathe.secondsLeft', { seconds: secondsRemaining })}
            </span>
          ) : null}
        </div>
      </div>

      {/* Screen-reader announcement only updates when phaseLabel changes */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {phaseLabel}
      </div>

      {reducedMotion ? (
        <div className="w-full max-w-xs space-y-2">
          <div
            role="progressbar"
            aria-label={t('breathe.progressAria')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={phase === 'ready' ? 0 : progressPercent}
            className="h-3 w-full overflow-hidden rounded-chip bg-border-subtle"
          >
            <div
              className="h-full rounded-chip bg-primary transition-[width] duration-300"
              style={{ width: `${String(phase === 'ready' ? 0 : progressPercent)}%` }}
            />
          </div>
          <p className="text-center text-sm font-medium text-ink">
            {phaseLabel}
            {phase !== 'ready'
              ? ` · ${t('breathe.secondsLeft', { seconds: secondsRemaining })}`
              : ''}
          </p>
        </div>
      ) : null}

      <p className="text-sm font-medium text-ink-muted">
        {t('breathe.cycles', { count: cyclesCompleted })}
      </p>
    </div>
  );
}
