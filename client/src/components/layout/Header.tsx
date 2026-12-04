import { HeartHandshake, Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn } from '@/lib/cn';

const DESKTOP_LINKS = [
  { to: '/', labelKey: 'common.nav.home', end: true },
  { to: '/helplines', labelKey: 'common.nav.helplines', end: false },
  { to: '/breathe', labelKey: 'common.nav.breathe', end: false },
  { to: '/mood', labelKey: 'common.nav.mood', end: false },
  { to: '/tips', labelKey: 'common.nav.tips', end: false },
  { to: '/learn/myths', labelKey: 'common.nav.learn', end: false },
] as const;

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-30 border-b border-border-glass bg-surface backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-4">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 font-heading text-lg font-semibold text-ink"
        >
          <HeartHandshake className="h-6 w-6 text-primary" aria-hidden="true" />
          <span>{t('common.appName')}</span>
        </Link>

        <nav aria-label={t('common.nav.primaryAria')} className="hidden items-center gap-1 lg:flex">
          {DESKTOP_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'inline-flex min-h-[44px] items-center rounded-button px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-ink-muted hover:bg-surface-elevated hover:text-ink',
                )
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher variant="compact" />
          <ThemeToggle variant="compact" />
          <Link
            to="/settings"
            aria-label={t('common.nav.settings')}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-button border border-border-subtle bg-surface text-ink transition-colors hover:bg-surface-elevated"
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
