import type { ListingWizardDraft } from '../../model/listingWizardState';
import type { ListingWizardCategoryNode } from '../category-tree/types';
import { categoryPathEndsAtLeaf, walkToNodeByPrefix } from '../category-tree/categoryTreeWalk';

export type ListingWizardStep0ValidOpts = {
  /**
   * Репаблиш/редактирование: путь из бэка может на один сегмент указывать на не-лист.
   * Для нового объявления (два модала: категория + подкатегория-лист) — false.
   */
  tolerateStep0SingleSegmentNonLeaf?: boolean;
};

export function isListingWizardStep0Valid(
  draft: ListingWizardDraft,
  categoryTreeRoot: ListingWizardCategoryNode | null,
  opts?: ListingWizardStep0ValidOpts,
): boolean {
  if (!categoryTreeRoot) return false;
  if (categoryPathEndsAtLeaf(categoryTreeRoot, draft.categoryPath)) {
    return true;
  }
  if (
    opts?.tolerateStep0SingleSegmentNonLeaf === true &&
    draft.categoryPath.length > 0 &&
    draft.categoryId
  ) {
    const node = walkToNodeByPrefix(categoryTreeRoot, draft.categoryPath);
    if (node && node.id === draft.categoryId) {
      return true;
    }
  }
  return false;
}

