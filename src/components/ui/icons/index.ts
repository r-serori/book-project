import { PlusIcon } from './PlusIcon';
import { DeleteIcon } from './DeleteIcon';
import { EditIcon } from './EditIcon';
import { SaveIcon } from './SaveIcon';
import { DoneIcon } from './DoneIcon';
import { CancelIcon } from './CancelIcon';
import { LogoIcon } from './LogoIcon';

/**
 * アイコンコンポーネント共通のProps
 */
export interface IconProps {
  className?: string;
}

/**
 * 利用可能なアイコンのマッピング定義
 * キー名が icon="plus" のように指定する文字列になります
 */
export const ICON_MAP = {
  plus: PlusIcon,
  delete: DeleteIcon,
  edit: EditIcon,
  save: SaveIcon,
  done: DoneIcon,
  cancel: CancelIcon,
  logo: LogoIcon,
} as const;

/**
 * アイコン名の型定義
 * "plus" | "delete" | "edit" | "save" | "done" | "cancel" | "logo"
 */
export type IconName = keyof typeof ICON_MAP;
