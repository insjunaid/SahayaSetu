import { EMERGENCY_NUMBER } from '@sahayasetu/shared';
import { Phone, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const DISMISS_KEY = 'sahayasetu:emergency-strip-dismissed';

export function EmergencyStrip() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(DISMISS_KEY) === 'true';
    } catch {
      return false;
    }
  });

  if (dismissed) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={t('common.emergencyStrip')}
      className="border-b border-sos/20 bg-sos/10 px-4 py-1.5 text-sm text-ink"
    >
      <div className="mx-auto flex max-w-content items-center justify-between gap-3">
        <a
          href={`tel:${EMERGENCY_NUMBER}`}
          className="inline-flex min-h-[36px] items-center gap-2 font-medium text-sos underline-offset-4 hover:underline"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t('common.emergencyStrip')}</span>
        </a>
        <button
          type="button"
          onClick={() => {
            try {
              window.sessionStorage.setItem(DISMISS_KEY, 'true');
            } catch {
              // Ignore storage restrictions.
            }
            setDismissed(true);
          }}
          aria-label={t('common.dismissEmergencyStrip')}
          className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-button text-ink-muted hover:bg-surface hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
