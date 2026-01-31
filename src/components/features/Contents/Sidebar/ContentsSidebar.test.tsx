import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContentsSidebar } from './ContentsSidebar';
import { useDeleteContent } from '@/hooks/useContents';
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

const mockUseDeleteContent = useDeleteContent as jest.Mock;
const mockUseToast = useToast as jest.Mock;

describe('ContentsSidebar Component', () => {
  const mockContents = [
    { id: 1, title: '記事A', body: '本文', createdAt: '', updatedAt: '' },
    { id: 2, title: '記事B', body: '本文', createdAt: '', updatedAt: '' },
  ];
  const defaultProps = {
    contents: mockContents,
    onContentSelect: jest.fn(),
    onContentCreate: jest.fn(),
    onDeleteComplete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseToast.mockReturnValue({ showToast: jest.fn() });
    mockUseDeleteContent.mockReturnValue({ mutateAsync: jest.fn() });
  });

  it('レンダリング', () => {
    render(<ContentsSidebar {...defaultProps} />);
    expect(screen.getByText('記事A')).toBeInTheDocument();
    expect(screen.getByText('記事B')).toBeInTheDocument();
    expect(screen.getByText('Service Name')).toBeInTheDocument();
  });

  it('クリックイベント', async () => {
    const user = userEvent.setup();
    render(<ContentsSidebar {...defaultProps} />);

    await user.click(screen.getByText('記事A'));
    expect(defaultProps.onContentSelect).toHaveBeenCalledWith(1);
  });

  it('編集モード切り替え', async () => {
    const user = userEvent.setup();
    render(<ContentsSidebar {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: 'Edit list items' }));

    expect(screen.getByRole('button', { name: 'New Page' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Done' })).toBeInTheDocument();

    const deleteBtns = screen.getAllByRole('button', { name: /を削除$/ });
    expect(deleteBtns).toHaveLength(mockContents.length);
  });
});
