import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconButton } from './IconButton';

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt || ''} />;
  },
}));

describe('IconButton', () => {
  describe('レンダリング', () => {
    it('アイコンボタンをレンダリングする', () => {
      render(<IconButton id="plus-btn" icon="plus" aria-label="追加" />);
      expect(screen.getByRole('button', { name: '追加' })).toBeInTheDocument();
    });

    it('指定されたアイコンを表示する', () => {
      render(<IconButton id="delete-btn" icon="delete" aria-label="Delete" />);
      const img = screen.getByRole('img', { name: '削除' });
      expect(img).toBeInTheDocument();
    });

    it("デフォルトでtype='button'を持つ", () => {
      render(<IconButton id="edit-btn" icon="edit" aria-label="Edit" />);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
    });

    it("type='submit'を指定できる", () => {
      render(<IconButton id="save-btn" icon="save" aria-label="Save" type="submit" />);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
    });
  });

  describe('スタイル', () => {
    it('正しいサイズクラスを適用する', () => {
      render(<IconButton id="plus-btn" icon="plus" aria-label="Add" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-[24px]');
      expect(button).toHaveClass('w-[24px]');
    });

    it('背景色のクラスを適用する', () => {
      render(<IconButton id="plus-btn" icon="plus" aria-label="Add" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-white');
    });

    it('追加のclassNameを適用できる', () => {
      render(
        <IconButton id="plus-btn" icon="plus" aria-label="Add" className="custom-class" />
      );
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });
  });

  describe('disabled状態', () => {
    it('disabledの場合、ボタンが無効化される', () => {
      render(<IconButton id="plus-btn" icon="plus" aria-label="Add" disabled />);
      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('disabledの場合、クリックイベントが発火しない', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(
        <IconButton
          id="plus-btn"
          icon="plus"
          aria-label="Add"
          disabled
          onClick={handleClick}
        />
      );
      await user.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('disabledでない場合、ボタンが有効', () => {
      render(<IconButton id="plus-btn" icon="plus" aria-label="Add" />);
      expect(screen.getByRole('button')).toBeEnabled();
    });
  });

  describe('クリックイベント', () => {
    it('クリック時にonClickが呼ばれる', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(
        <IconButton id="plus-btn" icon="plus" aria-label="Add" onClick={handleClick} />
      );

      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('複数回クリックで複数回呼ばれる', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(
        <IconButton id="delete-btn" icon="delete" aria-label="Delete" onClick={handleClick} />
      );

      await user.click(screen.getByRole('button'));
      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(2);
    });
  });

  describe('各アイコンタイプ', () => {
    const iconTypes = [
      { icon: 'plus', label: '追加' },
      { icon: 'delete', label: '削除' },
      { icon: 'edit', label: '編集' },
      { icon: 'save', label: '保存' },
      { icon: 'done', label: '完了' },
      { icon: 'cancel', label: 'キャンセル' },
    ] as const;

    iconTypes.forEach(({ icon, label }) => {
      it(`icon="${icon}"でボタンがレンダリングされる`, () => {
        render(<IconButton id={`${icon}-btn`} icon={icon} aria-label={label} />);
        expect(
          screen.getByRole('button', { name: label })
        ).toBeInTheDocument();
      });
    });
  });

  describe('アクセシビリティ', () => {
    it('aria-labelが必須である', () => {
      render(<IconButton id="plus-btn" icon="plus" aria-label="Add Button" />);
      expect(
        screen.getByRole('button', { name: 'Add Button' })
      ).toBeInTheDocument();
    });

    it('idを指定できる', () => {
      render(<IconButton id="plus-btn" icon="plus" aria-label="Add Button" />);
      expect(screen.getByRole('button')).toHaveAttribute('id', 'plus-btn');
    });

    it('キーボードでフォーカス可能', async () => {
      const user = userEvent.setup();
      render(<IconButton id="plus-btn" icon="plus" aria-label="Add Button" />);

      await user.tab();
      expect(screen.getByRole('button')).toHaveFocus();
    });

    it('Enterキーでクリックイベントが発火する', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(
        <IconButton id="plus-btn" icon="plus" aria-label="Add Button" onClick={handleClick} />
      );

      await user.tab();
      await user.keyboard('{Enter}');
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('Spaceキーでクリックイベントが発火する', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(
        <IconButton id="plus-btn" icon="plus" aria-label="Add Button" onClick={handleClick} />
      );

      await user.tab();
      await user.keyboard(' ');
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });
});
