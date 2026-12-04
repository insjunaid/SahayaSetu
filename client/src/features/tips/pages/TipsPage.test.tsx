import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import '@/i18n';
import { TipsPage } from '@/features/tips/pages/TipsPage';

describe('TipsPage', () => {
  it('renders all 4 tip categories with when-to-seek-help notes and filters by category', () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <TipsPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByRole('heading', { name: /exam stress/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /steadier sleep/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /anxiety rises/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /feel lonely/i })).toBeInTheDocument();
    expect(screen.getAllByText(/When to seek help/i)).toHaveLength(4);

    fireEvent.click(screen.getByRole('button', { name: 'Sleep' }));
    expect(screen.getByRole('heading', { name: /steadier sleep/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /exam stress/i })).not.toBeInTheDocument();
  });
});
