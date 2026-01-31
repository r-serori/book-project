'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/Button/Button';
import { LogoIcon } from '@/components/ui/icons/LogoIcon';
import { cn } from '@/lib/utils';
import type { Content } from '@/lib/validation/schemas/contentSchema';
import { ContentListItem } from './ContentListItem';
import { useDeleteContent } from '@/hooks/useContents';
import { useToast } from '@/hooks/useToast';

export interface ContentsSidebarProps {
  contents: Content[];
  activeContentId?: number | null;
  onContentSelect: (id: number) => void;
  onContentCreate: () => void;
  onDeleteComplete?: (deletedIds: number[]) => void;
  isLoading?: boolean;
  /** モバイル用: サイドバーの開閉状態 */
  isOpen?: boolean;
  /** モバイル用: サイドバーを閉じるコールバック */
  onClose?: () => void;
}

export function ContentsSidebar({
  activeContentId,
  contents,
  onContentSelect,
  onContentCreate,
  onDeleteComplete,
  isLoading = false,
  isOpen = false,
  onClose,
}: ContentsSidebarProps) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [pendingDeleteIds, setPendingDeleteIds] = useState<number[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);

  const { mutateAsync: deleteContent } = useDeleteContent();
  const { showToast } = useToast();

  const handleMarkForDelete = useCallback((id: number) => {
    setPendingDeleteIds((prev) => [...prev, id]);
  }, []);

  const handleCancelDelete = useCallback((id: number) => {
    setPendingDeleteIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const handleDone = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (pendingDeleteIds.length === 0) {
      setIsEditMode(false);
      return;
    }

    setIsDeleting(true);

    try {
      await Promise.all(pendingDeleteIds.map((id) => deleteContent(id)));

      const count = pendingDeleteIds.length;
      showToast({
        type: 'success',
        message: `${count}件のコンテンツを削除しました`,
      });

      onDeleteComplete?.(pendingDeleteIds);
    } catch {
      showToast({
        type: 'error',
        message: 'コンテンツの削除に失敗しました',
      });
    } finally {
      setIsDeleting(false);
      setIsEditMode(false);
      setPendingDeleteIds([]);
    }
  };

  const handleEditStart = () => {
    setIsEditMode(true);
    setPendingDeleteIds([]);
  };

  const handleContentClick = useCallback(
    (id: number) => {
      onContentSelect(id);
      // モバイルでは選択後にサイドバーを閉じる
      onClose?.();
    },
    [onContentSelect, onClose],
  );

  return (
    <>
      {/* モバイル用オーバーレイ */}
      <div
        className={cn('sidebar-overlay md:hidden', isOpen && 'active')}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* サイドバー本体 */}
      <aside
        className={cn(
          'sidebar',
          'flex h-full flex-col',
          'border-r border-sidebar-border bg-bg-white',
          isOpen && 'open',
        )}
      >
        {/* Header */}
        <div className="shrink-0 pl-[40px] pt-[30px] max-md:pl-[20px]">
          <div className="flex h-[32px] w-[200px] items-center justify-between">
            <div className="flex items-center gap-[4px]">
              <LogoIcon />
              <span className="text-title font-bold leading-[24px] tracking-[0]">Service Name</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden pl-[40px] pt-[20px] max-md:pl-[20px]">
          {/* w-[240px] を削除し、padding-right で余白を調整 */}
          <div className="w-full pr-[10px]">
            {isLoading ? (
              <div className="px-3 py-4 text-sm text-text-light">読み込み中...</div>
            ) : contents.length === 0 ? (
              <div className="px-3 py-4 text-sm text-text-light">コンテンツがありません</div>
            ) : (
              <div className="flex flex-col gap-1">
                {contents.map((content) => (
                  <ContentListItem
                    key={content.id}
                    id={content.id}
                    isEditMode={isEditMode}
                    isDeleting={pendingDeleteIds.includes(content.id)}
                    title={content.title || ''}
                    isActive={content.id === activeContentId}
                    onClick={handleContentClick}
                    onDelete={handleMarkForDelete}
                    onCancelDelete={handleCancelDelete}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className={cn(
            'flex shrink-0 items-center justify-end',
            'h-[60px]',
            'w-full',
            'bg-sidebar-footer',
            'pr-[10px]',
          )}
        >
          {isEditMode ? (
            <div className="flex gap-[50px] max-md:gap-3">
              <Button
                id="sidebar-plus-button"
                variant="secondary"
                shape="rectangle"
                icon="plus"
                aria-label="New Page"
                onClick={onContentCreate}
                disabled={isDeleting}
              >
                New Page
              </Button>
              <Button
                id="sidebar-done-button"
                variant="primary"
                shape="rectangle"
                icon="done"
                aria-label="Done"
                onClick={handleDone}
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Done'}
              </Button>
            </div>
          ) : (
            <Button
              id="sidebar-edit-button"
              variant="primary"
              shape="rectangle"
              icon="edit"
              aria-label="Edit list items"
              onClick={handleEditStart}
            >
              Edit
            </Button>
          )}
        </div>
      </aside>
    </>
  );
}
