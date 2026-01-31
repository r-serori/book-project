'use client';

import { createPortal } from 'react-dom';
import { Toast, type ToastType } from './Toast';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onClose: (id: string) => void;
}

export function ToastContainer({ toasts, onClose }: ToastContainerProps) {
  return createPortal(
    <div
      aria-live="polite"
      aria-label="Toast通知"
      className="pointer-events-none fixed right-4 top-4 z-50 flex flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <Toast
            id={toast.id}
            type={toast.type}
            message={toast.message}
            onClose={onClose}
          />
        </div>
      ))}
    </div>,
    document.body
  );
}
