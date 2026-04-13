import type { HomeCategory, HomeSectionItem, HomeViewModel } from '@/screens/Home/Home.types';
import type { HomeRecommendationsFavoriteControls } from '@/screens/Home/Home.view-props.types';
import type { HomeBlocksStatusMap } from '@/screens/Home/Home.view-props.types';

export type CreateHomeBlocksRenderersParams = {
  vm: HomeViewModel;
  status: HomeBlocksStatusMap;
  onPressCategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
  recommendationsFavorite?: HomeRecommendationsFavoriteControls;
  featuredMarketingPlaceholder: HomeSectionItem;
};

