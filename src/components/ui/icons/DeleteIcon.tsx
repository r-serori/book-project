import Image from 'next/image';
import type { IconProps } from './index';
import { cn } from '@/lib/utils';
export function DeleteIcon({ className = '' }: IconProps) {
  return (
    <Image
      src="/icons/delete.svg"
      alt="削除"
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
