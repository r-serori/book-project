import { IconButton } from '@/components/ui/IconButton/IconButton';
import { cn } from '@/lib/utils';

export interface ContentListItemProps {
  id: number;
  isEditMode: boolean;
  isDeleting: boolean;
  title: string;
  isActive: boolean;
  onClick: (id: number) => void;
  onDelete: (id: number) => void;
  onCancelDelete: (id: number) => void;
}

export function ContentListItem({
  id,
  isEditMode = false,
  isDeleting = false,
  title,
  isActive = false,
  onClick,
  onDelete,
  onCancelDelete,
}: ContentListItemProps) {
  const handleClick = () => {
    onClick(id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(id);
  };

  const handleCancelDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCancelDelete(id);
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      role="button"
      tabIndex={0}
      className={cn(
        'flex items-center justify-between',
        // w-[239px] を削除し、w-full に変更して親要素の幅に合わせる
        'w-full h-[44px]',
        'pr-spacing-md',
        'rounded-sm',
        'cursor-pointer',
        'transition-colors duration-150',
        isActive
          ? 'bg-bg-light'
          : 'bg-bg-white hover:bg-bg-light',
        isDeleting && 'opacity-50'
      )}
    >
      <span
        className={cn(
          // 固定幅ではなく flex-1 で余白を埋める形にする
          'flex-1 h-6',
          'truncate pl-3',
          isActive && 'font-bold text-sidebar-item-active-text'
        )}
      >
        {title || '無題'}
      </span>
      {/* ボタン群は flex-none でサイズを固定 */}
      <div className="flex items-center flex-none">
        {isDeleting && (
          <IconButton
            id={`content-cancel-delete-button-${id}`}
            icon="cancel"
            aria-label={`${title}の削除をキャンセル`}
            onClick={handleCancelDelete}
            className="m-[10px] bg-red-600 hover:bg-red-700 active:bg-red-800"
          />
        )}
        {!isDeleting && isEditMode && (
          <IconButton
            id={`content-delete-button-${id}`}
            icon="delete"
            aria-label={`${title}を削除`}
            onClick={handleDelete}
            className="m-[10px]"
          />
        )}
      </div>
    </div>
  );
}
