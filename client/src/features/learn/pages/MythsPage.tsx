import { pickLocalizedText } from '@sahayasetu/shared';
import { ExternalLink, Share2 } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, FlipCard } from '@/components/ui';
import { useMythsQuery } from '@/features/learn/api/useMythsQuery';
import { LearnTabs } from '@/features/learn/components/LearnTabs';
import { useToastStore } from '@/store/useToastStore';

export function MythsPage() {
  const { t, i18n } = useTranslation();
  const { data: myths } = useMythsQuery();
  const showToast = useToastStore((state) => state.showToast);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = async (mythText: string, factText: string) => {
    const shareText = `${t('learn.myths.mythBadge')}: ${mythText}\n${t('learn.myths.factBadge')}: ${factText}`;
    try {
      await navigator.clipboard.writeText(shareText);
      showToast(t('learn.myths.sharedToast'), 'success');
    } catch {
      showToast(t('learn.myths.shareFailedToast'), 'warning');
    }
  };

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <LearnTabs />
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{t('learn.myths.title')}</h1>
          <p className="max-w-2xl text-base text-ink-muted">{t('learn.myths.subtitle')}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {myths.map((item) => {
          const flipped = Boolean(flippedIds[item.id]);
          const mythText = pickLocalizedText(item.myth, i18n.language);
          const factText = pickLocalizedText(item.fact, i18n.language);

          return (
            <FlipCard
              key={item.id}
              flipped={flipped}
              onToggle={() => {
                toggleCard(item.id);
              }}
              frontBadge={<Badge variant="stale">{t('learn.myths.mythBadge')}</Badge>}
              backBadge={<Badge variant="verified">{t('learn.myths.factBadge')}</Badge>}
              toggleLabel={flipped ? t('learn.myths.flipToMyth') : t('learn.myths.flipToFact')}
              frontContent={
                <p className="font-heading text-lg font-semibold text-ink">{mythText}</p>
              }
              backContent={<p className="text-base leading-relaxed text-ink">{factText}</p>}
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      void handleShare(mythText, factText);
                    }}
                  >
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>{t('learn.myths.share')}</span>
                  </Button>
                  {item.sourceUrl ? (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline"
                    >
                      <span>{t('learn.myths.source')}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              }
            />
          );
        })}
      </div>

      <p className="text-center text-xs text-ink-muted">{t('common.disclaimer')}</p>
    </div>
  );
}
