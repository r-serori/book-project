import Image from 'next/image';
import type { IconProps } from './index';
import { cn } from '@/lib/utils';
export function DoneIcon({ className = '' }: IconProps) {
  return (
    <Image
      src="/icons/done.svg"
      alt="完了"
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
