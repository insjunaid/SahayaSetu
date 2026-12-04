import 'fake-indexeddb/auto';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '@/i18n';
import { App } from '@/app/App';

describe('App scaffold', () => {
  it('renders dashboard greeting, SOS FAB, 112 notice, and disclaimer', async () => {
    render(<App />);
    expect(await screen.findByText(/100% anonymous/i)).toBeInTheDocument();
    expect(screen.getByTestId('sos-fab')).toBeInTheDocument();
    expect(screen.getAllByText(/112/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Not a replacement for professional help/i)).toBeInTheDocument();
  });
});
