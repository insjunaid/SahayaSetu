import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '@/i18n';
import { MythsPage } from '@/features/learn/pages/MythsPage';
import { useToastStore } from '@/store/useToastStore';

describe('MythsPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
    useToastStore.getState().clearToasts();
  });

  afterEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('flips myth card to reveal fact and copies myth/fact on share', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <MythsPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    const cardButton = screen.getByRole('button', {
      name: /Depression is just sadness\./i,
    });
    expect(cardButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(cardButton);
    expect(cardButton).toHaveAttribute('aria-pressed', 'true');
    expect(
      await screen.findByText(/medical condition with persistent symptoms/i),
    ).toBeInTheDocument();

    const shareButtons = screen.getAllByRole('button', { name: /Copy to share/i });
    const firstShare = shareButtons[0];
    expect(firstShare).toBeDefined();
    if (firstShare) {
      fireEvent.click(firstShare);
    }

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });
    expect(writeText.mock.calls[0]?.[0]).toContain('Depression is just sadness.');
  });

  it('switches dynamic myth and fact content across Hindi and Kannada', async () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <MythsPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await act(async () => {
      await i18n.changeLanguage('hi');
    });

    const hiCardButton = await screen.findByRole('button', {
      name: /अवसाद \(डिप्रेशन\) केवल उदासी है।/i,
    });
    fireEvent.click(hiCardButton);
    expect(await screen.findByText(/चिकित्सीय स्थिति है जिसके लगातार लक्षण/i)).toBeInTheDocument();

    await act(async () => {
      await i18n.changeLanguage('kn');
    });

    expect(await screen.findByText(/ವೈದ್ಯಕೀಯ ಸ್ಥಿತಿಯಾಗಿದ್ದು, ಇದಕ್ಕೆ ಚಿಕಿತ್ಸೆ ಲಭ್ಯವಿದೆ/i)).toBeInTheDocument();
    expect(
      await screen.findByRole('button', { name: /ಇದರ ಬಗ್ಗೆ ಮಾತನಾಡಿದರೆ ಪರಿಸ್ಥಿತಿ ಇನ್ನಷ್ಟು ಹದಗೆಡುತ್ತದೆ\./i }),
    ).toBeInTheDocument();
  });
});
