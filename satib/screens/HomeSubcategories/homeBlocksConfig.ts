export const HOME_BLOCK_KINDS = ['subcategories', 'accordion', 'featured', 'recommendations'] as const;

/** Порядок секций на экране вложенных категорий (субкатегории → кнопки+лента → аккордеон → рекомендации). */
export const HOME_BLOCK_KINDS_SUBCATEGORIES = ['subcategories', 'featured', 'accordion', 'recommendations'] as const;

export type HomeBlockKind = (typeof HOME_BLOCK_KINDS)[number];

export const HOME_BLOCK_IDS: Record<HomeBlockKind, string> = {
  subcategories: 'home-subcategories-block-subcategories',
  accordion: 'home-subcategories-block-accordion',
  featured: 'home-subcategories-block-featured',
  recommendations: 'home-subcategories-block-recommendations',
};

