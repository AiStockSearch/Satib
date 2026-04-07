import type { ListingWizardDraft } from '../../model/listingWizardState';
import { LISTING_WIZARD_TITLE_MAX_LEN, LISTING_WIZARD_TITLE_MIN_LEN } from '../../constants';
import type { ListingWizardCategoryNode } from '../category-tree/types';
import { categoryPathEndsAtLeaf } from '../category-tree/categoryTreeWalk';

export function isListingWizardStep0Valid(draft: ListingWizardDraft, categoryTreeRoot: ListingWizardCategoryNode | null): boolean {
  const titleLen = draft.title.trim().length;
  if (titleLen < LISTING_WIZARD_TITLE_MIN_LEN || titleLen > LISTING_WIZARD_TITLE_MAX_LEN) {
    return false;
  }
  if (!categoryTreeRoot) return false;
  return categoryPathEndsAtLeaf(categoryTreeRoot, draft.categoryPath);
}

