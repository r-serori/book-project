import { cn } from '@/lib/utils';
import type { ChangeEvent } from 'react';

export interface ContentTextareaProps {
  isEditMode: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string | null;
}

export function ContentTextarea({
  isEditMode,
  value,
  onChange,
  placeholder = '本文を入力',
  error,
}: ContentTextareaProps) {
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };

  return (
    <div className="w-full min-h-0 flex-1 flex flex-col pt-[20px]">
      <textarea
        id="content-textarea"
        className={cn(
          // 固定幅 w-[910px] を削除し、w-full に変更
          'w-full min-h-0 flex-1 bg-white rounded-md p-[30px] resize-none outline-none focus:outline-none',
          '[&::-webkit-scrollbar]:w-[8px]',
          '[&::-webkit-scrollbar-track]:bg-transparent',
          '[&::-webkit-scrollbar-thumb]:max-h-[148px]',
          '[&::-webkit-scrollbar-thumb]:bg-gray-300',
          '[&::-webkit-scrollbar-thumb]:rounded-md',
          '[&::-webkit-scrollbar-thumb:hover]:bg-gray-400',
          isEditMode
            ? error
              ? 'border border-red-500'
              : 'border border-brand focus:border-brand'
            : 'border border-transparent'
        )}
        value={value}
        disabled={!isEditMode}
        readOnly={!isEditMode}
        onChange={handleChange}
        placeholder={placeholder}
      />
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
}
