import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContentPage from './page';
import { useContents, useCreateContent, useDeleteContent } from '@/hooks/useContents';
import { useContent, useUpdateContent } from '@/hooks/useContents';
import { useToast } from '@/hooks/useToast';

jest.mock('@/hooks/useContents');
jest.mock('@/hooks/useToast');

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt || ''} />;
  },
}));

const mockUseContents = useContents as jest.Mock;
const mockUseContent = useContent as jest.Mock;
const mockUseCreateContent = useCreateContent as jest.Mock;
const mockUseUpdateContent = useUpdateContent as jest.Mock;
const mockUseDeleteContent = useDeleteContent as jest.Mock;
const mockUseToast = useToast as jest.Mock;

describe('ContentPage (Integration)', () => {
  const mockShowToast = jest.fn();

  const mockContentsData = [
    { id: 1, title: '記事1', body: '本文1です', createdAt: '', updatedAt: '' },
    { id: 2, title: '記事2', body: '本文2です', createdAt: '', updatedAt: '' },
  ];

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseToast.mockReturnValue({ showToast: mockShowToast });

    mockUseContents.mockReturnValue({
      data: mockContentsData,
      isLoading: false,
    });

    mockUseContent.mockImplementation((id: number | null) => {
      const content = mockContentsData.find((c) => c.id === id);
      return {
        data: content || null,
        isLoading: false,
      };
    });

    mockUseCreateContent.mockReturnValue({ mutateAsync: jest.fn(), isPending: false });
    mockUseUpdateContent.mockReturnValue({ mutateAsync: jest.fn(), isPending: false });
    mockUseDeleteContent.mockReturnValue({ mutateAsync: jest.fn(), isPending: false });
  });

  it('初期表示: サイドバーに記事一覧が表示され、エディタは未選択状態', () => {
    render(<ContentPage />);

    // サイドバー記事タイトルが表示されていることを確認
    expect(screen.getByText('記事1')).toBeInTheDocument();
    expect(screen.getByText('記事2')).toBeInTheDocument();

    // エディタが未選択状態であることを確認
    expect(
      screen.getByText('コンテンツを選択するか、新しいページを作成してください')
    ).toBeInTheDocument();
  });

  it('連携テスト: サイドバーの記事をクリックすると、エディタにその内容が表示される', async () => {
    const user = userEvent.setup();
    render(<ContentPage />);

    const sidebarItems = screen.getAllByText('記事1');
    await user.click(sidebarItems[0]);

    const titleElements = screen.getAllByText('記事1');
    const editorTitle = titleElements.find((el) => el.tagName === 'P');
    expect(editorTitle).toBeInTheDocument();
    expect(screen.getByDisplayValue('本文1です')).toBeInTheDocument();
  });

  it('連携テスト: 新規作成フロー', async () => {
    const user = userEvent.setup();

    const mockCreate = jest.fn().mockResolvedValue({
      id: 3,
      title: '新規タイトル',
      body: '新規本文です',
    });
    mockUseCreateContent.mockReturnValue({ mutateAsync: mockCreate, isPending: false });

    render(<ContentPage />);

    // サイドバーの "Edit" ボタンをクリックして編集モードへ
    await user.click(screen.getByRole('button', { name: 'Edit list items' }));

    // "New Page" ボタンをクリック
    await user.click(screen.getByRole('button', { name: 'New Page' }));

    // エディタが新規作成モード（空欄）になっているか確認
    const titleInput = screen.getByPlaceholderText('タイトルを入力');
    const bodyInput = screen.getByPlaceholderText('本文を入力');
    expect(titleInput).toHaveValue('');
    expect(bodyInput).toHaveValue('');

    // 入力して保存
    await user.type(titleInput, '新規タイトル');
    await user.type(bodyInput, '新規本文です。十分な長さ。');

    // Createボタンをクリック
    await user.click(screen.getByRole('button', {
      name: 'Create new content'
    }));

    // APIが正しい引数で呼ばれたか確認
    expect(mockCreate).toHaveBeenCalledWith({
      title: '新規タイトル',
      body: '新規本文です。十分な長さ。',
    });

    // 成功後、トーストが表示されるか
    await waitFor(() => {
      expect(mockShowToast).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'success' })
      );
    });
  });

  it('連携テスト: 記事の削除', async () => {
    const user = userEvent.setup();
    const mockDelete = jest.fn().mockResolvedValue(undefined);
    mockUseDeleteContent.mockReturnValue({ mutateAsync: mockDelete, isPending: false });

    render(<ContentPage />);

    // サイドバー編集モードへ
    await user.click(screen.getByRole('button', { name: 'Edit list items' }));

    // 記事1の削除ボタンをクリック
    const deleteBtn = screen.getByRole('button', { name: '記事1を削除' });
    await user.click(deleteBtn);

    // 完了(Done)ボタンを押して削除確定
    await user.click(screen.getByRole('button', { name: 'Done' }));

    // 削除APIが呼ばれたか
    expect(mockDelete).toHaveBeenCalledWith(1);

    // トースト確認
    await waitFor(() => {
      expect(mockShowToast).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'success' })
      );
    });
  });
});
