import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { ICON_MAP, type IconName } from '../icons';

export type ButtonVariant = 'primary' | 'normal' | 'secondary';
export type ButtonShape = 'square' | 'rectangle';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  shape?: ButtonShape;
  icon?: IconName;
  children?: ReactNode;
}

const variantStyles: Record<ButtonVariant, string[]> = {
  primary: [
    'bg-brand',
    'enabled:hover:bg-brand-hover',
    'enabled:active:bg-brand-pressed',
    'text-white',
  ],
  normal: [
    'bg-gray-400',
    'enabled:hover:bg-gray-500',
    'enabled:active:bg-gray-600',
    'text-white',
  ],
  secondary: [
    'bg-white',
    'enabled:hover:bg-gray-300',
    'enabled:active:bg-gray-400',
    'border border-brand',
    'text-brand',
  ],
};

const shapeStyles: Record<ButtonShape, string> = {
  square: 'min-w-[40px] h-[40px]',
  rectangle: 'w-[90px] h-[40px]',
};

export function Button({
  variant = 'primary',
  shape = 'square',
  icon,
  children,
  className = '',
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  const IconComponent = icon ? ICON_MAP[icon] : null;

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex flex-col items-center justify-center',
        'rounded-sm',
        'px-[4.5px] pb-spacing-sm',
        'transition-colors duration-150',
        'enabled:cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantStyles[variant],
        shapeStyles[shape],
        className
      )}
      {...props}
    >
      {IconComponent && (
        <span className="mb-0.5 flex h-[24px] w-[24px] items-center justify-center">
          <IconComponent />
        </span>
      )}
      {children && (
        <span className="text-center text-minimum font-bold leading-[10px]">
          {children}
        </span>
      )}
    </button>
  );
}
