import { EMERGENCY_NUMBER, TELE_MANAS_NUMBER } from '@sahayasetu/shared';
import { CheckCircle2, HeartHandshake, Phone, ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { GlassCard } from '@/components/ui';

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{t('settings.about.title')}</h1>
        <p className="text-base text-ink-muted">{t('settings.about.subtitle')}</p>
      </header>

      <GlassCard className="space-y-3">
        <div className="flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-ink">{t('settings.about.missionTitle')}</h2>
        </div>
        <p className="text-sm leading-relaxed text-ink-muted">{t('settings.about.missionBody')}</p>
      </GlassCard>

      <GlassCard className="space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-ink">
            {t('settings.about.verificationTitle')}
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-ink-muted">
          {t('settings.about.verificationBody')}
        </p>
      </GlassCard>

      <GlassCard className="space-y-3 border-sos/30 bg-sos/5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-sos" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-ink">{t('settings.about.disclaimerTitle')}</h2>
        </div>
        <p className="text-sm leading-relaxed text-ink">{t('settings.about.disclaimerBody')}</p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <a
            href={`tel:${EMERGENCY_NUMBER}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-button bg-sos px-4 py-2 text-sm font-semibold text-sos-foreground hover:bg-sos-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{t('sos.call112')}</span>
          </a>
          <a
            href={`tel:${TELE_MANAS_NUMBER}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-button bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{t('sos.callTeleManas')}</span>
          </a>
          <Link
            to="/helplines"
            className="inline-flex min-h-[44px] items-center rounded-button border border-border-subtle bg-surface-elevated px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
          >
            {t('sos.allHelplinesLink')}
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
