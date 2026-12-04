import { create } from 'zustand';

export type ToastTone = 'info' | 'success' | 'warning';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: ToastTone;
  action?: ToastAction;
}

interface ToastState {
  toasts: ToastItem[];
  showToast: (
    message: string,
    tone?: ToastTone,
    durationMs?: number,
    action?: ToastAction,
  ) => string;
  dismissToast: (id: string) => void;
  clearToasts: () => void;
}

const timers = new Map<string, ReturnType<typeof setTimeout>>();

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  showToast: (message, tone = 'info', durationMs = 4000, action) => {
    const id = `${String(Date.now())}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({
      toasts: [...state.toasts, { id, message, tone, ...(action ? { action } : {}) }],
    }));
    if (durationMs > 0) {
      const timer = setTimeout(() => {
        get().dismissToast(id);
      }, durationMs);
      timers.set(id, timer);
    }
    return id;
  },
  dismissToast: (id) => {
    const timer = timers.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.delete(id);
    }
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },
  clearToasts: () => {
    timers.forEach((timer) => {
      clearTimeout(timer);
    });
    timers.clear();
    set({ toasts: [] });
  },
}));
