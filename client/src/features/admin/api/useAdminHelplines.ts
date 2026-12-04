import {
  adminHelplineResponseSchema,
  helplineListResponseSchema,
  type AdminHelplineInput,
  type AdminHelplineUpdateInput,
  type HelplineDto,
} from '@sahayasetu/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';

const ADMIN_HELPLINES_KEY = ['admin', 'helplines'] as const;
const ADMIN_STALE_KEY = ['admin', 'helplines', 'stale'] as const;

export function useAdminHelplinesQuery(enabled: boolean) {
  return useQuery<HelplineDto[]>({
    queryKey: ADMIN_HELPLINES_KEY,
    enabled,
    queryFn: async () => {
      const json = await apiFetch<unknown>('/admin/helplines');
      return helplineListResponseSchema.parse(json).data;
    },
  });
}

export function useAdminStaleHelplinesQuery(enabled: boolean) {
  return useQuery<HelplineDto[]>({
    queryKey: ADMIN_STALE_KEY,
    enabled,
    queryFn: async () => {
      const json = await apiFetch<unknown>('/admin/helplines/stale');
      return helplineListResponseSchema.parse(json).data;
    },
  });
}

function invalidateHelplineQueries(queryClient: ReturnType<typeof useQueryClient>) {
  void queryClient.invalidateQueries({ queryKey: ADMIN_HELPLINES_KEY });
  void queryClient.invalidateQueries({ queryKey: ADMIN_STALE_KEY });
  void queryClient.invalidateQueries({ queryKey: ['helplines', 'directory'] });
}

export function useCreateHelplineMutation() {
  const queryClient = useQueryClient();
  return useMutation<HelplineDto, Error, AdminHelplineInput>({
    mutationFn: async (input) => {
      const json = await apiFetch<unknown>('/admin/helplines', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      return adminHelplineResponseSchema.parse(json).data;
    },
    onSuccess: () => {
      invalidateHelplineQueries(queryClient);
    },
  });
}

export function useUpdateHelplineMutation() {
  const queryClient = useQueryClient();
  return useMutation<HelplineDto, Error, { id: string; input: AdminHelplineUpdateInput }>({
    mutationFn: async ({ id, input }) => {
      const json = await apiFetch<unknown>(`/admin/helplines/${id}`, {
        method: 'PUT',
        body: JSON.stringify(input),
      });
      return adminHelplineResponseSchema.parse(json).data;
    },
    onSuccess: () => {
      invalidateHelplineQueries(queryClient);
    },
  });
}

export function useVerifyHelplineMutation() {
  const queryClient = useQueryClient();
  return useMutation<HelplineDto, Error, string>({
    mutationFn: async (id) => {
      const json = await apiFetch<unknown>(`/admin/helplines/${id}/verify`, {
        method: 'POST',
      });
      return adminHelplineResponseSchema.parse(json).data;
    },
    onSuccess: () => {
      invalidateHelplineQueries(queryClient);
    },
  });
}

export function useDeactivateHelplineMutation() {
  const queryClient = useQueryClient();
  return useMutation<HelplineDto, Error, string>({
    mutationFn: async (id) => {
      const json = await apiFetch<unknown>(`/admin/helplines/${id}`, {
        method: 'DELETE',
      });
      return adminHelplineResponseSchema.parse(json).data;
    },
    onSuccess: () => {
      invalidateHelplineQueries(queryClient);
    },
  });
}
