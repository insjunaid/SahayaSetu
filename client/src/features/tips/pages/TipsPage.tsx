import { pickLocalizedText, tipCategorySchema, type TipCategory } from '@sahayasetu/shared';
import { LifeBuoy, PhoneCall, Wind } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import { Badge, Chip, GlassCard } from '@/components/ui';
import { LearnTabs } from '@/features/learn/components/LearnTabs';
import { useTipsQuery } from '@/features/tips/api/useTipsQuery';

const TIP_CATEGORIES: readonly TipCategory[] = ['EXAM_STRESS', 'SLEEP', 'ANXIETY', 'LONELINESS'];

export function TipsPage() {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: tips } = useTipsQuery();

  const rawCategory = searchParams.get('category');
  const parsedCategory = rawCategory ? tipCategorySchema.safeParse(rawCategory) : null;
  const activeCategory: TipCategory | 'ALL' = parsedCategory?.success ? parsedCategory.data : 'ALL';

  const visibleTips =
    activeCategory === 'ALL' ? tips : tips.filter((tip) => tip.category === activeCategory);

  const selectCategory = (category: TipCategory | 'ALL') => {
    if (category === 'ALL') {
      setSearchParams(new URLSearchParams(), { replace: true });
      return;
    }
    setSearchParams({ category }, { replace: true });
  };

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <LearnTabs />
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{t('tips.title')}</h1>
          <p className="max-w-2xl text-base text-ink-muted">{t('tips.subtitle')}</p>
        </div>
      </header>

      <div className="flex flex-wrap gap-2" role="group" aria-label={t('tips.title')}>
        <Chip
          selected={activeCategory === 'ALL'}
          onClick={() => {
            selectCategory('ALL');
          }}
        >
          {t('tips.allCategories')}
        </Chip>
        {TIP_CATEGORIES.map((category) => (
          <Chip
            key={category}
            selected={activeCategory === category}
            onClick={() => {
              selectCategory(category);
            }}
          >
            {t(`tips.categories.${category}`)}
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleTips.map((tip) => {
          const title = pickLocalizedText(tip.title, i18n.language);
          const body = pickLocalizedText(tip.bodyMd, i18n.language);
          const seekHelp = tip.whenToSeekHelp
            ? pickLocalizedText(tip.whenToSeekHelp, i18n.language)
            : null;

          return (
            <GlassCard
              key={tip.id}
              interactive
              className="flex h-full flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <Badge variant="info">{t(`tips.categories.${tip.category}`)}</Badge>
                <h2 className="text-lg font-semibold text-ink">{title}</h2>
                <p className="text-sm leading-relaxed text-ink-muted">{body}</p>
              </div>

              {seekHelp ? (
                <div className="rounded-button border border-primary/25 bg-primary/10 p-3.5 text-xs text-ink">
                  <div className="mb-1 flex items-center gap-1.5 font-semibold text-primary">
                    <LifeBuoy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t('tips.whenToSeekHelp')}</span>
                  </div>
                  <p className="text-ink-muted">{seekHelp}</p>
                </div>
              ) : null}
            </GlassCard>
          );
        })}
      </div>

      <GlassCard padding="sm" className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-ink-muted">{t('common.disclaimer')}</span>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/breathe"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            <Wind className="h-4 w-4" aria-hidden="true" />
            <span>{t('tips.tryBreathe')}</span>
          </Link>
          <Link
            to="/helplines"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>{t('tips.findHelpline')}</span>
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
