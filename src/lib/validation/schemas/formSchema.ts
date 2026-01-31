import { z } from 'zod';

export const titleSchema = z
  .string()
  .min(1, 'タイトルは1文字以上で入力してください')
  .max(50, 'タイトルは50文字以下で入力してください');

export const bodySchema = z
  .string()
  .min(10, '本文は10文字以上で入力してください')
  .max(2000, '本文は2000文字以下で入力してください');

/**
 * 保存時のフォームバリデーション
 */
export const contentFormSchema = z.object({
  title: titleSchema,
  body: bodySchema,
});

export type ContentFormInput = z.infer<typeof contentFormSchema>;

export const validateTitle = (title: string) => {
  const result = titleSchema.safeParse(title);
  return {
    isValid: result.success,
    error: result.success ? null : result.error.issues[0]?.message,
  };
};

export const validateBody = (body: string) => {
  const result = bodySchema.safeParse(body);
  return {
    isValid: result.success,
    error: result.success ? null : result.error.issues[0]?.message,
  };
};
