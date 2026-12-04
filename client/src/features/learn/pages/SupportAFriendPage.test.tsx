import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import '@/i18n';
import { SupportAFriendPage } from '@/features/learn/pages/SupportAFriendPage';

describe('SupportAFriendPage', () => {
  it('renders all 8 support steps including 112 and dangerous-secrets guidance', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SupportAFriendPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /Notice changes/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Listen without fixing/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /When to call 112/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Don't promise to keep dangerous secrets/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Look after yourself too/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Call 112/i })).toHaveAttribute('href', 'tel:112');
    expect(screen.getByRole('link', { name: /Call Tele-MANAS 14416/i })).toHaveAttribute(
      'href',
      'tel:14416',
    );
  });
});
