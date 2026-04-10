import type { HomeCategory, HomeSectionItem, HomeViewModel } from '../../Home.types';
import type { HomeBlocksStatusMap } from '../../Home.view-props.types';

export type CreateHomeBlocksRenderersParams = {
  vm: HomeViewModel;
  status: HomeBlocksStatusMap;
  navigation: { goBack: () => void };
  subcategoriesSectionTitle: string;
  subcategoriesToolbarCopy: { sort: string; filters: string };
  recommendationsEmptyCopy: { text: string; description: string };
  onPressCategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
  onPressSortToolbar: () => void;
  onPressFiltersToolbar: () => void;
  sortToolbarActive: boolean;
};
