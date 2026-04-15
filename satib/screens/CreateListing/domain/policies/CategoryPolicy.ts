type CategoryDraftInput = {
  categoryId?: string | null;
  subcategoryId?: string | null;
  characteristics?: Record<string, unknown> | null;
};

export function createCategoryPolicy() {
  return {
    validateCategory(draft: CategoryDraftInput) {
      const categoryId = draft?.subcategoryId ?? draft?.categoryId;
      if (!categoryId) return { isValid: false as const, errorKey: 'missing_category' as const };
      return { isValid: true as const };
    },

    resolveCategoryForSubmit(draft: CategoryDraftInput) {
      const categoryId = draft?.subcategoryId ?? draft?.categoryId;
      return { categoryId, isSubcategoryUsed: Boolean(draft?.subcategoryId) };
    },

    mergeCharacteristicsForUpdate(input: {
      draft: CategoryDraftInput;
      currentCharacteristics?: Record<string, unknown> | null;
    }) {
      const current = { ...(input?.currentCharacteristics ?? {}) };
      const draft = { ...(input?.draft?.characteristics ?? {}) };
      const currentKeys = Object.keys(current);
      const draftKeys = Object.keys(draft);
      const currentKeySet = new Set(currentKeys);
      const draftKeySet = new Set(draftKeys);

      const droppedKeys = currentKeys.filter((key) => !draftKeySet.has(key));
      const addedKeys = draftKeys.filter((key) => !currentKeySet.has(key));

      const merged: Record<string, unknown> = {
        ...current,
        ...draft,
      };
      for (const droppedKey of droppedKeys) {
        delete merged[droppedKey];
      }

      const sharedChanged = draftKeys.some((key) => {
        if (!currentKeySet.has(key)) return false;
        return !Object.is(current[key], draft[key]);
      });

      return {
        merged,
        droppedKeys,
        addedKeys,
        shouldMerge: addedKeys.length > 0 || droppedKeys.length > 0 || sharedChanged,
      };
    },
  };
}
