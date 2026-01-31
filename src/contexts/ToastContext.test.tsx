import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToastProvider } from './ToastContext';
import { useToast } from '@/hooks/useToast';

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt || ''} />;
  },
}));

const TestConsumer = () => {
  const { showToast } = useToast();

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={() => showToast({ type: 'success', message: '成功しました' })}
      >
        Show Success
      </button>
      <button
        onClick={() => showToast({ type: 'error', message: '失敗しました' })}
      >
        Show Error
      </button>
    </div>
  );
};

describe('ToastContext Integration', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('統合テスト: 成功トーストを表示し、自動的に消えることを確認', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(
      <ToastProvider>
        <TestConsumer />
      </ToastProvider>
    );

    // Successボタンをクリック
    await user.click(screen.getByRole('button', { name: 'Show Success' }));

    // トーストが表示される
    const toastMessage = await screen.findByText('成功しました');
    expect(toastMessage).toBeInTheDocument();

    // スタイルクラスの確認
    const toast = screen.getByRole('alert');
    expect(toast).toHaveClass('bg-green-400');

    // 自動消去の確認
    act(() => {
      jest.advanceTimersByTime(3200);
    });

    await waitFor(() => {
      expect(screen.queryByText('成功しました')).not.toBeInTheDocument();
    });
  });

  it('統合テスト: エラートーストを表示し、閉じるボタンで消す', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(
      <ToastProvider>
        <TestConsumer />
      </ToastProvider>
    );

    // Errorボタンをクリック
    await user.click(screen.getByRole('button', { name: 'Show Error' }));

    // トーストが表示される
    expect(await screen.findByText('失敗しました')).toBeInTheDocument();

    // エラー用スタイル確認
    const toast = screen.getByRole('alert');
    expect(toast).toHaveClass('bg-red-500');

    // 閉じるボタンが表示されていることを確認
    const closeButton = screen.getByRole('button', { name: '閉じる' });
    expect(closeButton).toBeInTheDocument();

    // 閉じるボタンをクリック
    await user.click(closeButton);

    // アニメーション待機
    act(() => {
      jest.advanceTimersByTime(200);
    });

    // 消えていることを確認
    await waitFor(() => {
      expect(screen.queryByText('失敗しました')).not.toBeInTheDocument();
    });
  });

  it('Providerの外でフックを使うとエラーになる', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => { });

    const BadConsumer = () => {
      useToast();
      return null;
    };

    expect(() => render(<BadConsumer />)).toThrow(
      'useToast must be used within a ToastProvider'
    );

    consoleError.mockRestore();
  });
});
