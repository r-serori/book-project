import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toast } from './Toast';

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt || ''} />;
  },
}));

describe('Toast', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('表示内容', () => {
    it('メッセージが表示される', () => {
      render(
        <Toast
          id="1"
          type="success"
          message="テストメッセージ"
          onClose={jest.fn()}
        />
      );
      expect(screen.getByText('テストメッセージ')).toBeInTheDocument();
    });

    it('successタイプの場合、緑色のスタイルが適用される', () => {
      render(
        <Toast
          id="1"
          type="success"
          message="Success"
          onClose={jest.fn()}
        />
      );
      const toast = screen.getByRole('alert');
      expect(toast).toHaveClass('bg-green-400');
    });

    it('errorタイプの場合、赤色のスタイルと閉じるボタンが表示される', () => {
      render(
        <Toast
          id="1"
          type="error"
          message="Error"
          onClose={jest.fn()}
        />
      );
      const toast = screen.getByRole('alert');
      expect(toast).toHaveClass('bg-red-500');
      expect(screen.getByRole('button', { name: '閉じる' })).toBeInTheDocument();
    });

    it('successタイプの場合、閉じるボタンは表示されない', () => {
      render(
        <Toast
          id="1"
          type="success"
          message="Success"
          onClose={jest.fn()}
        />
      );
      expect(screen.queryByRole('button', { name: '閉じる' })).not.toBeInTheDocument();
    });
  });

  describe('自動消去（Success）', () => {
    it('3000ms後に自動的にonCloseが呼ばれる', () => {
      const onClose = jest.fn();
      render(
        <Toast
          id="test-id"
          type="success"
          message="Success"
          onClose={onClose}
        />
      );

      // まだ呼ばれていない
      expect(onClose).not.toHaveBeenCalled();

      // 3000ms経過させる
      act(() => {
        jest.advanceTimersByTime(3000);
      });

      // アニメーション用のディレイ (200ms) も考慮
      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(onClose).toHaveBeenCalledWith('test-id');
    });
  });

  describe('手動消去（Error）', () => {
    it('自動的には消えない', () => {
      const onClose = jest.fn();
      render(
        <Toast
          id="test-id"
          type="error"
          message="Error"
          onClose={onClose}
        />
      );

      // 長い時間経過させても
      act(() => {
        jest.advanceTimersByTime(10000);
      });

      // 呼ばれない
      expect(onClose).not.toHaveBeenCalled();
    });

    it('閉じるボタンクリックでonCloseが呼ばれる', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      const onClose = jest.fn();
      render(
        <Toast
          id="test-id"
          type="error"
          message="Error"
          onClose={onClose}
        />
      );

      const closeButton = screen.getByRole('button', { name: '閉じる' });
      await user.click(closeButton);

      // アニメーション待機
      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(onClose).toHaveBeenCalledWith('test-id');
    });
  });
});
