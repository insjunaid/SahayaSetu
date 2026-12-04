import {
  auditLogListResponseSchema,
  verificationReportListResponseSchema,
  type AuditLogDto,
  type VerificationReportDto,
} from '@sahayasetu/shared';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';

export function useAdminAuditLogsQuery(enabled: boolean) {
  return useQuery<AuditLogDto[]>({
    queryKey: ['admin', 'audit-logs'],
    enabled,
    queryFn: async () => {
      const json = await apiFetch<unknown>('/admin/audit-logs');
      return auditLogListResponseSchema.parse(json).data;
    },
  });
}

export function useAdminReportsQuery(enabled: boolean) {
  return useQuery<VerificationReportDto[]>({
    queryKey: ['admin', 'reports'],
    enabled,
    queryFn: async () => {
      const json = await apiFetch<unknown>('/admin/reports');
      return verificationReportListResponseSchema.parse(json).data;
    },
  });
}
