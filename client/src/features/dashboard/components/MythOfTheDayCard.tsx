import { pickDailyQuoteIndex, pickLocalizedText } from '@sahayasetu/shared';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge, FlipCard } from '@/components/ui';
import { useMythsQuery } from '@/features/learn/api/useMythsQuery';

interface MythOfTheDayCardProps {
  className?: string;
}

export function MythOfTheDayCard({ className }: MythOfTheDayCardProps) {
  const { t, i18n } = useTranslation();
  const { data: myths } = useMythsQuery();
  const [flipped, setFlipped] = useState(false);

  const index = pickDailyQuoteIndex(myths.length);
  const item = myths[index] ?? myths[0];

  if (!item) {
    return null;
  }

  const mythText = pickLocalizedText(item.myth, i18n.language);
  const factText = pickLocalizedText(item.fact, i18n.language);

  return (
    <FlipCard
      className={className}
      flipped={flipped}
      onToggle={() => {
        setFlipped((prev) => !prev);
      }}
      frontBadge={<Badge variant="stale">{t('learn.mythOfTheDay.label')}</Badge>}
      backBadge={<Badge variant="verified">{t('learn.myths.factBadge')}</Badge>}
      toggleLabel={flipped ? t('learn.myths.flipToMyth') : t('learn.myths.flipToFact')}
      frontContent={<p className="font-heading text-base font-semibold text-ink">{mythText}</p>}
      backContent={<p className="text-sm leading-relaxed text-ink">{factText}</p>}
      footer={
        <Link
          to="/learn/myths"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          <span>{t('learn.mythOfTheDay.exploreAll')}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      }
    />
  );
}
