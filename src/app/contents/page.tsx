'use client';

import { ContentsSidebar } from '@/components/features/Contents/Sidebar/ContentsSidebar';
import { MobileHeader } from '@/components/features/Contents/MobileHeader/MobileHeader';
import { useContents } from '@/hooks/useContents';
import { Editor } from '@/components/features/Contents/Editor/Editor';
import { useState, useCallback } from 'react';
import type { Content } from '@/lib/validation/schemas/contentSchema';
import { cn } from '@/lib/utils';

export default function ContentPage() {
  const { data: contents, isLoading } = useContents();

  const [activeContentId, setActiveContentId] = useState<number | null>(null);
  const [isCreatingMode, setIsCreatingMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSidebarToggle = useCallback(() => {
    setIsSidebarOpen((prev) => !prev);
  }, []);

  const handleSidebarClose = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const handleContentCreate = useCallback(() => {
    setActiveContentId(null);
    setIsCreatingMode(true);
  }, []);

  const handleContentSelect = useCallback(
    (id: number) => {
      // 新規作成中は選択を無視
      if (isCreatingMode) {
        return;
      }
      setActiveContentId(id);
    },
    [isCreatingMode],
  );

  const handleCreateSuccess = useCallback((newContent: Content) => {
    setIsCreatingMode(false);
    setActiveContentId(newContent.id);
  }, []);

  const handleCreateCancel = useCallback(() => {
    setIsCreatingMode(false);
  }, []);

  const handleDeleteComplete = useCallback(
    (deletedIds: number[]) => {
      // 現在選択中のコンテンツが削除された場合、選択を解除
      if (activeContentId && deletedIds.includes(activeContentId)) {
        setActiveContentId(null);
      }
    },
    [activeContentId],
  );

  return (
    <div className="flex h-full overflow-hidden">
      {/* モバイルヘッダー（md以下で表示） */}
      <MobileHeader isOpen={isSidebarOpen} onToggle={handleSidebarToggle} />

      <ContentsSidebar
        activeContentId={activeContentId}
        contents={contents || []}
        isLoading={isLoading}
        isOpen={isSidebarOpen}
        onClose={handleSidebarClose}
        onContentSelect={handleContentSelect}
        onContentCreate={handleContentCreate}
        onDeleteComplete={handleDeleteComplete}
      />

      {/* メインコンテンツエリア */}
      {/* flex-col を追加し、縦並びのレイアウトにする */}
      <div
        className={cn(
          'relative h-full flex-1 overflow-hidden flex flex-col',
          // レスポンシブパディング
          'px-4 pt-4',
          'md:px-6 md:pt-6',
          'lg:px-[40px] lg:pt-[30px]',
          // モバイルヘッダー分のマージン
          'max-md:mt-14',
        )}
      >
        {/* Editorエリア: flex-1 で残りの高さを全て埋める。min-h-0 でスクロールを可能にする */}
        {/* w-full max-w-[1080px] で、最大幅を制限しつつ、画面幅に合わせて伸縮させる */}
        <div className="flex-1 min-h-0 w-full max-w-[1080px] flex flex-col">
          <Editor
            activeContentId={activeContentId}
            isCreatingMode={isCreatingMode}
            onCreateSuccess={handleCreateSuccess}
            onCreateCancel={handleCreateCancel}
          />
        </div>

        {/* フッターエリア: flex-none で高さを確保 */}
        <div className="flex items-center justify-between min-h-[60px] flex-none w-full max-w-[1080px]">
          <span className="text-caption">Copyright © 2021 Sample</span>
          <span className="text-caption">運営会社</span>
        </div>
      </div>
    </div>
  );
}
