export const HOME_BLOCK_KINDS = ['subcategories', 'accordion','featured',  'recommendations'] as const;
export const HOME_BLOCK_KINDS_SUBCATEGORIES = ['subcategories', 'featured', 'accordion', 'recommendations'] as const;

export type HomeBlockKind = (typeof HOME_BLOCK_KINDS)[number];

export const HOME_BLOCK_IDS: Record<HomeBlockKind, string> = {
  subcategories: 'home-block-subcategories',
  featured: 'home-block-featured',
  accordion: 'home-block-accordion',
  recommendations: 'home-block-recommendations',
};

