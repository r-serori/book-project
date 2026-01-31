import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContentTextarea } from './ContentTextarea';

describe('ContentTextarea', () => {
  const defaultProps = {
    isEditMode: false,
    value: '',
    onChange: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('レンダリング', () => {
    it('textareaをレンダリングする', () => {
      render(<ContentTextarea {...defaultProps} />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('idが正しく設定される', () => {
      render(<ContentTextarea {...defaultProps} />);
      expect(screen.getByRole('textbox')).toHaveAttribute(
        'id',
        'content-textarea'
      );
    });

    it('valueを正しく表示する', () => {
      render(
        <ContentTextarea {...defaultProps} value="テスト本文です。" />
      );
      expect(screen.getByRole('textbox')).toHaveValue('テスト本文です。');
    });

    it('placeholderを表示する', () => {
      render(<ContentTextarea {...defaultProps} isEditMode={true} />);
      expect(screen.getByPlaceholderText('本文を入力')).toBeInTheDocument();
    });
  });

  describe('編集モード', () => {
    it('isEditMode=falseの場合、textareaがdisabledになる', () => {
      render(<ContentTextarea {...defaultProps} isEditMode={false} />);
      expect(screen.getByRole('textbox')).toBeDisabled();
    });

    it('isEditMode=trueの場合、textareaが編集可能になる', () => {
      render(<ContentTextarea {...defaultProps} isEditMode={true} />);
      expect(screen.getByRole('textbox')).toBeEnabled();
    });

    it('isEditMode=falseの場合、readOnlyがtrueになる', () => {
      render(<ContentTextarea {...defaultProps} isEditMode={false} />);
      expect(screen.getByRole('textbox')).toHaveAttribute('readonly');
    });

    it('isEditMode=trueの場合、readOnlyがfalseになる', () => {
      render(<ContentTextarea {...defaultProps} isEditMode={true} />);
      expect(screen.getByRole('textbox')).not.toHaveAttribute('readonly');
    });
  });

  describe('入力処理', () => {
    it('編集モードで入力するとonChangeが呼ばれる', async () => {
      const user = userEvent.setup();
      const handleChange = jest.fn();
      render(
        <ContentTextarea
          {...defaultProps}
          isEditMode={true}
          onChange={handleChange}
        />
      );

      await user.type(screen.getByRole('textbox'), 'テスト');
      // userEventは1文字ずつ入力するため、3回呼ばれる
      expect(handleChange).toHaveBeenCalled();
    });

    it('onChangeに入力値が渡される', async () => {
      const user = userEvent.setup();
      const handleChange = jest.fn();
      render(
        <ContentTextarea
          {...defaultProps}
          isEditMode={true}
          onChange={handleChange}
        />
      );

      const textarea = screen.getByRole('textbox');
      await user.type(textarea, 'A');

      // 最後のonChange呼び出しで"A"が渡される
      expect(handleChange).toHaveBeenLastCalledWith('A');
    });

    it('読み取り専用モードでは入力できない', async () => {
      const user = userEvent.setup();
      const handleChange = jest.fn();
      render(
        <ContentTextarea
          {...defaultProps}
          isEditMode={false}
          value="初期値"
          onChange={handleChange}
        />
      );

      const textarea = screen.getByRole('textbox');
      await user.click(textarea);
      await user.type(textarea, '追加テキスト');

      // disabledなので入力イベントは発生しない
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  const errorMessage = '本文は10文字以上で入力してください';

  describe('エラー表示', () => {
    it('errorがない場合、エラーメッセージを表示しない', () => {
      render(<ContentTextarea {...defaultProps} isEditMode={true} />);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('errorがnullの場合、エラーメッセージを表示しない', () => {
      render(
        <ContentTextarea {...defaultProps} isEditMode={true} error={null} />
      );
      expect(
        screen.queryByText(errorMessage)
      ).not.toBeInTheDocument();
    });

    it('errorがある場合、エラーメッセージを表示する', () => {
      render(
        <ContentTextarea
          {...defaultProps}
          isEditMode={true}
          error={errorMessage}
        />
      );
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });

    it('エラー時にボーダーが赤くなる', () => {
      render(
        <ContentTextarea
          {...defaultProps}
          isEditMode={true}
          error={errorMessage}
        />
      );
      const textarea = screen.getByRole('textbox');
      expect(textarea).toHaveClass('border-red-500');
    });

    it('エラーなしでブランドカラーのボーダーになる', () => {
      render(
        <ContentTextarea {...defaultProps} isEditMode={true} error={null} />
      );
      const textarea = screen.getByRole('textbox');
      expect(textarea).toHaveClass('border-brand');
    });
  });

  describe('スタイル', () => {
    it('編集モードで正しいボーダースタイルが適用される', () => {
      render(
        <ContentTextarea {...defaultProps} isEditMode={true} />
      );
      const textarea = screen.getByRole('textbox');
      expect(textarea).toHaveClass('border');
    });

    it('読み取り専用モードでボーダーが透明になる', () => {
      render(
        <ContentTextarea {...defaultProps} isEditMode={false} />
      );
      const textarea = screen.getByRole('textbox');
      expect(textarea).toHaveClass('border-transparent');
    });
  });

  describe('長文入力', () => {
    it('長い本文を正しく表示する', () => {
      const longText = 'a'.repeat(2000);
      render(
        <ContentTextarea {...defaultProps} isEditMode={false} value={longText} />
      );
      expect(screen.getByRole('textbox')).toHaveValue(longText);
    });

    it('改行を含む本文を正しく表示する', () => {
      const textWithNewlines = '1行目\n2行目\n3行目';
      render(
        <ContentTextarea
          {...defaultProps}
          isEditMode={false}
          value={textWithNewlines}
        />
      );
      expect(screen.getByRole('textbox')).toHaveValue(textWithNewlines);
    });
  });
});
