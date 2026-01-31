import type { IconProps } from './index';
import Image from 'next/image';
import { cn } from '@/lib/utils';
export function LogoIcon({ className = '' }: IconProps) {
  return (
    <Image
      src="/icons/logo.svg"
      alt="ロゴ"
      width={32}
      height={32}
      draggable={false}
      className={cn(
        'inline-block',
        className
      )}
    />
  );
}
