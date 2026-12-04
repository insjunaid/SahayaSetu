import { pickLocalizedText } from '@sahayasetu/shared';
import { Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GlassCard } from '@/components/ui';
import { useDailyQuoteQuery } from '@/features/learn/api/useDailyQuoteQuery';

interface DailyQuoteCardProps {
  className?: string;
}

export function DailyQuoteCard({ className }: DailyQuoteCardProps) {
  const { t, i18n } = useTranslation();
  const { data: quote } = useDailyQuoteQuery();
  const text = pickLocalizedText(quote.text, i18n.language);

  return (
    <GlassCard className={className}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-button bg-primary/15 text-primary">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <div className="text-xs font-medium uppercase tracking-wide text-ink-muted">
            {t('learn.dailyQuote.label')}
          </div>
          <blockquote className="font-heading text-base font-semibold leading-relaxed text-ink sm:text-lg">
            “{text}”
          </blockquote>
          {quote.author ? <p className="text-xs text-ink-muted">— {quote.author}</p> : null}
        </div>
      </div>
    </GlassCard>
  );
}
