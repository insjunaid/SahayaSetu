import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import hi from './hi.json';
import kn from './kn.json';

export const SUPPORTED_LANGUAGES = ['en', 'hi', 'kn'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export function isSupportedLanguage(value: string): value is SupportedLanguage {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

export function detectInitialLanguage(): SupportedLanguage {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem('sahayasetu:settings');
      if (raw) {
        const parsed = JSON.parse(raw) as { state?: { language?: string } };
        const stored = parsed.state?.language;
        if (stored && isSupportedLanguage(stored)) {
          return stored;
        }
      }
    } catch {
      // Ignore malformed localStorage state and fall back to navigator detection.
    }
    const navLang = window.navigator.language.slice(0, 2).toLowerCase();
    if (isSupportedLanguage(navLang)) {
      return navLang;
    }
  }
  return 'en';
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    kn: { translation: kn },
  },
  lng: detectInitialLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
