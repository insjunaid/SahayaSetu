import { pickLocalizedText, type HelplineDto } from '@sahayasetu/shared';
import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge, GlassCard } from '@/components/ui';
import {
  getFallbackHelplines,
  useHelplinesQuery,
} from '@/features/helplines/api/useHelplinesQuery';
import { cn } from '@/lib/cn';

const QUICK_SLUGS = ['tele-manas', 'kiran', 'emergency-112'] as const;

interface QuickHelplinesProps {
  className?: string;
}

export function QuickHelplines({ className }: QuickHelplinesProps) {
  const { t, i18n } = useTranslation();
  const { data } = useHelplinesQuery();

  const fallbackBySlug = new Map(getFallbackHelplines().map((item) => [item.slug, item]));
  const liveBySlug = new Map(data.helplines.map((item) => [item.slug, item]));

  const items: HelplineDto[] = QUICK_SLUGS.map(
    (slug) => liveBySlug.get(slug) ?? fallbackBySlug.get(slug),
  ).filter((item): item is HelplineDto => Boolean(item));

  return (
    <GlassCard className={cn('space-y-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-ink">{t('helplines.quick.title')}</h2>
          <p className="text-sm text-ink-muted">{t('helplines.quick.subtitle')}</p>
        </div>
        <Link
          to="/helplines"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          <span>{t('helplines.quick.viewAll')}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((helpline) => {
          const isSos = helpline.slug === 'emergency-112';
          const name = pickLocalizedText(helpline.name, i18n.language);

          return (
            <div
              key={helpline.id}
              className="flex flex-col justify-between gap-3 rounded-button border border-border-subtle bg-surface-elevated/70 p-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">{name}</span>
                  {helpline.is24x7 ? (
                    <Badge variant="alwaysOpen">{t('helplines.alwaysOpen')}</Badge>
                  ) : null}
                </div>
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span>{t('helplines.verifiedLabel', { date: helpline.lastVerifiedAt })}</span>
                  <a
                    href={helpline.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                    aria-label={`${name} ${t('helplines.sourceLink')}`}
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <a
                href={`tel:${helpline.phonePrimary.replace(/[^0-9+]/g, '')}`}
                className={cn(
                  'inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-button px-4 py-2.5 font-heading text-base font-bold shadow-sm transition-colors',
                  isSos
                    ? 'bg-sos text-sos-foreground hover:bg-sos-hover'
                    : 'bg-primary text-primary-foreground hover:bg-primary-hover',
                )}
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{helpline.phonePrimary}</span>
              </a>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
