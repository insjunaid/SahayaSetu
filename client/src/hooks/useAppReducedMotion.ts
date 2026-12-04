import { useReducedMotion } from 'framer-motion';
import { useSettingsStore } from '@/store/useSettingsStore';

export function useAppReducedMotion(): boolean {
  const systemPrefersReduced = useReducedMotion() ?? false;
  const preference = useSettingsStore((state) => state.reducedMotion);

  if (preference === 'reduce') {
    return true;
  }
  if (preference === 'no-preference') {
    return false;
  }
  return systemPrefersReduced;
}
