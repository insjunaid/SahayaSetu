import { apiErrorSchema } from '@sahayasetu/shared';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) || '/api';

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiClientError';
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const headers = new Headers(init?.headers);
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE}${normalizedPath}`, {
    credentials: init?.credentials ?? 'include',
    ...init,
    headers,
  });

  if (!response.ok) {
    let code = 'HTTP_ERROR';
    let message = `Request failed (${String(response.status)})`;
    try {
      const json: unknown = await response.json();
      const parsed = apiErrorSchema.safeParse(json);
      if (parsed.success) {
        code = parsed.data.error.code;
        message = parsed.data.error.message;
      }
    } catch {
      // Keep generic fallback error if response body is not JSON.
    }
    throw new ApiClientError(response.status, code, message);
  }

  return (await response.json()) as T;
}
