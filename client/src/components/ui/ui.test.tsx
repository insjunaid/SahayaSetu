import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import '@/i18n';
import { Badge, Button, Chip, GlassCard, Modal, Skeleton, ToastViewport, Toggle } from './index';
import { useToastStore } from '@/store/useToastStore';

describe('Base UI kit', () => {
  beforeEach(() => {
    useToastStore.getState().clearToasts();
  });

  it('renders Button variants and handles click', () => {
    const onClick = vi.fn();
    render(
      <Button variant="sos" onClick={onClick}>
        Call 112
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Call 112' });
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders GlassCard, Badge, and Skeleton', () => {
    const { container } = render(
      <GlassCard interactive>
        <Badge variant="verified">Verified</Badge>
        <Skeleton className="h-4 w-24" />
      </GlassCard>,
    );
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it('handles Chip pressed state and Toggle switch state', () => {
    const onToggle = vi.fn();
    const onChip = vi.fn();
    render(
      <div>
        <Chip selected onClick={onChip}>
          24/7
        </Chip>
        <Toggle checked={false} onChange={onToggle} label="24/7 only" />
      </div>,
    );

    const chip = screen.getByRole('button', { name: '24/7' });
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(chip);
    expect(onChip).toHaveBeenCalledTimes(1);

    const toggle = screen.getByRole('switch', { name: '24/7 only' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(toggle);
    expect(onToggle).toHaveBeenCalledWith(true);
  });

  it('renders Modal with dialog role and closes on Escape', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Emergency support">
        <Button>Call 112</Button>
      </Modal>,
    );
    expect(screen.getByRole('dialog', { name: 'Emergency support' })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('shows and dismisses toasts via ToastViewport', () => {
    render(<ToastViewport />);
    act(() => {
      useToastStore.getState().showToast('Number copied', 'success', 0);
    });
    expect(screen.getByRole('status')).toHaveTextContent('Number copied');
    fireEvent.click(screen.getByRole('button', { name: /Close/i }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
