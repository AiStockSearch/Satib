import type { ListingWizardCategorySegment } from '../../model/listingWizardState';

/** Узел дерева категорий для шага 0 (нормализованный от API). */
export type ListingWizardCategoryNode = {
  id: string;
  title: string;
  children: ListingWizardCategoryNode[];
};

/** Узел дерева вместе с полным путём от корня API (каждый сегмент — соответствующий узел по пути). */
export type CategoryNodeWithPath = {
  node: ListingWizardCategoryNode;
  path: ListingWizardCategorySegment[];
};

