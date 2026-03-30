export const REAL_ESTATE_BLOCK_KINDS = ['subcategories', 'sortFilter', 'accordion', 'recommendations'] as const;

export type RealEstateBlockKind = (typeof REAL_ESTATE_BLOCK_KINDS)[number];

export const REAL_ESTATE_BLOCK_IDS: Record<RealEstateBlockKind, string> = {
  subcategories: 're-block-subcategories',
  sortFilter: 're-block-sort-filter',
  accordion: 're-block-accordion',
  recommendations: 're-block-recommendations',
};

