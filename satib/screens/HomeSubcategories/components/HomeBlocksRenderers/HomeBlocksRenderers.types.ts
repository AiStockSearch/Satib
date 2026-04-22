import type { HomeCategory, HomeSectionItem, HomeViewModel } from '../../Home.types';
import type { HomeBlocksStatusMap } from '../../Home.view-props.types';
import type { HomeRecommendationsFavoriteControls } from '@/features/favorites';

export type CreateHomeBlocksRenderersParams = {
  vm: HomeViewModel;
  status: HomeBlocksStatusMap;
  subcategoriesSectionTitle: string;
  subcategoriesToolbarCopy: { sort: string; filters: string };
  recommendationsEmptyCopy: {
    text: string;
    description: string;
  };
  onPressCategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
  showOnMap?: boolean;
  onPressShowOnMap: () => void;
  onPressSortToolbar: () => void;
  onPressFiltersToolbar: () => void;
  sortToolbarActive: boolean;
  filtersBadgeVisible: boolean;
  recommendationsFavorite?: HomeRecommendationsFavoriteControls;
};
