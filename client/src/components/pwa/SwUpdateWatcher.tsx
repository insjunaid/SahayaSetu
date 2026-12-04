import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { registerSW } from 'virtual:pwa-register';
import { useToastStore } from '@/store/useToastStore';

export function SwUpdateWatcher() {
  const { t } = useTranslation();
  const showToast = useToastStore((state) => state.showToast);
  const promptedRef = useRef(false);

  useEffect(() => {
    const updateSw = registerSW({
      immediate: false,
      onNeedRefresh() {
        if (promptedRef.current) {
          return;
        }
        promptedRef.current = true;
        showToast(t('common.pwa.updateAvailable'), 'info', 0, {
          label: t('common.pwa.refresh'),
          onClick: () => {
            void updateSw(true);
          },
        });
      },
    });
  }, [showToast, t]);

  return null;
}
