import { EMERGENCY_NUMBER, TELE_MANAS_NUMBER } from '@sahayasetu/shared';
import {
  AlertCircle,
  Ear,
  Eye,
  Heart,
  HeartHandshake,
  LockOpen,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { GlassCard } from '@/components/ui';
import { LearnTabs } from '@/features/learn/components/LearnTabs';
import { cn } from '@/lib/cn';

const SUPPORT_STEPS = [
  { key: 'notice', icon: Eye, urgent: false },
  { key: 'ask', icon: MessageCircle, urgent: false },
  { key: 'listen', icon: Ear, urgent: false },
  { key: 'thank', icon: Heart, urgent: false },
  { key: 'encourage', icon: HeartHandshake, urgent: false },
  { key: 'emergency', icon: ShieldAlert, urgent: true },
  { key: 'secrets', icon: LockOpen, urgent: true },
  { key: 'selfCare', icon: AlertCircle, urgent: false },
] as const;

export function SupportAFriendPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <LearnTabs />
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-ink sm:text-3xl">
            {t('learn.support.title')}
          </h1>
          <p className="max-w-2xl text-base text-ink-muted">{t('learn.support.subtitle')}</p>
        </div>
      </header>

      <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SUPPORT_STEPS.map(({ key, icon: Icon, urgent }, index) => (
          <li key={key}>
            <GlassCard
              className={cn('flex h-full items-start gap-3.5', urgent && 'border-sos/35 bg-sos/5')}
            >
              <div
                className={cn(
                  'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-button',
                  urgent ? 'bg-sos text-sos-foreground' : 'bg-primary/15 text-primary',
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {t('learn.support.stepLabel', { number: index + 1 })}
                </div>
                <h2 className="text-base font-semibold text-ink">
                  {t(`learn.support.steps.${key}.title`)}
                </h2>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {t(`learn.support.steps.${key}.body`)}
                </p>
              </div>
            </GlassCard>
          </li>
        ))}
      </ol>

      <GlassCard className="space-y-3 border-primary/30">
        <h2 className="text-lg font-semibold text-ink">{t('learn.support.quickHelpTitle')}</h2>
        <p className="text-sm text-ink-muted">{t('learn.support.quickHelpBody')}</p>
        <div className="flex flex-wrap gap-2.5">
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

      <p className="text-center text-xs text-ink-muted">{t('common.disclaimer')}</p>
    </div>
  );
}
