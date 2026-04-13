import type { BlocksStatusMap } from '@/components/Organisms/ResilientBlockShell';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import type { HomeSectionItem, HomeViewModel } from './Home.types';
import type { HomeBlockKind } from './homeBlocksConfig';

/** ♡ на карточках блока «Рекомендации для вас» (Famous + remote sync в connected). */
export type HomeRecommendationsFavoriteControls = {
  isPinned: (adId: string) => boolean;
  onToggle: (item: HomeSectionItem) => void;
  addFavoriteA11yLabel: string;
  removeFavoriteA11yLabel: string;
  pinnedListSignature: string;
};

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
  /** Заголовок секции субкатегорий (название выбранной на главной категории). */
  subcategoriesSectionTitle: string;
  subcategoriesToolbarCopy: {
    sort: string;
    filters: string;
  };
  /** Sort maps to backend `sort` (e.g. new/old), show toolbar marker. */
  sortToolbarActive: boolean;
  onPressSortToolbar: () => void;
  onPressFiltersToolbar: () => void;
  /** Назад из экрана субкатегорий (верхняя кнопка в блоке). */
  onPressBack: () => void;
  searchQuery: string;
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

