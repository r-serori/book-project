import Image from 'next/image';
import type { IconProps } from './index';
import { cn } from '@/lib/utils';
export function PlusIcon({ className = '' }: IconProps) {
  return (
    <Image
      src="/icons/+.svg"
      alt="追加"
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
