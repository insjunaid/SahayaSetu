import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import i18n from '@/i18n';
import { StoriesPage } from '@/features/learn/pages/StoriesPage';

describe('StoriesPage', () => {
  afterEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('renders composite stories and gates content-warning story until user chooses to read', () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <StoriesPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByText(/fictional-composite stories/i)).toBeInTheDocument();
    expect(screen.getByText(/Ananya stopped sleeping well/i)).toBeInTheDocument();

    // Story 3 has contentWarning: true so its body is hidden behind the gate initially.
    expect(screen.queryByText(/Meera spent weeks cancelling plans/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Read story/i }));
    expect(screen.getByText(/Meera spent weeks cancelling plans/i)).toBeInTheDocument();
  });

  it('falls back to English story text when Hindi translation is absent', async () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    await act(async () => {
      await i18n.changeLanguage('hi');
    });

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <StoriesPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByText(/Ananya stopped sleeping well/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /साहस और मदद मांगने की कहानियां/i }),
    ).toBeInTheDocument();
  });
});
