import { pickLocalizedText } from '@sahayasetu/shared';
import { ClipboardList, Flag } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge, GlassCard, Skeleton } from '@/components/ui';
import { useAdminAuditLogsQuery, useAdminReportsQuery } from '@/features/admin/api/useAdminAudit';

interface AdminAuditPanelProps {
  enabled: boolean;
}

export function AdminAuditPanel({ enabled }: AdminAuditPanelProps) {
  const { i18n } = useTranslation();
  const auditQuery = useAdminAuditLogsQuery(enabled);
  const reportsQuery = useAdminReportsQuery(enabled);

  if (auditQuery.isLoading || reportsQuery.isLoading) {
    return (
      <div className="space-y-4" aria-busy="true">
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  const reports = reportsQuery.data ?? [];
  const logs = auditQuery.data ?? [];

  return (
    <div className="space-y-6">
      <GlassCard className="space-y-3">
        <div className="flex items-center gap-2">
          <Flag className="h-4 w-4 text-warning" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-ink">
            Anonymous user verification reports ({String(reports.length)})
          </h2>
        </div>

        {reports.length === 0 ? (
          <p className="text-sm text-ink-muted">No reported helpline issues right now.</p>
        ) : (
          <ul className="space-y-2">
            {reports.map((report) => (
              <li
                key={report.id}
                className="flex flex-wrap items-start justify-between gap-2 rounded-button border border-border-subtle bg-surface p-3 text-sm"
              >
                <div className="space-y-1">
                  <p className="font-medium text-ink">
                    {report.helpline
                      ? `${pickLocalizedText(report.helpline.name, i18n.language)} (${report.helpline.phonePrimary})`
                      : report.helplineId}
                  </p>
                  <p className="text-ink-muted">{report.reason}</p>
                </div>
                <span className="text-xs text-ink-muted">{report.createdAt.slice(0, 10)}</span>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>

      <GlassCard className="space-y-3">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-ink">
            Admin audit log ({String(logs.length)})
          </h2>
        </div>

        {logs.length === 0 ? (
          <p className="text-sm text-ink-muted">No audit events recorded yet.</p>
        ) : (
          <ul className="space-y-2">
            {logs.map((entry) => (
              <li
                key={entry.id}
                className="space-y-1 rounded-button border border-border-subtle bg-surface p-3 text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="info">{entry.action}</Badge>
                    <span className="font-medium text-ink">{entry.entity}</span>
                    <span className="text-xs text-ink-muted">by {entry.adminEmail}</span>
                  </div>
                  <span className="text-xs text-ink-muted">
                    {entry.createdAt.replace('T', ' ').slice(0, 16)}
                  </span>
                </div>
                <details className="text-xs text-ink-muted">
                  <summary className="cursor-pointer hover:text-ink">
                    View diff ({entry.entityId})
                  </summary>
                  <pre className="mt-1 overflow-x-auto rounded bg-surface-elevated p-2 text-[11px] text-ink">
                    {JSON.stringify(entry.diff, null, 2)}
                  </pre>
                </details>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </div>
  );
}
