export type BreathingPresetId = 'calm-4-6' | 'box-4-4-4-4' | '4-7-8';
export type BreathingPhaseKind = 'inhale' | 'holdIn' | 'exhale' | 'holdOut';

export interface BreathingStep {
  phase: BreathingPhaseKind;
  durationSec: number;
}

export interface BreathingPreset {
  id: BreathingPresetId;
  steps: readonly BreathingStep[];
  cycleDurationSec: number;
}

function createPreset(id: BreathingPresetId, steps: readonly BreathingStep[]): BreathingPreset {
  const cycleDurationSec = steps.reduce((sum, step) => sum + step.durationSec, 0);
  return { id, steps, cycleDurationSec };
}

export const BREATHING_PRESETS: readonly BreathingPreset[] = [
  createPreset('calm-4-6', [
    { phase: 'inhale', durationSec: 4 },
    { phase: 'exhale', durationSec: 6 },
  ]),
  createPreset('box-4-4-4-4', [
    { phase: 'inhale', durationSec: 4 },
    { phase: 'holdIn', durationSec: 4 },
    { phase: 'exhale', durationSec: 4 },
    { phase: 'holdOut', durationSec: 4 },
  ]),
  createPreset('4-7-8', [
    { phase: 'inhale', durationSec: 4 },
    { phase: 'holdIn', durationSec: 7 },
    { phase: 'exhale', durationSec: 8 },
  ]),
];

const FALLBACK_PRESET: BreathingPreset = createPreset('calm-4-6', [
  { phase: 'inhale', durationSec: 4 },
  { phase: 'exhale', durationSec: 6 },
]);

export function getBreathingPreset(id: BreathingPresetId): BreathingPreset {
  return BREATHING_PRESETS.find((preset) => preset.id === id) ?? FALLBACK_PRESET;
}

export interface BreathingSnapshot {
  phase: BreathingPhaseKind;
  phaseDurationSec: number;
  secondsRemaining: number;
  phaseProgress: number;
  completedCycles: number;
}

export function getBreathingSnapshot(
  preset: BreathingPreset,
  elapsedSec: number,
): BreathingSnapshot {
  const safeElapsed = Math.max(0, elapsedSec);
  const completedCycles = Math.floor(safeElapsed / preset.cycleDurationSec);
  let remainder = safeElapsed % preset.cycleDurationSec;

  for (const step of preset.steps) {
    if (remainder < step.durationSec) {
      return {
        phase: step.phase,
        phaseDurationSec: step.durationSec,
        secondsRemaining: Math.max(1, step.durationSec - remainder),
        phaseProgress: Math.min(1, Math.max(0, (remainder + 1) / step.durationSec)),
        completedCycles,
      };
    }
    remainder -= step.durationSec;
  }

  const first = preset.steps[0] ?? { phase: 'inhale' as const, durationSec: 4 };
  return {
    phase: first.phase,
    phaseDurationSec: first.durationSec,
    secondsRemaining: first.durationSec,
    phaseProgress: 0,
    completedCycles,
  };
}
