import { ShieldCheck } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { GlassCard } from '@/components/ui';
import { GentleSupportCard } from '@/features/mood/components/GentleSupportCard';
import { MoodForm } from '@/features/mood/components/MoodForm';
import { MoodGraphCard } from '@/features/mood/components/MoodGraphCard';
import { MoodHistoryList } from '@/features/mood/components/MoodHistoryList';
import {
  clearAllMoodEntries,
  deleteMoodEntry,
  listMoodEntries,
  saveMoodEntry,
  serializeMoodExport,
} from '@/features/mood/lib/moodDb';
import type { MoodEntry, NewMoodEntryInput } from '@/features/mood/types';
import { shouldSuggestSupport } from '@/features/mood/utils/moodStats';
import { useToastStore } from '@/store/useToastStore';

export function MoodPage() {
  const { t } = useTranslation();
  const showToast = useToastStore((state) => state.showToast);
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const reloadEntries = useCallback(async () => {
    const list = await listMoodEntries();
    setEntries(list);
  }, []);

  useEffect(() => {
    void reloadEntries();
  }, [reloadEntries]);

  const handleSave = async (input: NewMoodEntryInput) => {
    setIsSaving(true);
    try {
      await saveMoodEntry(input);
      await reloadEntries();
      showToast(t('mood.form.savedToast'), 'success');
    } finally {
      setIsSaving(false);
    }
  };

  const handleExport = () => {
    const json = serializeMoodExport(entries);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sahayasetu-mood-checkins.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast(t('mood.history.exportedToast'), 'success');
  };

  const handleDeleteOne = async (id: string) => {
    await deleteMoodEntry(id);
    await reloadEntries();
  };

  const handleDeleteAll = async () => {
    await clearAllMoodEntries();
    setEntries([]);
    showToast(t('mood.history.deletedAllToast'), 'info');
  };

  const showGentleSupport = shouldSuggestSupport(entries);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{t('mood.title')}</h1>
        <p className="text-base text-ink-muted">{t('mood.subtitle')}</p>
      </header>

      <GlassCard
        padding="sm"
        className="flex items-start gap-2.5 border-success/30 text-sm text-ink"
      >
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
        <span>{t('mood.privacyBanner')}</span>
      </GlassCard>

      {showGentleSupport ? <GentleSupportCard /> : null}

      <MoodForm onSave={handleSave} isSaving={isSaving} />

      <MoodGraphCard entries={entries} />

      <MoodHistoryList
        entries={entries}
        onExport={handleExport}
        onDeleteOne={handleDeleteOne}
        onDeleteAll={handleDeleteAll}
      />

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
