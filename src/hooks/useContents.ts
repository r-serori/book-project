import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { contentApi } from '@/lib/api/content';
import type { ContentFormInput } from '@/lib/validation/schemas/formSchema';

export const contentKeys = {
  all: ['contents'] as const,
  detail: (id: number) => ['contents', id] as const,
};

// コンテンツ一覧取得
export function useContents() {
  return useQuery({
    queryKey: contentKeys.all,
    queryFn: contentApi.getAll,
  });
}

// 単一コンテンツ取得
export function useContent(id: number | null) {
  return useQuery({
    queryKey: contentKeys.detail(id!),
    queryFn: () => contentApi.getById(id!),
    enabled: id !== null,
  });
}

// コンテンツ作成
export function useCreateContent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: contentApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentKeys.all });
    },
  });
}

// コンテンツ更新
export function useUpdateContent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<ContentFormInput> }) =>
      contentApi.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: contentKeys.all });
      queryClient.invalidateQueries({ queryKey: contentKeys.detail(id) });
    },
  });
}

// コンテンツ削除
export function useDeleteContent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: contentApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentKeys.all });
    },
  });
}
