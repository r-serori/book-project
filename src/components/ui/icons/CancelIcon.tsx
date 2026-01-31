import Image from 'next/image';
import type { IconProps } from './index';
import { cn } from '@/lib/utils';
export function CancelIcon({ className = '' }: IconProps) {
  return (
    <Image
      src="/icons/cancel.svg"
      alt="キャンセル"
      width={24}
      height={24}
      draggable={false}
      className={cn(
        'inline-block',
        className
      )}
    />
  );
}
