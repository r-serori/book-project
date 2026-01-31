import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Editor } from './Editor';
import { useContent, useUpdateContent } from '@/hooks/useContents';
import { useCreateContent } from '@/hooks/useContents';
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

const mockUseContent = useContent as jest.Mock;
const mockUseCreateContent = useCreateContent as jest.Mock;
const mockUseUpdateContent = useUpdateContent as jest.Mock;
const mockUseToast = useToast as jest.Mock;

describe('Editor Component', () => {
  const mockShowToast = jest.fn();
  const mockCreateMutate = jest.fn();
  const mockUpdateMutate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseToast.mockReturnValue({ showToast: mockShowToast });
    mockUseCreateContent.mockReturnValue({ mutateAsync: mockCreateMutate, isPending: false });
    mockUseUpdateContent.mockReturnValue({ mutateAsync: mockUpdateMutate, isPending: false });
    mockUseContent.mockReturnValue({ data: null });
  });

  it('未選択時はメッセージを表示', () => {
    render(<Editor activeContentId={null} />);
    expect(screen.getByText('コンテンツを選択するか、新しいページを作成してください')).toBeInTheDocument();
  });

  it('閲覧モード: タイトルと本文を表示', () => {
    mockUseContent.mockReturnValue({
      data: { id: 1, title: 'タイトル', body: '本文です。十分な長さ。' },
    });
    render(<Editor activeContentId={1} />);

    expect(screen.getByText('タイトル')).toBeInTheDocument();
    expect(screen.getByDisplayValue('本文です。十分な長さ。')).toBeInTheDocument();
  });

  it('編集モード: タイトルを編集して保存', async () => {
    mockUseContent.mockReturnValue({
      data: { id: 1, title: '旧タイトル', body: '本文です。十分な長さ。' },
    });
    const user = userEvent.setup();
    render(<Editor activeContentId={1} />);

    const editBtn = screen.getByRole('button', { name: 'Edit title' });
    await user.click(editBtn);

    const input = screen.getByPlaceholderText('タイトルを入力');
    await user.clear(input);
    await user.type(input, '新タイトル');

    await user.click(screen.getByRole('button', { name: 'Save title' }));

    expect(mockUpdateMutate).toHaveBeenCalledWith({
      id: 1,
      data: { title: '新タイトル' },
    });
  });

  it('編集モード: 本文を編集して保存', async () => {
    mockUseContent.mockReturnValue({
      data: { id: 1, title: 'タイトル', body: '旧本文です。十分な長さ。' },
    });
    const user = userEvent.setup();
    render(<Editor activeContentId={1} />);

    const editBtn = screen.getByRole('button', { name: 'Edit content' });
    await user.click(editBtn);

    // 入力（10文字以上）
    const textarea = screen.getByPlaceholderText('本文を入力');
    await user.clear(textarea);
    await user.type(textarea, '新本文です。十分な長さ。');

    await user.click(screen.getByRole('button', { name: 'Save content' }));

    expect(mockUpdateMutate).toHaveBeenCalledWith({
      id: 1,
      data: { body: '新本文です。十分な長さ。' },
    });
  });

  it('編集モード: タイトル51文字でバリデーションエラー（境界超過）', async () => {
    mockUseContent.mockReturnValue({
      data: { id: 1, title: '旧タイトル', body: '本文です。十分な長さ。' },
    });
    const user = userEvent.setup();
    render(<Editor activeContentId={1} />);

    await user.click(screen.getByRole('button', { name: 'Edit title' }));
    const input = screen.getByPlaceholderText('タイトルを入力');
    await user.clear(input);
    await user.type(input, 'a'.repeat(51));

    await user.click(screen.getByRole('button', { name: 'Save title' }));

    expect(screen.getByText('タイトルは50文字以下で入力してください')).toBeInTheDocument();
    expect(mockUpdateMutate).not.toHaveBeenCalled();
  });

  it('編集モード: 本文9文字でバリデーションエラー（境界未満）', async () => {
    mockUseContent.mockReturnValue({
      data: { id: 1, title: 'タイトル', body: '本文です。十分な長さ。' },
    });
    const user = userEvent.setup();
    render(<Editor activeContentId={1} />);

    await user.click(screen.getByRole('button', { name: 'Edit content' }));
    const textarea = screen.getByPlaceholderText('本文を入力');
    await user.clear(textarea);
    await user.type(textarea, '9文字です');

    await user.click(screen.getByRole('button', { name: 'Save content' }));

    expect(screen.getByText('本文は10文字以上で入力してください')).toBeInTheDocument();
    expect(mockUpdateMutate).not.toHaveBeenCalled();
  });

  it('新規作成モード: タイトルのバリデーションエラー', async () => {
    const user = userEvent.setup();
    render(<Editor activeContentId={null} isCreatingMode={true} />);
    await user.click(screen.getByRole('button', { name: 'Create new content' }));

    expect(screen.getByText('タイトルは1文字以上で入力してください')).toBeInTheDocument();
    expect(mockCreateMutate).not.toHaveBeenCalled();
  });

  it('新規作成モード: 本文のバリデーションエラー', async () => {
    const user = userEvent.setup();
    render(<Editor activeContentId={null} isCreatingMode={true} />);
    await user.click(screen.getByRole('button', { name: 'Create new content' }));

    expect(screen.getByText('本文は10文字以上で入力してください')).toBeInTheDocument();
    expect(mockCreateMutate).not.toHaveBeenCalled();
  });

  it('新規作成モード: タイトル50文字で作成できる（境界値）', async () => {
    mockCreateMutate.mockResolvedValue({ id: 1, title: 'a'.repeat(50), body: '0123456789' });
    const user = userEvent.setup();
    render(<Editor activeContentId={null} isCreatingMode={true} />);

    await user.type(screen.getByPlaceholderText('タイトルを入力'), 'a'.repeat(50));
    await user.type(screen.getByPlaceholderText('本文を入力'), '0123456789');
    await user.click(screen.getByRole('button', { name: 'Create new content' }));

    expect(mockCreateMutate).toHaveBeenCalledWith({
      title: 'a'.repeat(50),
      body: '0123456789',
    });
  });

  it('新規作成モード: タイトル51文字でバリデーションエラー（境界超過）', async () => {
    const user = userEvent.setup();
    render(<Editor activeContentId={null} isCreatingMode={true} />);

    await user.type(screen.getByPlaceholderText('タイトルを入力'), 'a'.repeat(51));
    await user.type(screen.getByPlaceholderText('本文を入力'), '0123456789');
    await user.click(screen.getByRole('button', { name: 'Create new content' }));

    expect(screen.getByText('タイトルは50文字以下で入力してください')).toBeInTheDocument();
    expect(mockCreateMutate).not.toHaveBeenCalled();
  });

  it('新規作成モード: 本文2000文字で作成できる（境界値）', async () => {
    const body2000 = 'a'.repeat(2000);
    mockCreateMutate.mockResolvedValue({ id: 1, title: 'タイトル', body: body2000 });
    const user = userEvent.setup();
    render(<Editor activeContentId={null} isCreatingMode={true} />);

    await user.type(screen.getByPlaceholderText('タイトルを入力'), 'タイトル');
    fireEvent.change(screen.getByPlaceholderText('本文を入力'), {
      target: { value: body2000 },
    });
    await user.click(screen.getByRole('button', { name: 'Create new content' }));

    expect(mockCreateMutate).toHaveBeenCalledWith({
      title: 'タイトル',
      body: body2000,
    });
  });

  it('新規作成モード: 本文2001文字でバリデーションエラー（境界超過）', async () => {
    const user = userEvent.setup();
    render(<Editor activeContentId={null} isCreatingMode={true} />);

    await user.type(screen.getByPlaceholderText('タイトルを入力'), 'タイトル');
    fireEvent.change(screen.getByPlaceholderText('本文を入力'), {
      target: { value: 'a'.repeat(2001) },
    });
    await user.click(screen.getByRole('button', { name: 'Create new content' }));

    expect(screen.getByText('本文は2000文字以下で入力してください')).toBeInTheDocument();
    expect(mockCreateMutate).not.toHaveBeenCalled();
  });
});
