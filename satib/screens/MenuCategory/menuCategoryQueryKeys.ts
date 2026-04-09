export const menuCategoryQueryKeys = {
  categoriesTree: (params: { market: string; locale: string; version: string | number }) =>
    ['menu', 'categories-tree', params.market, params.locale, params.version] as const,
  categoryById: (params: { categoryId: string; market: string; locale: string; version: string | number }) =>
    ['menu', 'category-by-id', params.categoryId, params.market, params.locale, params.version] as const,
};

