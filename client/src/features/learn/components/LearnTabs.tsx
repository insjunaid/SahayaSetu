import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/cn';

const LEARN_TABS = [
  { to: '/learn/myths', labelKey: 'learn.tabs.myths' },
  { to: '/learn/stories', labelKey: 'learn.tabs.stories' },
  { to: '/learn/support-a-friend', labelKey: 'learn.tabs.support' },
  { to: '/tips', labelKey: 'learn.tabs.tips' },
] as const;

export function LearnTabs() {
  const { t } = useTranslation();

  return (
    <nav aria-label={t('learn.tabsAria')} className="flex flex-wrap gap-2">
      {LEARN_TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            cn(
              'inline-flex min-h-[44px] items-center rounded-chip border px-4 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                : 'border-border-subtle bg-surface text-ink hover:bg-surface-elevated',
            )
          }
        >
          {t(tab.labelKey)}
        </NavLink>
      ))}
    </nav>
  );
}
