import Image from 'next/image';
import type { IconProps } from './index';
import { cn } from '@/lib/utils';
export function SaveIcon({ className = '' }: IconProps) {
  return (
    <Image
      src="/icons/save.svg"
      alt="保存"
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
