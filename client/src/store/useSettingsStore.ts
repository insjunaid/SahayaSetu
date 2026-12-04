import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { detectInitialLanguage, type SupportedLanguage } from '@/i18n';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ReducedMotionPreference = 'system' | 'reduce' | 'no-preference';

interface SettingsState {
  theme: ThemePreference;
  language: SupportedLanguage;
  reducedMotion: ReducedMotionPreference;
  setTheme: (theme: ThemePreference) => void;
  setLanguage: (language: SupportedLanguage) => void;
  setReducedMotion: (reducedMotion: ReducedMotionPreference) => void;
  resetSettings: () => void;
}

const DEFAULT_SETTINGS = {
  theme: 'system' as ThemePreference,
  language: detectInitialLanguage(),
  reducedMotion: 'system' as ReducedMotionPreference,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setTheme: (theme) => {
        set({ theme });
      },
      setLanguage: (language) => {
        set({ language });
      },
      setReducedMotion: (reducedMotion) => {
        set({ reducedMotion });
      },
      resetSettings: () => {
        set({ ...DEFAULT_SETTINGS, language: 'en' });
      },
    }),
    {
      name: 'sahayasetu:settings',
    },
  ),
);
