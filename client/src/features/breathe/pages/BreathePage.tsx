import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button, Chip, GlassCard, Toggle } from '@/components/ui';
import { BreathingCircle } from '@/features/breathe/components/BreathingCircle';
import {
  BREATHING_PRESETS,
  getBreathingPreset,
  getBreathingSnapshot,
  type BreathingPresetId,
} from '@/features/breathe/utils/breathingPresets';
import { useAppReducedMotion } from '@/hooks/useAppReducedMotion';

export function BreathePage() {
  const { t } = useTranslation();
  const reducedMotion = useAppReducedMotion();
  const [presetId, setPresetId] = useState<BreathingPresetId>('calm-4-6');
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [hapticEnabled, setHapticEnabled] = useState(false);

  const preset = getBreathingPreset(presetId);
  const hasStarted = isRunning || elapsedSec > 0;
  const snapshot = getBreathingSnapshot(preset, elapsedSec);
  const currentPhase = hasStarted ? snapshot.phase : 'ready';

  const lastPhaseRef = useRef<string>('ready');
  const supportsVibrate =
    typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }
    const interval = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [isRunning]);

  useEffect(() => {
    if (hapticEnabled && supportsVibrate && isRunning && lastPhaseRef.current !== currentPhase) {
      navigator.vibrate(25);
    }
    lastPhaseRef.current = currentPhase;
  }, [currentPhase, hapticEnabled, isRunning, supportsVibrate]);

  const handleSelectPreset = (nextId: BreathingPresetId) => {
    setPresetId(nextId);
    setIsRunning(false);
    setElapsedSec(0);
    lastPhaseRef.current = 'ready';
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSec(0);
    lastPhaseRef.current = 'ready';
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{t('breathe.title')}</h1>
        <p className="text-base text-ink-muted">{t('breathe.subtitle')}</p>
      </header>

      <GlassCard className="space-y-6 bg-gradient-to-br from-surface-elevated via-surface to-surface-elevated">
        <div className="space-y-2 text-center">
          <div className="text-xs font-medium uppercase tracking-wide text-ink-muted">
            {t('breathe.presetsLabel')}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {BREATHING_PRESETS.map((item) => (
              <Chip
                key={item.id}
                selected={presetId === item.id}
                onClick={() => {
                  handleSelectPreset(item.id);
                }}
              >
                {t(`breathe.presets.${item.id}.name`)}
              </Chip>
            ))}
          </div>
          <p className="text-xs text-ink-muted">{t(`breathe.presets.${presetId}.summary`)}</p>
        </div>

        <BreathingCircle
          isActive={isRunning}
          phase={currentPhase}
          phaseDurationSec={snapshot.phaseDurationSec}
          secondsRemaining={snapshot.secondsRemaining}
          phaseProgress={snapshot.phaseProgress}
          cyclesCompleted={snapshot.completedCycles}
          reducedMotion={reducedMotion}
        />

        <div className="flex flex-wrap justify-center gap-3">
          <Button
            variant="primary"
            size="lg"
            onClick={() => {
              setIsRunning((prev) => !prev);
            }}
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>{t('breathe.pause')}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>{elapsedSec > 0 ? t('breathe.resume') : t('breathe.start')}</span>
              </>
            )}
          </Button>
          <Button variant="secondary" size="lg" onClick={handleReset} disabled={!hasStarted}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t('breathe.reset')}</span>
          </Button>
        </div>

        <div className="border-t border-border-subtle pt-4">
          <Toggle
            checked={hapticEnabled}
            onChange={setHapticEnabled}
            disabled={!supportsVibrate}
            label={t('breathe.hapticLabel')}
            description={!supportsVibrate ? t('breathe.hapticUnsupported') : undefined}
          />
        </div>
      </GlassCard>

      <GlassCard padding="sm" className="space-y-2 text-center text-xs text-ink-muted">
        <p>{t('breathe.supportHint')}</p>
        <p className="font-medium text-ink">
          {t('common.disclaimer')}{' '}
          <Link to="/helplines" className="text-primary underline-offset-4 hover:underline">
            {t('sos.allHelplinesLink')}
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
