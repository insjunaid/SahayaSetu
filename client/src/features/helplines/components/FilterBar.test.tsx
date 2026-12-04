import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import '@/i18n';
import { HelplinesPage } from '@/features/helplines/pages/HelplinesPage';

function LocationSearchDisplay() {
  const location = useLocation();
  return <div data-testid="location-search">{location.search}</div>;
}

function renderHelplinesPage(initialEntry = '/helplines') {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter
        initialEntries={[initialEntry]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route
            path="/helplines"
            element={
              <>
                <HelplinesPage />
                <LocationSearchDisplay />
              </>
            }
          />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('HelplinesPage & FilterBar URL sync', () => {
  it('initializes category filter from URL query params', () => {
    renderHelplinesPage('/helplines?category=CHILD');

    expect(screen.getByRole('heading', { name: /CHILDLINE 1098/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Tele-MANAS/i })).not.toBeInTheDocument();
  });

  it('syncs debounced search to URL and shows kind empty state with 14416 and 112', async () => {
    renderHelplinesPage('/helplines');

    const searchInput = screen.getByLabelText(/Search helplines/i);
    fireEvent.change(searchInput, { target: { value: 'zzzz-no-match' } });

    await waitFor(() => {
      expect(screen.getByTestId('location-search')).toHaveTextContent('q=zzzz-no-match');
    });

    expect(
      screen.getByRole('heading', { name: /No matching helplines found/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Call Tele-MANAS 14416/i })).toHaveAttribute(
      'href',
      'tel:14416',
    );
    expect(screen.getByRole('link', { name: /Call 112/i })).toHaveAttribute('href', 'tel:112');
  });

  it('updates URL when toggling 24/7 and clearing filters', () => {
    renderHelplinesPage('/helplines');

    fireEvent.click(screen.getByRole('switch', { name: /24\/7 only/i }));
    expect(screen.getByTestId('location-search')).toHaveTextContent('is247=true');

    fireEvent.click(screen.getByRole('button', { name: /Clear filters/i }));
    expect(screen.getByTestId('location-search')).toHaveTextContent('');
  });
});
