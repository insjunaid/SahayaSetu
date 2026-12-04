import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import '@/i18n';
import { RootLayout } from '@/components/layout/RootLayout';

function renderWithRoute(initialPath: string) {
  return render(
    <MemoryRouter
      initialEntries={[initialPath]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/helplines" element={<h1>Helplines Page</h1>} />
          <Route path="/breathe" element={<h1>Breathe Page</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('RootLayout & SOS', () => {
  it('shows SOS FAB, emergency 112, and disclaimer on any route', () => {
    renderWithRoute('/helplines');

    expect(screen.getByRole('heading', { name: 'Helplines Page' })).toBeInTheDocument();
    expect(screen.getByTestId('sos-fab')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /112/i }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Not a replacement for professional help/i)).toBeInTheDocument();
  });

  it('opens SOS sheet with Call 112, Call Tele-MANAS 14416, and Breathe link', () => {
    renderWithRoute('/');

    fireEvent.click(screen.getByTestId('sos-fab'));

    const dialog = screen.getByRole('dialog', { name: /Immediate support/i });
    expect(dialog).toBeInTheDocument();

    const dialogScope = within(dialog);
    const call112 = dialogScope.getByRole('link', { name: /Call 112/i });
    expect(call112).toHaveAttribute('href', 'tel:112');

    const call14416 = dialogScope.getByRole('link', { name: /Call Tele-MANAS 14416/i });
    expect(call14416).toHaveAttribute('href', 'tel:14416');

    const breatheLink = dialogScope.getByRole('link', { name: /Breathe with me/i });
    fireEvent.click(breatheLink);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Breathe Page' })).toBeInTheDocument();
  });
});
