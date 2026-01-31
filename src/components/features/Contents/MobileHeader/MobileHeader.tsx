'use client';

import { HamburgerIcon } from '@/components/ui/icons/HamburgerIcon';
import { cn } from '@/lib/utils';

export interface MobileHeaderProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function MobileHeader({ isOpen, onToggle }: MobileHeaderProps) {
  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-30',
        'flex h-14 items-center justify-between',
        'border-b border-gray-200 bg-white px-4',
        'md:hidden',
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          'flex h-10 w-10 items-center justify-center',
          'rounded-md text-gray-600',
          'hover:bg-gray-100 active:bg-gray-200',
          'transition-colors',
        )}
        aria-label="メニューを開く"
        aria-expanded={isOpen}
      >
        <HamburgerIcon />
      </button>

      <p className="text-lg font-bold text-text-title">Service Name</p>

      <div className="h-10 w-10" />
    </header>
  );
}
