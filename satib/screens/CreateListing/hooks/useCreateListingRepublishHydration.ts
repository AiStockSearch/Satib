import { useEffect, useRef } from 'react';

import type { ListingWizardDraft, ListingWizardAction, ListingWizardCategoryNode } from '@/features/listing-wizard';

import { resolveRepublishCategoryPath } from '../domain';

export function useCreateListingRepublishHydration({
  enabled,
  categoryTreeRoot,
  draft,
  dispatch,
}: {
  enabled: boolean;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  draft: ListingWizardDraft;
  dispatch: React.Dispatch<ListingWizardAction>;
}) {
  const didResolveRepublishCategoryPathRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      didResolveRepublishCategoryPathRef.current = false;
      return;
    }
    if (!categoryTreeRoot || !draft.categoryId) return;

    const desiredMinDepth = 2;
    const trailLen = Array.isArray(draft.categoryIdTrail) ? draft.categoryIdTrail.length : 0;
    const desiredDepth = Math.max(desiredMinDepth, trailLen);

    const currentDepth = draft.categoryPath.length;
    const needsResolve = currentDepth === 0 || (currentDepth > 0 && currentDepth < desiredDepth);
    if (!needsResolve) {
      didResolveRepublishCategoryPathRef.current = true;
      return;
    }

    const path = resolveRepublishCategoryPath(categoryTreeRoot, draft);
    // Лист в дереве — канон для нового объявления; для edit/republish бэк мог сохранить id,
    // который в клиентском дереве не лист — всё равно показываем найденный путь (см. step0 validation).
    if (path && path.length > 0) {
      dispatch({ type: 'DRAFT_SET_CATEGORY_PATH', path });
      didResolveRepublishCategoryPathRef.current = path.length >= desiredDepth;
    }
  }, [
    categoryTreeRoot,
    dispatch,
    draft,
    draft.categoryBreadcrumbLabel,
    draft.categoryId,
    draft.categoryIdTrail,
    draft.categoryPath.length,
    enabled,
  ]);

  return { didResolveRepublishCategoryPathRef };
}

