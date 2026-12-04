import { CheckCircle2, Info, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/cn';
import { useToastStore, type ToastTone } from '@/store/useToastStore';

const TONE_BORDER: Record<ToastTone, string> = {
  info: 'border-primary/40',
  success: 'border-success/40',
  warning: 'border-warning/40',
};

export function ToastViewport() {
  const { t } = useTranslation();
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-20 right-4 z-50 flex w-full max-w-sm flex-col gap-2 sm:bottom-6"
    >
      {toasts.map((toast) => {
        const Icon = toast.tone === 'success' ? CheckCircle2 : Info;
        return (
          <div
            key={toast.id}
            role="status"
            className={cn(
              'glass-surface pointer-events-auto flex items-center justify-between gap-3 rounded-button bg-surface-solid px-4 py-3 text-sm text-ink shadow-card-hover',
              TONE_BORDER[toast.tone],
            )}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{toast.message}</span>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {toast.action ? (
                <button
                  type="button"
                  onClick={() => {
                    toast.action?.onClick();
                    dismissToast(toast.id);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-button bg-primary px-3 text-xs font-semibold text-primary-foreground hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {toast.action.label}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => {
                  dismissToast(toast.id);
                }}
                aria-label={t('common.close')}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-button text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
