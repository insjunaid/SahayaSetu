import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import '@/i18n';
import { SwUpdateWatcher } from '@/components/pwa/SwUpdateWatcher';
import { ToastViewport } from '@/components/ui/ToastViewport';
import { useToastStore } from '@/store/useToastStore';

const { mockUpdateSw, mockRegisterSW } = vi.hoisted(() => {
  const updateFn = vi.fn().mockResolvedValue(undefined);
  const registerFn = vi.fn().mockReturnValue(updateFn);
  return { mockUpdateSw: updateFn, mockRegisterSW: registerFn };
});

vi.mock('virtual:pwa-register', () => ({
  registerSW: mockRegisterSW,
}));

describe('SwUpdateWatcher', () => {
  beforeEach(() => {
    useToastStore.getState().clearToasts();
    mockUpdateSw.mockClear();
    mockRegisterSW.mockClear();
  });

  it('prompts without forced reload and invokes updateSw on Refresh click', () => {
    render(
      <>
        <SwUpdateWatcher />
        <ToastViewport />
      </>,
    );

    expect(mockRegisterSW).toHaveBeenCalledTimes(1);
    const options = mockRegisterSW.mock.calls[0]?.[0] as { onNeedRefresh?: () => void };
    expect(options.onNeedRefresh).toBeTypeOf('function');
    expect(mockUpdateSw).not.toHaveBeenCalled();

    act(() => {
      options.onNeedRefresh?.();
    });

    expect(screen.getByRole('status')).toHaveTextContent(/New version available/i);
    const refreshButton = screen.getByRole('button', { name: /Refresh/i });
    fireEvent.click(refreshButton);

    expect(mockUpdateSw).toHaveBeenCalledWith(true);
  });
});
