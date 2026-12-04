import 'fake-indexeddb/auto';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import '@/i18n';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';

describe('DashboardPage', () => {
  it('renders greeting, daily quote, mood graph, quick helplines, breathe shortcut, and myth of the day', async () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <DashboardPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByText(/100% anonymous/i)).toBeInTheDocument();
    expect(screen.getByText(/Daily gentle reminder/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Quick-access helplines/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '14416' })).toHaveAttribute('href', 'tel:14416');
    expect(screen.getByRole('link', { name: '1800-599-0019' })).toHaveAttribute(
      'href',
      'tel:18005990019',
    );
    expect(screen.getByRole('link', { name: '112' })).toHaveAttribute('href', 'tel:112');
    expect(await screen.findByRole('heading', { name: /Mood rhythm/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open breathing space/i })).toHaveAttribute(
      'href',
      '/breathe',
    );
    expect(screen.getByText(/Myth of the day/i)).toBeInTheDocument();
  });
});
