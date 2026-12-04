import { pickLocalizedText } from '@sahayasetu/shared';
import { AlertTriangle, BookOpen, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge, Button, GlassCard } from '@/components/ui';
import { useStoriesQuery } from '@/features/learn/api/useStoriesQuery';
import { LearnTabs } from '@/features/learn/components/LearnTabs';

export function StoriesPage() {
  const { t, i18n } = useTranslation();
  const { data: stories } = useStoriesQuery();
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <LearnTabs />
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-ink sm:text-3xl">
            {t('learn.stories.title')}
          </h1>
          <p className="max-w-2xl text-base text-ink-muted">{t('learn.stories.subtitle')}</p>
        </div>
      </header>

      <GlassCard padding="sm" className="flex items-start gap-2.5 text-sm text-ink-muted">
        <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <span>{t('learn.stories.compositeNote')}</span>
      </GlassCard>

      <div className="space-y-4">
        {stories.map((story) => {
          const title = pickLocalizedText(story.title, i18n.language);
          const body = pickLocalizedText(story.bodyMd, i18n.language);
          const isRevealed = !story.contentWarning || Boolean(revealedIds[story.id]);

          return (
            <GlassCard key={story.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-ink">{title}</h2>
                {story.contentWarning ? (
                  <Badge variant="stale">{t('learn.stories.contentWarningBadge')}</Badge>
                ) : null}
              </div>

              {story.contentWarning && !isRevealed ? (
                <div className="space-y-3 rounded-button border border-warning/30 bg-warning/10 p-4">
                  <div className="flex items-start gap-2 text-sm text-ink">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                      aria-hidden="true"
                    />
                    <p>{t('learn.stories.contentWarningPrompt')}</p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      toggleReveal(story.id);
                    }}
                    aria-expanded={false}
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>{t('learn.stories.revealStory')}</span>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-base leading-relaxed text-ink-muted">{body}</p>
                  {story.contentWarning ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        toggleReveal(story.id);
                      }}
                      aria-expanded={true}
                    >
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                      <span>{t('learn.stories.hideStory')}</span>
                    </Button>
                  ) : null}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2.5 text-xs text-ink-muted">
                <span>{t('learn.stories.reviewedBy', { reviewer: story.reviewedBy })}</span>
                {story.publishedAt ? <span>{story.publishedAt}</span> : null}
              </div>
            </GlassCard>
          );
        })}
      </div>

      <p className="text-center text-xs text-ink-muted">
        {t('common.disclaimer')}{' '}
        <Link
          to="/helplines"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {t('sos.allHelplinesLink')}
        </Link>
      </p>
    </div>
  );
}
