import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContentListItem, type ContentListItemProps } from './ContentListItem';

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt || ''} />;
  },
}));

describe('ContentListItem', () => {
  const defaultProps: ContentListItemProps = {
    id: 1,
    title: 'テスト記事',
    isActive: false,
    isEditMode: false,
    isDeleting: false,
    onClick: jest.fn(),
    onDelete: jest.fn(),
    onCancelDelete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('レンダリング', () => {
    it('タイトルを表示する', () => {
      render(<ContentListItem {...defaultProps} />);
      expect(screen.getByText('テスト記事')).toBeInTheDocument();
    });

    it('タイトルがない場合は「無題」を表示する', () => {
      render(<ContentListItem {...defaultProps} title="" />);
      expect(screen.getByText('無題')).toBeInTheDocument();
    });

    it('アクティブ時は特別なスタイルが適用される', () => {
      render(<ContentListItem {...defaultProps} isActive={true} />);
      const item = screen.getByRole('button');
      expect(item).toHaveClass('bg-bg-light');
      expect(screen.getByText('テスト記事')).toHaveClass('font-bold');
    });
  });

  describe('クリックイベント', () => {
    it('クリックするとonClickが呼ばれる', async () => {
      const user = userEvent.setup();
      render(<ContentListItem {...defaultProps} />);

      await user.click(screen.getByText('テスト記事'));
      expect(defaultProps.onClick).toHaveBeenCalledWith(1);
    });

    it('EnterキーでonClickが呼ばれる', async () => {
      const user = userEvent.setup();
      render(<ContentListItem {...defaultProps} />);

      const item = screen.getByRole('button');
      item.focus();
      await user.keyboard('{Enter}');

      expect(defaultProps.onClick).toHaveBeenCalledWith(1);
    });
  });

  describe('編集・削除モード', () => {
    it('編集モードでは削除ボタンが表示される', () => {
      render(<ContentListItem {...defaultProps} isEditMode={true} />);
      expect(screen.getByRole('button', { name: `${defaultProps.title}を削除` })).toBeInTheDocument();
    });

    it('削除ボタンをクリックしても、親のonClickは呼ばれない（stopPropagation）', async () => {
      const user = userEvent.setup();
      const onClick = jest.fn();
      const onDelete = jest.fn();

      render(
        <ContentListItem
          {...defaultProps}
          isEditMode={true}
          onClick={onClick}
          onDelete={onDelete}
        />
      );

      const deleteBtn = screen.getByRole('button', { name: `${defaultProps.title}を削除` });
      await user.click(deleteBtn);

      expect(onDelete).toHaveBeenCalledWith(1);
      expect(onClick).not.toHaveBeenCalled();
    });

    it('削除確認中（isDeleting）はキャンセルボタンが表示される', () => {
      render(
        <ContentListItem
          {...defaultProps}
          isEditMode={true}
          isDeleting={true}
        />
      );

      expect(screen.getByRole('button', { name: `${defaultProps.title}の削除をキャンセル` })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: `${defaultProps.title}を削除` })).not.toBeInTheDocument();
    });

    it('キャンセルボタンをクリックしても、親のonClickは呼ばれない（stopPropagation）', async () => {
      const user = userEvent.setup();
      const onClick = jest.fn();
      const onCancelDelete = jest.fn();

      render(
        <ContentListItem
          {...defaultProps}
          isEditMode={true}
          isDeleting={true}
          onClick={onClick}
          onCancelDelete={onCancelDelete}
        />
      );

      const cancelBtn = screen.getByRole('button', { name: `${defaultProps.title}の削除をキャンセル` });
      await user.click(cancelBtn);

      expect(onCancelDelete).toHaveBeenCalledWith(1);
      expect(onClick).not.toHaveBeenCalled();
    });
  });
});
