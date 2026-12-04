import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSettingsStore, type ThemePreference } from '@/store/useSettingsStore';

interface ThemeToggleProps {
  variant?: 'compact' | 'segmented';
  className?: string;
}

const THEME_OPTIONS: readonly { value: ThemePreference; icon: typeof Sun }[] = [
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
  { value: 'system', icon: Monitor },
];

export function ThemeToggle({ variant = 'compact', className = '' }: ThemeToggleProps) {
  const { t } = useTranslation();
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label={t('settings.theme.label')}
        className={`inline-flex items-center gap-1 rounded-chip border border-border-subtle bg-surface p-1 ${className}`}
      >
        {THEME_OPTIONS.map(({ value, icon: Icon }) => {
          const active = theme === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => {
                setTheme(value);
              }}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-chip px-3 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{t(`settings.theme.${value}`)}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const nextTheme: ThemePreference =
    theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';

  const CurrentIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;

  return (
    <button
      type="button"
      onClick={() => {
        setTheme(nextTheme);
      }}
      aria-label={t('settings.theme.toggleAria', { mode: t(`settings.theme.${theme}`) })}
      title={t(`settings.theme.${theme}`)}
      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-button border border-border-subtle bg-surface px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-elevated ${className}`}
    >
      <CurrentIcon className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{t(`settings.theme.${theme}`)}</span>
    </button>
  );
}
