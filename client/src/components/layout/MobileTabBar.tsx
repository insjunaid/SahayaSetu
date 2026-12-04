import { BookOpen, Home, PhoneCall, Smile, Wind } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/cn';

const MOBILE_TABS = [
  { to: '/', labelKey: 'common.nav.home', icon: Home, end: true },
  { to: '/helplines', labelKey: 'common.nav.helplines', icon: PhoneCall, end: false },
  { to: '/breathe', labelKey: 'common.nav.breathe', icon: Wind, end: false },
  { to: '/mood', labelKey: 'common.nav.mood', icon: Smile, end: false },
  { to: '/learn/myths', labelKey: 'common.nav.learn', icon: BookOpen, end: false },
] as const;

export function MobileTabBar() {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('common.nav.mobileAria')}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border-glass bg-surface-solid/95 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-content grid-cols-5">
        {MOBILE_TABS.map(({ to, labelKey, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors',
                isActive ? 'text-primary' : 'text-ink-muted hover:text-ink',
              )
            }
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="truncate">{t(labelKey)}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
