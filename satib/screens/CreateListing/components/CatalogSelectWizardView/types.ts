import type { ListingWizardCategoryNode, ListingWizardCategorySegment } from '@/features/listing-wizard';

export type CatalogSelectWizardCopy = {
  titleLabel: string;
  titlePlaceholder: string;
  titleMinLengthHint: string;
  categoryRowLabel: string;
  subcategoryRowLabel: string;
  subcategoryRowPlaceholder: string;
  /** Модалка выбора с корня дерева. */
  modalSlot0Title: string;
  /** Модалка от первого сегмента пути. */
  modalSlot1Title: string;
  /** Модалка уточнения при глубине пути ≥ 3. */
  modalSlot2Title: string;
  refineCategoryRowLabel: string;
  closeLabel: string;
  /** Плейсхолдер поиска в модалке дерева категорий. */
  categoryModalSearchPlaceholder: string;
  retryLabel: string;
  goHomeLabel: string;
  treeLoadErrorDescription: string;
};

export type CatalogSelectWizardProps = {
  title: string;
  onTitleChange: (value: string) => void;
  categoryPath: ListingWizardCategorySegment[];
  /**
   * Хлебные крошки категории из API (например: "Личные вещи / Одежда / Куртки").
   * Используется как fallback для отображения, если path по id не восстановился.
   */
  categoryBreadcrumbLabel?: string | null;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  treeLoading: boolean;
  treeError: boolean;
  onTreeRetry: () => void;
  copy: CatalogSelectWizardCopy;
  titleMaxLen: number;
  titleMinLen: number;
};

// Backward-compatible aliases (internal migration).
export type ListingWizardStep0Props = CatalogSelectWizardProps;
export type ListingWizardStep0Copy = CatalogSelectWizardCopy;
