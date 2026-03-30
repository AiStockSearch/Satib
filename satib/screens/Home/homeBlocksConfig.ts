export const HOME_BLOCK_KINDS = ['subcategories', 'accordion', 'featured', 'recommendations'] as const;

export type HomeBlockKind = (typeof HOME_BLOCK_KINDS)[number];

export const HOME_BLOCK_IDS: Record<HomeBlockKind, string> = {
  subcategories: 'home-block-subcategories',
  accordion: 'home-block-accordion',
  featured: 'home-block-featured',
  recommendations: 'home-block-recommendations',
};

