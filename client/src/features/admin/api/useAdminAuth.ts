import {
  adminAuthResponseSchema,
  adminLogoutResponseSchema,
  type AdminLoginInput,
  type AdminUserDto,
} from '@sahayasetu/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ApiClientError, apiFetch } from '@/lib/api';

const ADMIN_ME_KEY = ['admin', 'auth', 'me'] as const;

export function useAdminMeQuery() {
  return useQuery<AdminUserDto | null>({
    queryKey: ADMIN_ME_KEY,
    retry: false,
    queryFn: async () => {
      try {
        const json = await apiFetch<unknown>('/admin/auth/me');
        const parsed = adminAuthResponseSchema.parse(json);
        return parsed.data.user;
      } catch (error) {
        if (error instanceof ApiClientError && error.status === 401) {
          return null;
        }
        return null;
      }
    },
  });
}

export function useAdminLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation<AdminUserDto, Error, AdminLoginInput>({
    mutationFn: async (input) => {
      const json = await apiFetch<unknown>('/admin/auth/login', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      const parsed = adminAuthResponseSchema.parse(json);
      return parsed.data.user;
    },
    onSuccess: (user) => {
      queryClient.setQueryData(ADMIN_ME_KEY, user);
    },
  });
}

export function useAdminLogoutMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const json = await apiFetch<unknown>('/admin/auth/logout', {
        method: 'POST',
      });
      adminLogoutResponseSchema.parse(json);
    },
    onSuccess: () => {
      queryClient.setQueryData(ADMIN_ME_KEY, null);
    },
  });
}
