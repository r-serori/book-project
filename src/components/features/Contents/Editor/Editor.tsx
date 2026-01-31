'use client';

import { ContentTextarea } from './ContentTextarea';
import { useContent, useUpdateContent, useCreateContent } from '@/hooks/useContents';
import { useToast } from '@/hooks/useToast';
import { Button } from '@/components/ui/Button/Button';
import { useState, useCallback } from 'react';
import type { Content } from '@/lib/validation/schemas/contentSchema';
import {
  validateTitle,
  validateBody,
} from '@/lib/validation/schemas/formSchema';

export interface EditorProps {
  activeContentId: number | null;
  isCreatingMode?: boolean;
  onCreateSuccess?: (newContent: Content) => void;
  onCreateCancel?: () => void;
}

interface EditState {
  title: string;
  body: string;
  titleError: string | null;
  bodyError: string | null;
}

const initialEditState: EditState = {
  title: '',
  body: '',
  titleError: null,
  bodyError: null,
};

export function Editor({
  activeContentId,
  isCreatingMode = false,
  onCreateSuccess,
  onCreateCancel,
}: EditorProps) {
  const [isTitleEditMode, setIsTitleEditMode] = useState(false);
  const [isContentEditMode, setIsContentEditMode] = useState(false);
  const [editState, setEditState] = useState<EditState>(initialEditState);

  const { data: content } = useContent(activeContentId);
  const { mutateAsync: createContent, isPending: isCreating } =
    useCreateContent();
  const { mutateAsync: updateContent, isPending: isUpdating } =
    useUpdateContent();
  const { showToast } = useToast();

  // 派生状態
  const effectiveTitleEditMode = isCreatingMode || isTitleEditMode;
  const effectiveContentEditMode = isCreatingMode || isContentEditMode;

  // 表示値の計算
  const displayTitle = effectiveTitleEditMode
    ? editState.title
    : (content?.title || '');
  const displayBody = effectiveContentEditMode
    ? editState.body
    : (content?.body || '');

  // === バリデーション付き入力ハンドラ ===
  const handleTitleChange = useCallback((value: string) => {
    const validation = validateTitle(value);
    setEditState((prev) => ({
      ...prev,
      title: value,
      titleError: validation.error,
    }));
  }, []);

  const handleBodyChange = useCallback((value: string) => {
    const validation = validateBody(value);
    setEditState((prev) => ({
      ...prev,
      body: value,
      bodyError: validation.error,
    }));
  }, []);

  // === 新規作成 ===
  const handleCreateSave = async () => {
    const titleValidation = validateTitle(editState.title);
    const bodyValidation = validateBody(editState.body);

    if (!titleValidation.isValid || !bodyValidation.isValid) {
      setEditState((prev) => ({
        ...prev,
        titleError: titleValidation.error,
        bodyError: bodyValidation.error,
      }));
      return;
    }

    try {
      const newContent = await createContent({
        title: editState.title,
        body: editState.body,
      });
      setEditState(initialEditState);
      showToast({ type: 'success', message: 'コンテンツを作成しました' });
      onCreateSuccess?.(newContent);
    } catch {
      showToast({ type: 'error', message: 'コンテンツの作成に失敗しました' });
    }
  };

  const handleCreateCancel = () => {
    setEditState(initialEditState);
    onCreateCancel?.();
  };

  // === タイトル編集 ===
  const handleTitleEditStart = () => {
    setEditState((prev) => ({
      ...prev,
      title: content?.title || '',
      titleError: null,
    }));
    setIsTitleEditMode(true);
  };

  const handleTitleSave = async () => {
    if (!activeContentId) return;

    const validation = validateTitle(editState.title);
    if (!validation.isValid) {
      setEditState((prev) => ({ ...prev, titleError: validation.error }));
      return;
    }

    try {
      await updateContent({
        id: activeContentId,
        data: { title: editState.title },
      });
      setIsTitleEditMode(false);
      showToast({ type: 'success', message: 'タイトルを保存しました' });
    } catch {
      showToast({ type: 'error', message: 'タイトルの保存に失敗しました' });
    }
  };

  const handleTitleCancel = () => {
    setEditState((prev) => ({
      ...prev,
      title: '',
      titleError: null,
    }));
    setIsTitleEditMode(false);
  };

  // === コンテンツ編集 ===
  const handleContentEditStart = () => {
    setEditState((prev) => ({
      ...prev,
      body: content?.body || '',
      bodyError: null,
    }));
    setIsContentEditMode(true);
  };

  const handleContentSave = async () => {
    if (!activeContentId) return;

    const validation = validateBody(editState.body);
    if (!validation.isValid) {
      setEditState((prev) => ({ ...prev, bodyError: validation.error }));
      return;
    }

    try {
      await updateContent({
        id: activeContentId,
        data: { body: editState.body },
      });
      setIsContentEditMode(false);
      showToast({ type: 'success', message: '本文を保存しました' });
    } catch {
      showToast({ type: 'error', message: '本文の保存に失敗しました' });
    }
  };

  const handleContentCancel = () => {
    setEditState((prev) => ({
      ...prev,
      body: '',
      bodyError: null,
    }));
    setIsContentEditMode(false);
  };

  // 未選択状態
  if (!isCreatingMode && !activeContentId) {
    return (
      // max-h と w の固定値を削除。親要素いっぱいに広がるように修正
      <div className="flex h-full w-full items-center justify-center rounded-lg bg-bg-light p-[30px]">
        <p className="text-body color-text-secondary">
          コンテンツを選択するか、新しいページを作成してください
        </p>
      </div>
    );
  }

  return (
    // max-h と w の固定値を削除。親要素いっぱいに広がるように修正
    <div className="flex h-full w-full box-border rounded-lg bg-bg-light p-[30px] overflow-hidden">
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Title Section */}
        <div className="flex flex-col">
          {effectiveTitleEditMode ? (
            <input
              id="title-input"
              // 固定幅 w-[910px] を削除し、w-full に変更
              className={`h-[40px] w-full rounded-md bg-white px-[30px] text-title font-bold leading-[40px] color-text-regular focus:outline-none ${editState.titleError
                ? 'border-2 border-red-500'
                : 'border border-brand focus:border-brand'
                }`}
              type="text"
              placeholder="タイトルを入力"
              value={displayTitle}
              onChange={(e) => handleTitleChange(e.target.value)}
            />
          ) : (
            // 固定幅 w-[910px] を削除し、w-full に変更
            <p className="flex h-[40px] w-full items-center rounded-md border border-transparent px-[30px] text-title font-bold leading-[40px] color-text-regular truncate">
              {displayTitle}
            </p>
          )}
          {editState.titleError && effectiveTitleEditMode && (
            <p className="mt-1 px-[30px] text-sm text-red-500">
              {editState.titleError}
            </p>
          )}
        </div>

        {/* Content Section */}
        <ContentTextarea
          isEditMode={effectiveContentEditMode}
          value={displayBody}
          onChange={handleBodyChange}
          error={effectiveContentEditMode ? editState.bodyError : null}
        />
      </div>

      {/* Action Buttons (右側のボタンエリア) */}
      {/* 幅は固定で維持し、shrink-0 で縮まないようにする */}
      <div className="flex w-[140px] shrink-0 flex-col pl-[20px]">
        <div className="flex h-full flex-col gap-[20px]">
          {isCreatingMode ? (
            <div className="flex h-full flex-col justify-end">
              <div className="flex gap-[10px]">
                <Button
                  id="create-cancel-button"
                  shape="square"
                  variant="normal"
                  icon="cancel"
                  aria-label="Cancel create"
                  onClick={handleCreateCancel}
                  disabled={isCreating}
                >
                  Cancel
                </Button>
                <Button
                  id="create-create-button"
                  shape="square"
                  variant="primary"
                  icon="save"
                  aria-label="Create new content"
                  onClick={handleCreateSave}
                  disabled={
                    isCreating || !!editState.titleError || !!editState.bodyError
                  }
                >
                  {isCreating ? 'Creating...' : 'Create'}
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Title Edit Buttons */}
              {isTitleEditMode ? (
                <div className="flex gap-[10px]">
                  <Button
                    id="title-cancel-button"
                    shape="square"
                    variant="normal"
                    icon="cancel"
                    aria-label="Cancel edit title"
                    onClick={handleTitleCancel}
                    disabled={isUpdating}
                  >
                    Cancel
                  </Button>
                  <Button
                    id="title-save-button"
                    shape="square"
                    variant="primary"
                    icon="save"
                    aria-label="Save title"
                    onClick={handleTitleSave}
                    disabled={isUpdating || !!editState.titleError}
                  >
                    {isUpdating ? 'Saving...' : 'Save'}
                  </Button>
                </div>
              ) : (
                <Button
                  id="title-edit-button"
                  aria-label="Edit title"
                  variant="primary"
                  shape="rectangle"
                  icon="edit"
                  onClick={handleTitleEditStart}
                >
                  Edit
                </Button>
              )}

              {/* Content Edit Buttons */}
              {isContentEditMode ? (
                <div className="flex gap-[10px]">
                  <Button
                    id="content-cancel-button"
                    shape="square"
                    variant="normal"
                    icon="cancel"
                    aria-label="Cancel edit content"
                    onClick={handleContentCancel}
                    disabled={isUpdating}
                  >
                    Cancel
                  </Button>
                  <Button
                    id="content-save-button"
                    shape="square"
                    variant="primary"
                    icon="save"
                    aria-label="Save content"
                    onClick={handleContentSave}
                    disabled={isUpdating || !!editState.bodyError}
                  >
                    {isUpdating ? 'Saving...' : 'Save'}
                  </Button>
                </div>
              ) : (
                <Button
                  id="content-edit-button"
                  aria-label="Edit content"
                  variant="primary"
                  shape="rectangle"
                  icon="edit"
                  onClick={handleContentEditStart}
                >
                  Edit
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
