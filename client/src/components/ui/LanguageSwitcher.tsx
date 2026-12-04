import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '@/i18n';
import { cn } from '@/lib/cn';
import { useSettingsStore } from '@/store/useSettingsStore';

interface LanguageSwitcherProps {
  variant?: 'compact' | 'segmented';
  className?: string;
}

const SHORT_LABELS: Record<SupportedLanguage, string> = {
  en: 'EN',
  hi: 'हि',
  kn: 'ಕ',
};

export function LanguageSwitcher({ variant = 'compact', className }: LanguageSwitcherProps) {
  const { t } = useTranslation();
  const language = useSettingsStore((state) => state.language);
  const setLanguage = useSettingsStore((state) => state.setLanguage);

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label={t('settings.language.aria')}
        className={cn(
          'inline-flex flex-wrap items-center gap-1 rounded-chip border border-border-subtle bg-surface p-1',
          className,
        )}
      >
        {SUPPORTED_LANGUAGES.map((code) => {
          const active = language === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => {
                setLanguage(code);
              }}
              aria-pressed={active}
              className={cn(
                'inline-flex min-h-[44px] items-center rounded-chip px-3.5 py-1.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-ink-muted hover:text-ink',
              )}
            >
              {t(`settings.language.${code}`)}
            </button>
          );
        })}
      </div>
    );
  }

  const currentIndex = SUPPORTED_LANGUAGES.indexOf(language);
  const nextLang = SUPPORTED_LANGUAGES[(currentIndex + 1) % SUPPORTED_LANGUAGES.length] ?? 'en';

  return (
    <button
      type="button"
      onClick={() => {
        setLanguage(nextLang);
      }}
      aria-label={`${t('settings.language.aria')} (${t(`settings.language.${language}`)})`}
      title={t(`settings.language.${language}`)}
      className={cn(
        'inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-button border border-border-subtle bg-surface px-2.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-elevated',
        className,
      )}
    >
      <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
      <span>{SHORT_LABELS[language]}</span>
    </button>
  );
}
