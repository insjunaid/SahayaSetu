import { WifiOff } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { getFallbackHelplines } from '@/features/helplines/api/useHelplinesQuery';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

function getLatestSavedDate(): string {
  const helplines = getFallbackHelplines();
  let latest = '';
  for (const item of helplines) {
    if (item.lastVerifiedAt > latest) {
      latest = item.lastVerifiedAt;
    }
  }
  return latest || '2026-12-03';
}

export function OfflineStatusBanner() {
  const { t } = useTranslation();
  const isOnline = useOnlineStatus();
  const lastUpdatedDate = useMemo(() => getLatestSavedDate(), []);

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="mb-4 flex items-center gap-2 rounded-chip border border-warning/40 bg-warning/10 px-3.5 py-2 text-xs font-medium text-ink sm:text-sm"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
      <span>{t('common.offline.badge', { date: lastUpdatedDate })}</span>
    </div>
  );
}
