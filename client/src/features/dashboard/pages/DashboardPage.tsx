import { ArrowRight, BookOpen, HeartHandshake, PhoneCall, ShieldCheck, Smile } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge, GlassCard } from '@/components/ui';
import { BreatheShortcutCard } from '@/features/dashboard/components/BreatheShortcutCard';
import { MythOfTheDayCard } from '@/features/dashboard/components/MythOfTheDayCard';
import { QuickHelplines } from '@/features/helplines/components/QuickHelplines';
import { DailyQuoteCard } from '@/features/learn/components/DailyQuoteCard';
import { MoodGraphCard } from '@/features/mood/components/MoodGraphCard';
import { listMoodEntries } from '@/features/mood/lib/moodDb';
import type { MoodEntry } from '@/features/mood/types';

function getGreetingKey(hour: number): 'greetingMorning' | 'greetingAfternoon' | 'greetingEvening' {
  if (hour < 12) {
    return 'greetingMorning';
  }
  if (hour < 17) {
    return 'greetingAfternoon';
  }
  return 'greetingEvening';
}

export function DashboardPage() {
  const { t } = useTranslation();
  const [entries, setEntries] = useState<MoodEntry[]>([]);

  useEffect(() => {
    let active = true;
    void listMoodEntries()
      .then((list) => {
        if (active) {
          setEntries(list);
        }
      })
      .catch(() => {
        // IndexedDB may be unavailable in restricted contexts; keep empty timeline safely.
      });
    return () => {
      active = false;
    };
  }, []);

  const greetingKey = getGreetingKey(new Date().getHours());

  return (
    <div className="space-y-6">
      <GlassCard className="bg-gradient-to-br from-surface-elevated via-surface to-surface-elevated">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <Badge variant="verified">
              <ShieldCheck className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
              {t('dashboard.anonymousPill')}
            </Badge>
            <h1 className="text-2xl font-semibold text-ink sm:text-3xl">
              {t(`dashboard.${greetingKey}`)}
            </h1>
            <p className="max-w-2xl text-base text-ink-muted">{t('dashboard.subtitle')}</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/helplines"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-button bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{t('dashboard.findHelplineCta')}</span>
            </Link>
            <Link
              to="/mood"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-button border border-border-subtle bg-surface-elevated px-4 py-2.5 text-sm font-medium text-ink hover:bg-surface"
            >
              <Smile className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{t('dashboard.checkInMoodCta')}</span>
            </Link>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        <QuickHelplines className="md:col-span-2 lg:col-span-8" />
        <DailyQuoteCard className="lg:col-span-4" />

        <MoodGraphCard entries={entries} className="md:col-span-2 lg:col-span-7" />
        <BreatheShortcutCard className="lg:col-span-5" />

        <MythOfTheDayCard className="lg:col-span-6" />

        <GlassCard className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-ink">{t('dashboard.moreToolsTitle')}</h2>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <Link
              to="/tips"
              className="flex min-h-[48px] items-center justify-between rounded-button border border-border-subtle bg-surface-elevated/70 px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-surface-elevated"
            >
              <span>{t('learn.tabs.tips')}</span>
              <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </Link>
            <Link
              to="/learn/stories"
              className="flex min-h-[48px] items-center justify-between rounded-button border border-border-subtle bg-surface-elevated/70 px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-surface-elevated"
            >
              <span>{t('learn.tabs.stories')}</span>
              <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </Link>
            <Link
              to="/learn/support-a-friend"
              className="flex min-h-[48px] items-center justify-between rounded-button border border-border-subtle bg-surface-elevated/70 px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-surface-elevated"
            >
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{t('learn.tabs.support')}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
