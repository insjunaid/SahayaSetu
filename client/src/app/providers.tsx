import { useEffect, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { queryClient } from '@/lib/queryClient';
import { useSettingsStore } from '@/store/useSettingsStore';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const { i18n } = useTranslation();
  const language = useSettingsStore((state) => state.language);
  const theme = useSettingsStore((state) => state.theme);
  const reducedMotion = useSettingsStore((state) => state.reducedMotion);

  useEffect(() => {
    document.documentElement.lang = language;
    if (i18n.language !== language) {
      void i18n.changeLanguage(language);
    }
  }, [i18n, language]);

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null;

    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && Boolean(mediaQuery?.matches));
      root.classList.toggle('dark', isDark);
    };

    applyTheme();
    if (theme === 'system' && mediaQuery) {
      mediaQuery.addEventListener('change', applyTheme);
      return () => {
        mediaQuery.removeEventListener('change', applyTheme);
      };
    }
    return undefined;
  }, [theme]);

  const motionConfigMode =
    reducedMotion === 'reduce' ? 'always' : reducedMotion === 'no-preference' ? 'never' : 'user';

  return (
    <MotionConfig reducedMotion={motionConfigMode}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </MotionConfig>
  );
}
