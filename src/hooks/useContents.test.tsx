import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  useContents,
  useContent,
  useCreateContent,
  useUpdateContent,
  useDeleteContent,
} from './useContents';
import { contentApi } from '@/lib/api/content';
import type { ReactNode } from 'react';

jest.mock('@/lib/api/content', () => ({
  contentApi: {
    getAll: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
}));

const mockContentApi = contentApi as jest.Mocked<typeof contentApi>;

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
      mutations: { retry: false },
    },
  });
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  };
}

describe('useContents Hooks', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('useContents (List)', () => {
    it('一覧取得', async () => {
      mockContentApi.getAll.mockResolvedValue([]);
      const { result } = renderHook(() => useContents(), { wrapper: createWrapper() });
      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(result.current.data).toEqual([]);
    });
  });

  describe('useContent (Single)', () => {
    it('単一取得', async () => {
      const mockContent = {
        id: 1,
        title: 'テスト',
        body: '本文です。十分な長さ。',
        createdAt: '',
        updatedAt: '',
      };
      mockContentApi.getById.mockResolvedValue(mockContent);
      const { result } = renderHook(() => useContent(1), { wrapper: createWrapper() });
      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(result.current.data).toEqual(mockContent);
    });

    it('IDがnullの場合は取得しない', async () => {
      const { result } = renderHook(() => useContent(null), { wrapper: createWrapper() });
      expect(result.current.fetchStatus).toBe('idle');
      expect(mockContentApi.getById).not.toHaveBeenCalled();
    });
  });

  describe('Mutations', () => {
    it('新規作成', async () => {
      mockContentApi.create.mockResolvedValue({
        id: 1,
        title: 'テストタイトル',
        body: 'テスト本文です。十分な長さ。',
        createdAt: '',
        updatedAt: '',
      });
      const { result } = renderHook(() => useCreateContent(), { wrapper: createWrapper() });

      result.current.mutate({ title: 'テストタイトル', body: 'テスト本文です。十分な長さ。' });
      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(mockContentApi.create).toHaveBeenCalledWith(
        { title: 'テストタイトル', body: 'テスト本文です。十分な長さ。' },
        expect.anything()
      );
    });

    it('更新', async () => {
      mockContentApi.update.mockResolvedValue({
        id: 1,
        title: '更新後タイトル',
        body: 'Body',
        createdAt: '',
        updatedAt: '',
      });
      const { result } = renderHook(() => useUpdateContent(), { wrapper: createWrapper() });

      result.current.mutate({ id: 1, data: { title: '更新後タイトル' } });
      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(mockContentApi.update).toHaveBeenCalledWith(1, { title: '更新後タイトル' });
    });

    it('削除', async () => {
      mockContentApi.delete.mockResolvedValue(undefined);
      const { result } = renderHook(() => useDeleteContent(), { wrapper: createWrapper() });

      result.current.mutate(1);
      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(mockContentApi.delete).toHaveBeenCalledWith(1, expect.anything());
    });
  });
});
