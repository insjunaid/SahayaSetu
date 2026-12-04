import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SosSheet } from '@/components/sos/SosSheet';
import { useSettingsStore } from '@/store/useSettingsStore';
import { cn } from '@/lib/cn';

export function SosFab() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const reducedMotion = useSettingsStore((state) => state.reducedMotion);

  const allowPulse = reducedMotion !== 'reduce';

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
        }}
        aria-label={t('sos.openAria')}
        data-testid="sos-fab"
        className={cn(
          'fixed bottom-20 right-4 z-40 inline-flex h-14 min-w-[56px] items-center justify-center rounded-full bg-sos px-4 font-heading text-sm font-bold tracking-wide text-sos-foreground shadow-card-hover transition-transform hover:scale-105 hover:bg-sos-hover active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 lg:bottom-6 lg:right-6',
          allowPulse && 'ring-4 ring-sos/25',
        )}
      >
        {t('sos.button')}
      </button>
      <SosSheet
        open={open}
        onClose={() => {
          setOpen(false);
        }}
      />
    </>
  );
}
