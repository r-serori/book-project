import { cn } from '@/lib/utils';
import { useCallback, useEffect, useState } from 'react';
import { CancelIcon } from '../icons/CancelIcon';

export type ToastType = 'success' | 'error';

export interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  onClose: (id: string) => void;
}

const typeStyles: Record<ToastType, string> = {
  success: 'bg-green-400 text-white',
  error: 'bg-red-500 text-white',
};

const AUTO_DISMISS_DURATION = 3000;

export function Toast({ id, type, message, onClose }: ToastProps) {
  const [isExiting, setIsExiting] = useState(false);

  const handleClose = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => onClose(id), 200);
  }, [id, onClose]);

  useEffect(() => {
    if (type === 'success') {
      const timer = setTimeout(() => {
        handleClose();
      }, AUTO_DISMISS_DURATION);

      return () => clearTimeout(timer);
    }
  }, [type, id, handleClose]);

  return (
    <div
      role="alert"
      className={cn(
        'flex items-center justify-between gap-3',
        'min-w-[280px] max-w-[400px]',
        'rounded-md px-4 py-3 shadow-lg',
        'transition-all duration-200 ease-out',
        isExiting
          ? 'translate-x-full opacity-0'
          : 'translate-x-0 opacity-100',
        typeStyles[type]
      )}
    >
      <div className="flex items-center gap-2">
        <p className="text-sm font-medium">{message}</p>
      </div>

      {type === 'error' && (
        <button
          type="button"
          onClick={handleClose}
          className="shrink-0 rounded p-1 transition-colors hover:bg-white/20"
          aria-label="閉じる"
        >
          <CancelIcon className="w-[16px] h-[16px]" />
        </button>
      )}
    </div>
  );
}
