import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt || ''} />;
  },
}));

describe('Button', () => {
  describe('レンダリング', () => {
    it('childrenを正しくレンダリングする', () => {
      render(<Button>Save</Button>);
      expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    });

    it("デフォルトでtype='button'を持つ", () => {
      render(<Button>Click</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
    });

    it("type='submit'を指定できる", () => {
      render(<Button type="submit">Submit</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
    });
  });

  describe('variant', () => {
    it('デフォルトでprimaryスタイルを適用する', () => {
      render(<Button>Primary</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-brand');
    });

    it("variant='normal'でgrayスタイルを適用する", () => {
      render(<Button variant="normal">Normal</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-gray-400');
    });

    it("variant='secondary'でoutlineスタイルを適用する", () => {
      render(<Button variant="secondary">Secondary</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-white');
      expect(button).toHaveClass('border-brand');
    });
  });

  describe('shape', () => {
    it('デフォルトでsquareサイズを適用する', () => {
      render(<Button>Square</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('min-w-[40px]');
      expect(button).toHaveClass('h-[40px]');
    });

    it("shape='rectangle'で長方形サイズを適用する", () => {
      render(<Button shape="rectangle">Rectangle</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('w-[90px]');
      expect(button).toHaveClass('h-[40px]');
    });
  });

  describe('icon', () => {
    it('iconを指定するとアイコンがレンダリングされる', () => {
      render(<Button icon="edit" >Edit</Button>);
      const img = screen.getByRole('img', { name: '編集' });
      expect(img).toBeInTheDocument();
    });

    it('iconなしでもボタンが正しくレンダリングされる', () => {
      render(<Button>No Icon</Button>);
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });

    it('childrenなし、iconのみでもレンダリングできる', () => {
      render(<Button icon="save" aria-label="Save" />);
      expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    });
  });

  describe('disabled状態', () => {
    it('disabledの場合、ボタンが無効化される', () => {
      render(<Button disabled>Disabled</Button>);
      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('disabledの場合、クリックイベントが発火しない', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(
        <Button disabled onClick={handleClick}>
          Disabled
        </Button>
      );
      await user.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('disabledでない場合、ボタンが有効', () => {
      render(<Button>Enabled</Button>);
      expect(screen.getByRole('button')).toBeEnabled();
    });
  });

  describe('クリックイベント', () => {
    it('クリック時にonClickが呼ばれる', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click Me</Button>);

      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('複数回クリックで複数回呼ばれる', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click Me</Button>);

      await user.click(screen.getByRole('button'));
      await user.click(screen.getByRole('button'));
      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(3);
    });
  });

  describe('カスタムクラス', () => {
    it('追加のclassNameを適用できる', () => {
      render(<Button className="custom-class">Custom</Button>);
      expect(screen.getByRole('button')).toHaveClass('custom-class');
    });
  });

  describe('アクセシビリティ', () => {
    it('aria-labelを指定できる', () => {
      render(<Button aria-label="Save Button" icon="save" />);
      expect(
        screen.getByRole('button', { name: 'Save Button' })
      ).toBeInTheDocument();
    });

    it('idを指定できる', () => {
      render(<Button id="submit-btn">Submit</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('id', 'submit-btn');
    });
  });
});
