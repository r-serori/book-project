import { fetcher } from './client';
import {
  contentSchema,
  contentListSchema,
  type Content,
  type ContentList,
  type CreateContentInput,
  type UpdateContentInput,
} from '@/lib/validation/schemas/contentSchema';

export const contentApi = {
  getAll: async (): Promise<ContentList> => {
    const data = await fetcher<unknown>('/content');
    return contentListSchema.parse(data);
  },

  getById: async (id: number): Promise<Content> => {
    const data = await fetcher<unknown>(`/content/${id}`);
    return contentSchema.parse(data);
  },

  create: (data: CreateContentInput) =>
    fetcher<Content>('/content', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: UpdateContentInput) =>
    fetcher<Content>(`/content/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    fetcher<void>(`/content/${id}`, { method: 'DELETE' }),
};
