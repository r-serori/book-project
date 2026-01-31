'use client';

import {
  createContext,
  useCallback,
  useState,
  type ReactNode,
} from 'react';
import { ToastContainer, type ToastItem } from '@/components/ui/Toast/ToastContainer';
import type { ToastType } from '@/components/ui/Toast/Toast';

export interface ShowToastOptions {
  type: ToastType;
  message: string;
}

export interface ToastContextValue {
  showToast: (options: ShowToastOptions) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback(({ type, message }: ShowToastOptions) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toasts.length > 0 && (
        <ToastContainer toasts={toasts} onClose={removeToast} />
      )}
    </ToastContext.Provider>
  );
}
