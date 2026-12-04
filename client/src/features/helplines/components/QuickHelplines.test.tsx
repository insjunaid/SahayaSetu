import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import '@/i18n';
import { QuickHelplines } from '@/features/helplines/components/QuickHelplines';

describe('QuickHelplines', () => {
  it('renders Tele-MANAS (14416), KIRAN (1800-599-0019), and Emergency (112) call links', () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <QuickHelplines />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByRole('link', { name: '14416' })).toHaveAttribute('href', 'tel:14416');
    expect(screen.getByRole('link', { name: '1800-599-0019' })).toHaveAttribute(
      'href',
      'tel:18005990019',
    );
    expect(screen.getByRole('link', { name: '112' })).toHaveAttribute('href', 'tel:112');
    expect(screen.getByRole('link', { name: /View all helplines/i })).toHaveAttribute(
      'href',
      '/helplines',
    );
  });
});
