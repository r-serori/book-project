import Image from 'next/image';
import type { IconProps } from './index';
import { cn } from '@/lib/utils';
export function EditIcon({ className = '' }: IconProps) {
  return (
    <Image
      src="/icons/edit.svg"
      alt="編集"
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
