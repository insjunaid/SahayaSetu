import { HardDrive, Lock, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { GlassCard } from '@/components/ui';

const PRIVACY_POINTS = [
  { key: 'noAccount', icon: Lock },
  { key: 'onDevice', icon: HardDrive },
  { key: 'minimization', icon: ShieldCheck },
] as const;

export function PrivacyPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">
          {t('settings.privacy.title')}
        </h1>
        <p className="text-base text-ink-muted">{t('settings.privacy.subtitle')}</p>
      </header>

      <div className="space-y-4">
        {PRIVACY_POINTS.map(({ key, icon: Icon }) => (
          <GlassCard key={key} className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-button bg-success/15 text-success">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-ink">
                {t(`settings.privacy.points.${key}Title`)}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {t(`settings.privacy.points.${key}Body`)}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/settings"
          className="inline-flex min-h-[44px] items-center rounded-button bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary-hover"
        >
          {t('settings.privacy.manageCta')}
        </Link>
        <p className="text-xs text-ink-muted">{t('common.disclaimer')}</p>
      </div>
    </div>
  );
}
