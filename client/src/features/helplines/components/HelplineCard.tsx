import {
  isHelplineStale,
  pickLocalizedText,
  verificationReportInputSchema,
  type HelplineDto,
} from '@sahayasetu/shared';
import { Check, Copy, ExternalLink, Flag, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, GlassCard, Modal } from '@/components/ui';
import { apiFetch } from '@/lib/api';
import { useToastStore } from '@/store/useToastStore';

interface HelplineCardProps {
  helpline: HelplineDto;
}

function formatVerifiedDate(dateIso: string, locale: string): string {
  const date = new Date(dateIso);
  if (Number.isNaN(date.getTime())) {
    return dateIso;
  }
  const resolvedLocale = locale === 'hi' ? 'hi-IN' : locale === 'kn' ? 'kn-IN' : 'en-IN';
  return new Intl.DateTimeFormat(resolvedLocale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function HelplineCard({ helpline }: HelplineCardProps) {
  const { t, i18n } = useTranslation();
  const showToast = useToastStore((state) => state.showToast);
  const [copied, setCopied] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportSending, setReportSending] = useState(false);

  const name = pickLocalizedText(helpline.name, i18n.language);
  const description = pickLocalizedText(helpline.description, i18n.language);
  const verifiedDate = formatVerifiedDate(helpline.lastVerifiedAt, i18n.language);
  const stale = isHelplineStale(helpline.lastVerifiedAt);

  const coverageLabel = helpline.states.includes('ALL')
    ? t('helplines.allIndia')
    : helpline.states.join(', ');

  const languageLabels = helpline.languages
    .map((code) => t(`helplines.languageNames.${code}`, { defaultValue: code.toUpperCase() }))
    .join(', ');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(helpline.phonePrimary);
      setCopied(true);
      showToast(t('helplines.copiedToast', { number: helpline.phonePrimary }), 'success');
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      showToast(t('helplines.copyFailedToast', { number: helpline.phonePrimary }), 'warning');
    }
  };

  const handleReportSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReportError(null);
    const parsed = verificationReportInputSchema.safeParse({
      helplineId: helpline.id,
      reason: reportReason,
    });
    if (!parsed.success) {
      setReportError(parsed.error.issues[0]?.message ?? t('helplines.reportFailedToast'));
      return;
    }

    setReportSending(true);
    try {
      await apiFetch('/reports', {
        method: 'POST',
        body: JSON.stringify(parsed.data),
      });
      setReportOpen(false);
      setReportReason('');
      showToast(t('helplines.reportSentToast'), 'success');
    } catch {
      setReportError(t('helplines.reportFailedToast'));
    } finally {
      setReportSending(false);
    }
  };

  return (
    <GlassCard interactive className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="info">{t(`helplines.categories.${helpline.category}`)}</Badge>
          {helpline.is24x7 ? (
            <Badge variant="alwaysOpen">{t('helplines.alwaysOpen')}</Badge>
          ) : helpline.hoursText ? (
            <Badge variant="default">{helpline.hoursText}</Badge>
          ) : null}
          {helpline.status === 'NEEDS_REVIEW' ? (
            <Badge variant="stale">{t('helplines.needsReviewBadge')}</Badge>
          ) : (
            <Badge variant="verified">{t('helplines.verifiedLabel', { date: verifiedDate })}</Badge>
          )}
          {stale ? <Badge variant="stale">{t('helplines.staleBadge')}</Badge> : null}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-ink">{name}</h2>
          <p className="mt-1 text-sm text-ink-muted">{description}</p>
        </div>

        <div className="rounded-button border border-border-subtle bg-surface-elevated/70 px-3.5 py-2.5">
          <div className="font-heading text-xl font-bold tracking-wide text-ink">
            {helpline.phonePrimary}
          </div>
          {helpline.phoneAlt.length > 0 ? (
            <div className="mt-0.5 text-xs text-ink-muted">
              {t('helplines.altNumber', { number: helpline.phoneAlt.join(', ') })}
            </div>
          ) : null}
        </div>

        <dl className="grid grid-cols-1 gap-1.5 text-xs text-ink-muted sm:grid-cols-2">
          <div>
            <dt className="inline font-medium text-ink">{t('helplines.statesLabel')}: </dt>
            <dd className="inline">{coverageLabel}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-ink">{t('helplines.languagesLabel')}: </dt>
            <dd className="inline">{languageLabels}</dd>
          </div>
        </dl>
      </div>

      <div className="space-y-3 border-t border-border-subtle pt-3">
        <div className="flex flex-wrap gap-2">
          <a
            href={`tel:${helpline.phonePrimary.replace(/[^0-9+]/g, '')}`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-button bg-success px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('helplines.call', { number: helpline.phonePrimary })}</span>
          </a>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              void handleCopy();
            }}
            aria-label={`${t('helplines.copy')} ${helpline.phonePrimary}`}
          >
            {copied ? (
              <Check className="h-4 w-4 text-success" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{t('helplines.copy')}</span>
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span>{t('helplines.operatedBy', { org: helpline.operatedBy })}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setReportError(null);
                setReportOpen(true);
              }}
              className="inline-flex items-center gap-1 font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('helplines.reportButton')}</span>
            </button>
            <a
              href={helpline.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
            >
              <span>{t('helplines.sourceLink')}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        {helpline.status === 'NEEDS_REVIEW' ? (
          <p className="text-xs text-ink-muted">
            {t('helplines.verifiedLabel', { date: verifiedDate })}
          </p>
        ) : null}
      </div>

      <Modal
        open={reportOpen}
        onClose={() => {
          setReportOpen(false);
        }}
        title={t('helplines.reportTitle')}
        description={t('helplines.reportSubtitle')}
      >
        <form
          onSubmit={(e) => {
            void handleReportSubmit(e);
          }}
          className="space-y-4"
          noValidate
        >
          <div className="space-y-1.5">
            <label
              htmlFor={`report-reason-${helpline.id}`}
              className="text-sm font-medium text-ink"
            >
              {t('helplines.reportReasonLabel')}
            </label>
            <textarea
              id={`report-reason-${helpline.id}`}
              rows={3}
              value={reportReason}
              onChange={(e) => {
                setReportReason(e.target.value);
              }}
              placeholder={t('helplines.reportReasonPlaceholder')}
              className="w-full rounded-button border border-border-subtle bg-surface p-2.5 text-sm text-ink"
            />
          </div>
          {reportError ? (
            <p
              role="alert"
              className="rounded-button border border-warning/40 bg-warning/10 px-3 py-2 text-sm text-ink"
            >
              {reportError}
            </p>
          ) : null}
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setReportOpen(false);
              }}
            >
              {t('common.close')}
            </Button>
            <Button type="submit" variant="primary" disabled={reportSending}>
              {t('helplines.reportSubmit')}
            </Button>
          </div>
        </form>
      </Modal>
    </GlassCard>
  );
}
