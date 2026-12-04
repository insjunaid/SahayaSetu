import { ArrowRight, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button, Chip, GlassCard, LanguageSwitcher, Modal, ThemeToggle } from '@/components/ui';
import { clearAllMoodEntries } from '@/features/mood/lib/moodDb';
import { useSettingsStore, type ReducedMotionPreference } from '@/store/useSettingsStore';
import { useToastStore } from '@/store/useToastStore';

const MOTION_OPTIONS: readonly ReducedMotionPreference[] = ['system', 'reduce', 'no-preference'];

export function SettingsPage() {
  const { t } = useTranslation();
  const reducedMotion = useSettingsStore((state) => state.reducedMotion);
  const setReducedMotion = useSettingsStore((state) => state.setReducedMotion);
  const resetSettings = useSettingsStore((state) => state.resetSettings);
  const showToast = useToastStore((state) => state.showToast);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleClearAllData = async () => {
    await clearAllMoodEntries();
    resetSettings();
    try {
      window.sessionStorage.clear();
    } catch {
      // Ignore storage access errors.
    }
    setConfirmOpen(false);
    showToast(t('settings.data.clearedToast'), 'info');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{t('settings.title')}</h1>
        <p className="text-base text-ink-muted">{t('settings.subtitle')}</p>
      </header>

      <GlassCard className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-base font-semibold text-ink">{t('settings.language.label')}</h2>
          <LanguageSwitcher variant="segmented" />
        </div>

        <div className="space-y-2 border-t border-border-subtle pt-5">
          <h2 className="text-base font-semibold text-ink">{t('settings.theme.label')}</h2>
          <ThemeToggle variant="segmented" />
        </div>

        <div className="space-y-2 border-t border-border-subtle pt-5">
          <h2 className="text-base font-semibold text-ink">{t('settings.motion.label')}</h2>
          <p className="text-xs text-ink-muted">{t('settings.motion.description')}</p>
          <div className="flex flex-wrap gap-2">
            {MOTION_OPTIONS.map((option) => (
              <Chip
                key={option}
                selected={reducedMotion === option}
                onClick={() => {
                  setReducedMotion(option);
                }}
              >
                {t(`settings.motion.${option}`)}
              </Chip>
            ))}
          </div>
        </div>
      </GlassCard>

      <GlassCard className="space-y-3 border-sos/25">
        <h2 className="text-base font-semibold text-ink">{t('settings.data.title')}</h2>
        <p className="text-sm text-ink-muted">{t('settings.data.description')}</p>
        <div>
          <Button
            variant="sos"
            size="sm"
            onClick={() => {
              setConfirmOpen(true);
            }}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>{t('settings.data.clearButton')}</span>
          </Button>
        </div>
      </GlassCard>

      <GlassCard className="space-y-3">
        <h2 className="text-base font-semibold text-ink">{t('settings.linksTitle')}</h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Link
            to="/about"
            className="flex min-h-[44px] items-center justify-between rounded-button border border-border-subtle bg-surface-elevated/70 px-4 py-2 text-sm font-medium text-ink hover:bg-surface-elevated"
          >
            <span>{t('common.nav.about')}</span>
            <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          </Link>
          <Link
            to="/privacy"
            className="flex min-h-[44px] items-center justify-between rounded-button border border-border-subtle bg-surface-elevated/70 px-4 py-2 text-sm font-medium text-ink hover:bg-surface-elevated"
          >
            <span>{t('common.nav.privacy')}</span>
            <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          </Link>
        </div>
      </GlassCard>

      <Modal
        open={confirmOpen}
        onClose={() => {
          setConfirmOpen(false);
        }}
        title={t('settings.data.confirmTitle')}
        description={t('settings.data.confirmBody')}
        variant="modal"
      >
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              setConfirmOpen(false);
            }}
          >
            {t('settings.data.cancel')}
          </Button>
          <Button
            variant="sos"
            onClick={() => {
              void handleClearAllData();
            }}
          >
            {t('settings.data.confirmAction')}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
