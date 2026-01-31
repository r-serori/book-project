import { z } from 'zod';

/**
 * APIレスポンス用スキーマ
 */
export const contentSchema = z.object({
  id: z.number(),
  title: z.string().nullable().optional(),
  body: z.string().nullable().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type Content = z.infer<typeof contentSchema>;

/**
 * 一覧取得用
 */
export const contentListSchema = z.array(contentSchema);

export type ContentList = z.infer<typeof contentListSchema>;

/**
 * 作成リクエスト用
 */
export const createContentSchema = z.object({
  title: z.string().optional(),
  body: z.string().optional(),
});

export type CreateContentInput = z.infer<typeof createContentSchema>;

/**
 * 更新リクエスト用
 */
export const updateContentSchema = z.object({
  title: z.string().optional(),
  body: z.string().optional(),
});

export type UpdateContentInput = z.infer<typeof updateContentSchema>;
