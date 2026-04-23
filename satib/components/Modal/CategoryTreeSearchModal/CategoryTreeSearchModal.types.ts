import type { SearchItem } from '@/components/Modal/SearchableListModal';
import type {
  ListingWizardCategoryNode,
  ListingWizardCategorySegment,
} from '@/features/listing-wizard';

export type CategoryTreeSearchRow = SearchItem & {
  showChevron?: boolean;
};

export type CategoryTreeSearchModalScreenProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  searchPlaceholder: string;
  query: string;
  rows: CategoryTreeSearchRow[];
  loading: boolean;
  errorText?: string | null;
  /** Полное закрытие (свайп / backdrop). */
  onDismissModal: () => void;
  /** Кнопка в хедере: назад по дереву / сброс поиска / выход. */
  onHeaderClose: () => void;
  onSearchChange: (query: string) => void;
  onItemPress: (id: string) => void;
  onRetry?: () => void;
  optionTestIDPrefix: string;
  /** Префикс для `ModalAppHeader` (`${prefix}-close-button`). */
  headerTestIDPrefix: string;
  searchInputTestID: string;
  selectionClearLabel?: string;
  onSelectionClear?: () => void;
};

export type CategoryTreeSearchCompleteMode = 'leaf' | 'any';

export type CategoryTreeSearchModalProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  searchPlaceholder: string;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  initialPrefix: ListingWizardCategorySegment[];
  /**
   * При `initialPrefix` пустом: в поиске оставлять только верхний уровень (прямые дети корня API-дерева).
   * Нужно для первой модалки мастера: сначала категория, затем вторая — лист в ветке.
   */
  searchRootChildrenOnly?: boolean;
  /** `leaf` — мастер объявления; `any` — фильтры (любой уровень). */
  completeOn: CategoryTreeSearchCompleteMode;
  onPickComplete: (path: ListingWizardCategorySegment[]) => void;
  treeLoading?: boolean;
  errorText?: string | null;
  onRetry?: () => void;
  testIDPrefix?: string;
  searchInputTestID?: string;
  selectionClearLabel?: string;
  onSelectionClear?: () => void;
};
