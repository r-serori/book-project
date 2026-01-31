import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { ICON_MAP, type IconName } from '../icons';

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  id: string;
  icon: IconName;
  'aria-label': string;
}

export function IconButton({
  id,
  icon,
  className = '',
  disabled,
  type = 'button',
  ...props
}: IconButtonProps) {
  const IconComponent = ICON_MAP[icon];

  return (
    <button
      id={id}
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center',
        'h-[24px] w-[24px]',
        'rounded-sm',
        'bg-white',
        'transition-colors duration-150',
        'select-none',
        'enabled:cursor-pointer',
        'enabled:hover:bg-gray-300',
        'enabled:active:bg-gray-400',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
      {...props}
    >
      <IconComponent />
    </button>
  );
}
