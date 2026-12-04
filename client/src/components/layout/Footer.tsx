import { EMERGENCY_NUMBER } from '@sahayasetu/shared';
import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface/60 pb-20 lg:pb-6">
      <div className="mx-auto flex max-w-content flex-col gap-3 px-4 py-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-medium text-ink">{t('common.disclaimer')}</p>
          <p>
            <a
              href={`tel:${EMERGENCY_NUMBER}`}
              className="inline-flex items-center gap-1.5 font-semibold text-sos underline-offset-4 hover:underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('common.emergencyStrip')}</span>
            </a>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/about" className="inline-flex min-h-[44px] items-center hover:text-ink">
            {t('common.nav.about')}
          </Link>
          <Link to="/privacy" className="inline-flex min-h-[44px] items-center hover:text-ink">
            {t('common.nav.privacy')}
          </Link>
          <Link to="/settings" className="inline-flex min-h-[44px] items-center hover:text-ink">
            {t('common.nav.settings')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
