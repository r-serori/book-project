import {
  titleSchema,
  bodySchema,
  contentFormSchema,
  validateTitle,
  validateBody,
  type ContentFormInput,
} from './formSchema';

describe('formSchema', () => {
  describe('titleSchema', () => {
    describe('正常系', () => {
      it('1文字のタイトルを許容する（最小境界値）', () => {
        const result = titleSchema.safeParse('a');
        expect(result.success).toBe(true);
      });

      it('50文字のタイトルを許容する（最大境界値）', () => {
        const title = 'a'.repeat(50);
        const result = titleSchema.safeParse(title);
        expect(result.success).toBe(true);
      });

      it('通常の日本語タイトルを許容する', () => {
        const result = titleSchema.safeParse('はじめてのNext.js');
        expect(result.success).toBe(true);
      });

      it('絵文字を含むタイトルを許容する', () => {
        const result = titleSchema.safeParse('🎉 新機能リリース 🎉');
        expect(result.success).toBe(true);
      });
    });

    describe('異常系', () => {
      it('空文字を拒否する', () => {
        const result = titleSchema.safeParse('');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            'タイトルは1文字以上で入力してください'
          );
        }
      });

      it('51文字のタイトルを拒否する（最大境界値超過）', () => {
        const title = 'a'.repeat(51);
        const result = titleSchema.safeParse(title);
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            'タイトルは50文字以下で入力してください'
          );
        }
      });
    });
  });

  describe('bodySchema', () => {
    describe('正常系', () => {
      it('10文字の本文を許容する（最小境界値）', () => {
        const body = 'a'.repeat(10);
        const result = bodySchema.safeParse(body);
        expect(result.success).toBe(true);
      });

      it('2000文字の本文を許容する（最大境界値）', () => {
        const body = 'a'.repeat(2000);
        const result = bodySchema.safeParse(body);
        expect(result.success).toBe(true);
      });

      it('日本語の長文を許容する', () => {
        const body = 'これはテスト用の本文です。十分な長さがあります。';
        const result = bodySchema.safeParse(body);
        expect(result.success).toBe(true);
      });

      it('改行を含む本文を許容する', () => {
        const body = '1行目\n2行目\n3行目\n4行目';
        const result = bodySchema.safeParse(body);
        expect(result.success).toBe(true);
      });
    });

    describe('異常系', () => {
      it('9文字の本文を拒否する（最小境界値未満）', () => {
        const body = 'a'.repeat(9);
        const result = bodySchema.safeParse(body);
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            '本文は10文字以上で入力してください'
          );
        }
      });

      it('空文字を拒否する', () => {
        const result = bodySchema.safeParse('');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            '本文は10文字以上で入力してください'
          );
        }
      });

      it('2001文字の本文を拒否する（最大境界値超過）', () => {
        const body = 'a'.repeat(2001);
        const result = bodySchema.safeParse(body);
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            '本文は2000文字以下で入力してください'
          );
        }
      });
    });
  });

  describe('contentFormSchema', () => {
    it('有効なフォームデータを許容する', () => {
      const data: ContentFormInput = {
        title: 'テストタイトル',
        body: 'これは10文字以上のテスト本文です。',
      };
      const result = contentFormSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('タイトルが無効な場合に拒否する', () => {
      const data = {
        title: '',
        body: 'これは10文字以上のテスト本文です。',
      };
      const result = contentFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('本文が無効な場合に拒否する', () => {
      const data = {
        title: 'テストタイトル',
        body: '短い',
      };
      const result = contentFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('両方が無効な場合に複数エラーを返す', () => {
      const data = {
        title: '',
        body: '',
      };
      const result = contentFormSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.length).toBeGreaterThanOrEqual(2);
      }
    });
  });

  describe('validateTitle', () => {
    it('有効なタイトルに対してisValid: trueを返す', () => {
      const result = validateTitle('有効なタイトル');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('空のタイトルに対してisValid: falseとエラーメッセージを返す', () => {
      const result = validateTitle('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('タイトルは1文字以上で入力してください');
    });

    it('長すぎるタイトルに対してisValid: falseとエラーメッセージを返す', () => {
      const result = validateTitle('a'.repeat(51));
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('タイトルは50文字以下で入力してください');
    });
  });

  describe('validateBody', () => {
    it('有効な本文に対してisValid: trueを返す', () => {
      const result = validateBody('これは有効な本文です。');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('短すぎる本文に対してisValid: falseとエラーメッセージを返す', () => {
      const result = validateBody('短い本文');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('本文は10文字以上で入力してください');
    });

    it('長すぎる本文に対してisValid: falseとエラーメッセージを返す', () => {
      const result = validateBody('a'.repeat(2001));
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('本文は2000文字以下で入力してください');
    });
  });
});
