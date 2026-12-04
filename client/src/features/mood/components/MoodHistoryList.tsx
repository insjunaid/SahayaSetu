import { Download, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, GlassCard, Modal } from '@/components/ui';
import { MOOD_OPTIONS, type MoodEntry } from '@/features/mood/types';

interface MoodHistoryListProps {
  entries: readonly MoodEntry[];
  onExport: () => void;
  onDeleteOne: (id: string) => Promise<void>;
  onDeleteAll: () => Promise<void>;
}

export function MoodHistoryList({
  entries,
  onExport,
  onDeleteOne,
  onDeleteAll,
}: MoodHistoryListProps) {
  const { t, i18n } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const emojiByLevel = new Map(MOOD_OPTIONS.map((item) => [item.level, item.emoji]));
  const locale = i18n.language === 'hi' ? 'hi-IN' : i18n.language === 'kn' ? 'kn-IN' : 'en-IN';

  const formatDate = (isoDate: string) => {
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) {
      return isoDate;
    }
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(parsed);
  };

  return (
    <GlassCard className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">{t('mood.history.title')}</h2>
        {entries.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={onExport}>
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t('mood.history.export')}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setConfirmOpen(true);
              }}
              className="text-sos hover:bg-sos/10"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{t('mood.history.deleteAll')}</span>
            </Button>
          </div>
        ) : null}
      </div>

      {entries.length === 0 ? (
        <p className="text-sm text-ink-muted">{t('mood.history.empty')}</p>
      ) : (
        <ul className="space-y-3">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex items-start justify-between gap-3 rounded-button border border-border-subtle bg-surface-elevated/70 p-3.5"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    {emojiByLevel.get(entry.mood) ?? '🙂'}
                  </span>
                  <span className="font-medium text-ink">
                    {t(`mood.levels.${String(entry.mood)}`)}
                  </span>
                  <span className="text-xs text-ink-muted">· {formatDate(entry.date)}</span>
                </div>
                {entry.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <Badge key={tag} variant="default">
                        {t(`mood.tags.${tag}`)}
                      </Badge>
                    ))}
                  </div>
                ) : null}
                {entry.note ? <p className="text-sm text-ink-muted">{entry.note}</p> : null}
              </div>

              <button
                type="button"
                onClick={() => {
                  void onDeleteOne(entry.id);
                }}
                aria-label={t('mood.history.deleteEntryAria', { date: entry.date })}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-button text-ink-muted transition-colors hover:bg-surface hover:text-sos"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={confirmOpen}
        onClose={() => {
          setConfirmOpen(false);
        }}
        title={t('mood.history.deleteConfirmTitle')}
        description={t('mood.history.deleteConfirmBody')}
        variant="modal"
      >
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              setConfirmOpen(false);
            }}
          >
            {t('mood.history.cancel')}
          </Button>
          <Button
            variant="sos"
            onClick={() => {
              void onDeleteAll().then(() => {
                setConfirmOpen(false);
              });
            }}
          >
            {t('mood.history.confirmDeleteAll')}
          </Button>
        </div>
      </Modal>
    </GlassCard>
  );
}
