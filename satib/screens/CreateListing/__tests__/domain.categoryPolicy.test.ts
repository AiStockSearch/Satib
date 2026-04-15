import { createCategoryPolicy } from '@/screens/CreateListing/domain/policies';

describe('CategoryPolicy', () => {
  it('returns invalid when category and subcategory are missing', () => {
    const policy = createCategoryPolicy();

    expect(policy.validateCategory({ categoryId: null, subcategoryId: null }).isValid).toBe(false);
  });

  it('prefers subcategory when resolving category for submit', () => {
    const policy = createCategoryPolicy();

    const result = policy.resolveCategoryForSubmit({ categoryId: 'a', subcategoryId: 'b' });

    expect(result).toEqual({
      categoryId: 'b',
      isSubcategoryUsed: true,
    });
  });

  it('marks subcategory flag as false when falling back to category', () => {
    const policy = createCategoryPolicy();

    const result = policy.resolveCategoryForSubmit({ categoryId: 'a', subcategoryId: null });

    expect(result).toEqual({
      categoryId: 'a',
      isSubcategoryUsed: false,
    });
  });

  it('returns deterministic diff metadata when merging characteristics', () => {
    const policy = createCategoryPolicy();

    const result = policy.mergeCharacteristicsForUpdate({
      draft: {
        characteristics: {
          title: 'updated',
          color: 'red',
          condition: 'new',
        },
      },
      currentCharacteristics: {
        title: 'old',
        size: 'L',
        color: 'red',
      },
    });

    expect(result.merged).toEqual({
      title: 'updated',
      color: 'red',
      condition: 'new',
    });
    expect(result.addedKeys).toEqual(['condition']);
    expect(result.droppedKeys).toEqual(['size']);
    expect(result.shouldMerge).toBe(true);
  });

  it('returns shouldMerge=false when no characteristic changes are present', () => {
    const policy = createCategoryPolicy();

    const result = policy.mergeCharacteristicsForUpdate({
      draft: { characteristics: { title: 'same' } },
      currentCharacteristics: { title: 'same' },
    });

    expect(result.merged).toEqual({ title: 'same' });
    expect(result.addedKeys).toEqual([]);
    expect(result.droppedKeys).toEqual([]);
    expect(result.shouldMerge).toBe(false);
  });
});
