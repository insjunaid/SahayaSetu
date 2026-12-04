import type { HelplineDto } from '@sahayasetu/shared';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '@/i18n';
import AdminApp from '@/features/admin/AdminApp';
import { useToastStore } from '@/store/useToastStore';

const STALE_HELPLINE: HelplineDto = {
  id: '22222222-2222-4222-8222-222222222222',
  slug: 'tele-manas',
  name: { en: 'Tele-MANAS' },
  description: { en: '24/7 national mental health helpline.' },
  phonePrimary: '14416',
  phoneAlt: ['1800-891-4416'],
  website: 'https://telemanas.mohfw.gov.in/',
  category: 'GENERAL',
  is24x7: true,
  hoursText: '24/7',
  languages: ['en', 'hi', 'kn'],
  states: ['ALL'],
  operatedBy: 'MoHFW',
  sourceUrl: 'https://telemanas.mohfw.gov.in/',
  lastVerifiedAt: '2025-01-01',
  verifiedBy: 'seed',
  status: 'NEEDS_REVIEW',
  priority: 1,
};

describe('AdminApp authentication & helpline management', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(async () => {
    await i18n.changeLanguage('en');
    useToastStore.getState().clearToasts();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('logs in, renders stale queue & helplines, verifies today, confirms deactivate, and signs out', async () => {
    let helplineRecord: HelplineDto = { ...STALE_HELPLINE };
    let isStale = true;

    const fetchMock = vi.fn().mockImplementation((url: unknown, init?: RequestInit) => {
      const urlText = typeof url === 'string' ? url : '';
      if (urlText.endsWith('/admin/auth/me')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              error: { code: 'UNAUTHORIZED', message: 'Authentication required.' },
            }),
            { status: 401, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      if (urlText.endsWith('/admin/auth/login') && init?.method === 'POST') {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              data: {
                user: {
                  id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
                  email: 'admin@sahayasetu.org',
                  role: 'ADMIN',
                  createdAt: '2026-12-03T00:00:00.000Z',
                },
              },
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      if (urlText.endsWith('/admin/helplines/stale')) {
        return Promise.resolve(
          new Response(JSON.stringify({ data: isStale ? [helplineRecord] : [] }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          }),
        );
      }
      if (urlText.endsWith('/admin/helplines')) {
        return Promise.resolve(
          new Response(JSON.stringify({ data: [helplineRecord] }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          }),
        );
      }
      if (urlText.endsWith(`/admin/helplines/${STALE_HELPLINE.id}/verify`)) {
        isStale = false;
        helplineRecord = {
          ...helplineRecord,
          status: 'ACTIVE',
          lastVerifiedAt: '2026-12-03',
          verifiedBy: 'admin@sahayasetu.org',
        };
        return Promise.resolve(
          new Response(JSON.stringify({ data: helplineRecord }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          }),
        );
      }
      if (urlText.endsWith(`/admin/helplines/${STALE_HELPLINE.id}`) && init?.method === 'DELETE') {
        helplineRecord = { ...helplineRecord, status: 'INACTIVE' };
        return Promise.resolve(
          new Response(JSON.stringify({ data: helplineRecord }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          }),
        );
      }
      if (urlText.endsWith('/admin/myths')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              data: [
                {
                  id: '11111111-1111-4111-8111-111111111111',
                  myth: { en: 'Sample myth' },
                  fact: { en: 'Sample fact' },
                  sourceUrl: 'https://www.who.int/',
                  order: 1,
                  status: 'PUBLISHED',
                },
              ],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      if (urlText.endsWith('/admin/stories')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              data: [
                {
                  id: '33333333-3333-4333-8333-333333333333',
                  title: { en: 'Draft story (Composite story)' },
                  bodyMd: { en: 'Story text' },
                  contentWarning: false,
                  reviewedBy: 'editorial',
                  status: 'DRAFT',
                  publishedAt: null,
                },
              ],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      if (urlText.endsWith('/admin/stories/33333333-3333-4333-8333-333333333333')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              data: {
                id: '33333333-3333-4333-8333-333333333333',
                title: { en: 'Draft story (Composite story)' },
                bodyMd: { en: 'Story text' },
                contentWarning: false,
                reviewedBy: 'editorial',
                status: 'PUBLISHED',
                publishedAt: '2026-12-03',
              },
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      if (urlText.endsWith('/admin/audit-logs')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              data: [
                {
                  id: '44444444-4444-4444-8444-444444444444',
                  adminId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
                  adminEmail: 'admin@sahayasetu.org',
                  action: 'VERIFY',
                  entity: 'Helpline',
                  entityId: STALE_HELPLINE.id,
                  diff: { status: 'ACTIVE' },
                  createdAt: '2026-12-03T12:00:00.000Z',
                },
              ],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      if (urlText.endsWith('/admin/reports')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              data: [
                {
                  id: '55555555-5555-4555-8555-555555555555',
                  helplineId: STALE_HELPLINE.id,
                  reason: 'Busy signal twice in the evening',
                  createdAt: '2026-12-03T11:30:00.000Z',
                  helpline: {
                    slug: 'tele-manas',
                    phonePrimary: '14416',
                    name: { en: 'Tele-MANAS' },
                  },
                },
              ],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      if (urlText.endsWith('/admin/auth/logout') && init?.method === 'POST') {
        return Promise.resolve(
          new Response(JSON.stringify({ data: { loggedOut: true } }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          }),
        );
      }
      return Promise.reject(new Error(`Unexpected fetch URL: ${urlText}`));
    });
    globalThis.fetch = fetchMock as typeof fetch;

    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AdminApp />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    const emailInput = await screen.findByLabelText(/Email address/i);
    const passwordInput = screen.getByLabelText(/Password/i);
    const submitBtn = screen.getByRole('button', { name: /Sign in/i });

    // Validation check
    fireEvent.change(emailInput, { target: { value: 'invalid' } });
    fireEvent.change(passwordInput, { target: { value: 'short' } });
    fireEvent.click(submitBtn);
    expect(await screen.findByRole('alert')).toHaveTextContent(/valid email/i);

    // Sign in
    fireEvent.change(emailInput, { target: { value: 'admin@sahayasetu.org' } });
    fireEvent.change(passwordInput, { target: { value: 'CorrectHorseBattery9!' } });
    fireEvent.click(submitBtn);

    expect(await screen.findByText(/Signed in as admin@sahayasetu.org/i)).toBeInTheDocument();
    expect(await screen.findByText(/Stale verification queue/i)).toBeInTheDocument();

    // Mark verified today
    const verifyButtons = await screen.findAllByRole('button', { name: /Mark verified today/i });
    const firstVerify = verifyButtons[0];
    expect(firstVerify).toBeDefined();
    if (firstVerify) {
      fireEvent.click(firstVerify);
    }

    await waitFor(() => {
      expect(screen.queryByText(/Stale verification queue/i)).not.toBeInTheDocument();
    });

    // Deactivate with confirm dialog
    fireEvent.click(screen.getByRole('button', { name: /^Deactivate$/i }));
    expect(
      await screen.findByRole('heading', { name: /Deactivate helpline\?/i }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Confirm deactivate/i }));

    await waitFor(() => {
      expect(
        screen.queryByRole('heading', { name: /Deactivate helpline\?/i }),
      ).not.toBeInTheDocument();
    });

    // Switch to Content tab and publish draft story
    fireEvent.click(
      screen.getByRole('button', { name: /Content \(Myths, Tips, Stories, Articles, Quotes\)/i }),
    );
    expect(await screen.findByText(/Sample myth/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /^Stories$/i }));
    expect(await screen.findByText(/Draft story \(Composite story\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Publish$/i }));

    // Switch to Audit Log & Reports tab
    fireEvent.click(screen.getByRole('button', { name: /Audit Log & Reports/i }));
    expect(await screen.findByText(/Busy signal twice in the evening/i)).toBeInTheDocument();
    expect(await screen.findByText(/by admin@sahayasetu\.org/i)).toBeInTheDocument();

    // Sign out
    fireEvent.click(screen.getByRole('button', { name: /Sign out/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Team sign in/i })).toBeInTheDocument();
    });
  });
});
