import { useId, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Chip, GlassCard } from '@/components/ui';
import {
  MOOD_OPTIONS,
  MOOD_TAGS,
  type MoodLevel,
  type MoodTag,
  type NewMoodEntryInput,
} from '@/features/mood/types';
import { cn } from '@/lib/cn';

interface MoodFormProps {
  onSave: (entry: NewMoodEntryInput) => Promise<void>;
  isSaving?: boolean;
}

export function MoodForm({ onSave, isSaving = false }: MoodFormProps) {
  const { t } = useTranslation();
  const noteId = useId();
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [selectedTags, setSelectedTags] = useState<MoodTag[]>([]);
  const [note, setNote] = useState('');

  const toggleTag = (tag: MoodTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedMood) {
      return;
    }
    await onSave({
      mood: selectedMood,
      tags: selectedTags,
      note,
    });
    setSelectedMood(null);
    setSelectedTags([]);
    setNote('');
  };

  return (
    <GlassCard>
      <form
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
        className="space-y-5"
      >
        <fieldset className="space-y-3">
          <legend className="font-heading text-lg font-semibold text-ink">
            {t('mood.form.prompt')}
          </legend>
          <div className="grid grid-cols-5 gap-2">
            {MOOD_OPTIONS.map(({ level, emoji }) => {
              const active = selectedMood === level;
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedMood(level);
                  }}
                  className={cn(
                    'flex min-h-[72px] flex-col items-center justify-center gap-1 rounded-button border px-1 py-2 text-center transition-all',
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border-subtle bg-surface-elevated/70 text-ink hover:bg-surface-elevated',
                  )}
                >
                  <span className="text-2xl" aria-hidden="true">
                    {emoji}
                  </span>
                  <span className="text-[11px] font-medium leading-tight sm:text-xs">
                    {t(`mood.levels.${String(level)}`)}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-2">
          <div className="text-xs font-medium text-ink-muted">{t('mood.form.tagsLabel')}</div>
          <div className="flex flex-wrap gap-2">
            {MOOD_TAGS.map((tag) => (
              <Chip
                key={tag}
                selected={selectedTags.includes(tag)}
                onClick={() => {
                  toggleTag(tag);
                }}
              >
                {t(`mood.tags.${tag}`)}
              </Chip>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={noteId} className="block text-xs font-medium text-ink-muted">
            {t('mood.form.noteLabel')}
          </label>
          <textarea
            id={noteId}
            rows={2}
            maxLength={300}
            value={note}
            onChange={(event) => {
              setNote(event.target.value);
            }}
            placeholder={t('mood.form.notePlaceholder')}
            className="w-full rounded-button border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-primary"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {!selectedMood ? (
            <p className="text-xs text-ink-muted">{t('mood.form.selectMoodHint')}</p>
          ) : (
            <span />
          )}
          <Button type="submit" variant="primary" disabled={!selectedMood || isSaving}>
            {t('mood.form.save')}
          </Button>
        </div>
      </form>
    </GlassCard>
  );
}
