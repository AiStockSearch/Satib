import type { BlocksStatusMap } from '@/components/Organisms/ResilientBlockShell';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import type { HomeViewModel } from './Home.types';
import type { HomeBlockKind } from './homeBlocksConfig';
import { HomeRecommendationsFavoriteControls } from './HomeSubcategories.types';

/** ♡ на карточках блока «Рекомендации для вас» (контракт из `@/features/favorites`). */
export type { HomeRecommendationsFavoriteControls } from '@/features/favorites';

/** Per-block loading/error/empty flags для SectionList (view — `HomeSubcategories.screen`). */
export type HomeBlocksStatusMap = BlocksStatusMap<HomeBlockKind>;

export type HomeCopy = {
  initialLoadingTitle: string;
  initialLoadingSubtitle: string;
  emptyTitle: string;
  emptySubtitle: string;
  recommendationsEmptyText: string;
  recommendationsEmptyDescription: string;
};

export type HomeViewProps = {
  vm: HomeViewModel;
  copy: HomeCopy;
  headerCopy: {
    searchTitle: string;
    searchPlaceholder: string;
  };
  onSubmitSearchQuery: (value: string) => void;
  /** Заголовок секции субкатегорий (название выбранной на главной категории). */
  subcategoriesSectionTitle: string;
  subcategoriesToolbarCopy: {
    sort: string;
    filters: string;
  };
  /** Sort maps to backend `sort` (e.g. new/old), show toolbar marker. */
  sortToolbarActive: boolean;
  filtersBadgeVisible: boolean;
  onPressSortToolbar: () => void;
  onPressFiltersToolbar: () => void;
  showOnMap?: boolean;
  onPressShowOnMap: () => void;
  /** Назад из экрана субкатегорий (верхняя кнопка в блоке). */
  onPressBack: () => void;
  searchQuery: string|undefined;
  onChangeSearchQuery: (value: string) => void;
  onPressSearchMenu?: () => void;
  isInitialLoading?: boolean;
  isRefreshing?: boolean;
  isAllEmpty?: boolean;
  canLoadMoreRecommendations?: boolean;
  onLoadMoreRecommendations?: () => void;
  onRetryAll?: () => void;
  overlayBackAction?: {
    label: string;
    onPress: () => void;
    testID?: string;
  };
  status: HomeBlocksStatusMap;
  onPressItem: (item: import('./Home.types').HomeSectionItem) => void;
  onPressCategory: (category: import('./Home.types').HomeCategory) => void;
  appHeaderRightActions: AppHeaderAction[];
  recommendationsFavorite?: HomeRecommendationsFavoriteControls;
};

export type HomeBlock = {
  id: string;
  kind: HomeBlockKind;
};

