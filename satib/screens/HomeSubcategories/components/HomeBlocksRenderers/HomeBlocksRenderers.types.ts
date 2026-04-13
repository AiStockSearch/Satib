import type { HomeCategory, HomeSectionItem, HomeViewModel } from '../../Home.types';
import type { HomeBlocksStatusMap, HomeRecommendationsFavoriteControls } from '../../Home.view-props.types';

export type SubcategoriesHeaderChrome = {
  backIconTint: string;
  titleColor: string;
};

export type CreateHomeBlocksRenderersParams = {
  vm: HomeViewModel;
  status: HomeBlocksStatusMap;
  navigation: { goBack: () => void };
  /** Цвета заголовка блока подкатегорий (back + title) — из темы, не hardcode black. */
  subcategoriesHeaderChrome?: SubcategoriesHeaderChrome;
  subcategoriesSectionTitle: string;
  subcategoriesToolbarCopy: { sort: string; filters: string };
  recommendationsEmptyCopy: { text: string; description: string };
  onPressCategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
  onPressSortToolbar: () => void;
  onPressFiltersToolbar: () => void;
  sortToolbarActive: boolean;
  recommendationsFavorite?: HomeRecommendationsFavoriteControls;
};
