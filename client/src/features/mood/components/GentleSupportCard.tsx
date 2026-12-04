import { TELE_MANAS_NUMBER } from '@sahayasetu/shared';
import { HeartHandshake, Phone, Wind } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { GlassCard } from '@/components/ui';

export function GentleSupportCard() {
  const { t } = useTranslation();

  return (
    <GlassCard
      className="border-primary/35 bg-gradient-to-br from-surface-elevated via-surface to-surface-elevated"
      role="region"
      aria-label={t('mood.supportCard.title')}
    >
      <div className="flex items-start gap-3">
        <HeartHandshake className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
        <div className="space-y-3">
          <div>
            <h2 className="text-lg font-semibold text-ink">{t('mood.supportCard.title')}</h2>
            <p className="mt-1 text-sm text-ink-muted">{t('mood.supportCard.body')}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`tel:${TELE_MANAS_NUMBER}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-button bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{t('sos.callTeleManas')}</span>
            </a>
            <Link
              to="/helplines"
              className="inline-flex min-h-[44px] items-center rounded-button border border-border-subtle bg-surface-elevated px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              {t('mood.supportCard.helplinesLink')}
            </Link>
            <Link
              to="/breathe"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-button border border-border-subtle bg-surface-elevated px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              <Wind className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{t('mood.supportCard.breatheLink')}</span>
            </Link>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
