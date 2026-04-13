import type { BlocksStatusMap } from '@/components/Organisms/ResilientBlockShell';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import type { HomeSectionItem, HomeViewModel } from './Home.types';
import type { HomeBlockKind } from './homeBlocksConfig';

/** Per-block loading/error/empty flags for Home section list (no import from `Home.screen`). */
export type HomeBlocksStatusMap = BlocksStatusMap<HomeBlockKind>;

export type HomeCopy = {
  initialLoadingTitle: string;
  initialLoadingSubtitle: string;
  emptyTitle: string;
  emptySubtitle: string;
};

/** ♡ на карточках блока «Рекомендации для вас» (Famous + remote sync в connected). */
export type HomeRecommendationsFavoriteControls = {
  isPinned: (adId: string) => boolean;
  onToggle: (item: HomeSectionItem) => void;
  addFavoriteA11yLabel: string;
  removeFavoriteA11yLabel: string;
  /** Стабильная подпись списка pinned для `FlatList.extraData` (перерисовка ♡). */
  pinnedListSignature: string;
};

export type HomeViewProps = {
  vm: HomeViewModel;
  copy: HomeCopy;
  headerCopy: {
    searchTitle: string;
    searchPlaceholder: string;
  };
  searchQuery: string;
  onChangeSearchQuery: (value: string) => void;
  onPressSearchMenu?: () => void;
  isInitialLoading?: boolean;
  isRefreshing?: boolean;
  isAllEmpty?: boolean;
  canLoadMoreRecommendations?: boolean;
  onLoadMoreRecommendations?: () => void;
  onRetryAll?: () => void;
  status: HomeBlocksStatusMap;
  onPressItem: (item: HomeSectionItem) => void;
  onPressCategory: (category: import('./Home.types').HomeCategory) => void;
  appHeaderRightActions: AppHeaderAction[];
  recommendationsFavorite?: HomeRecommendationsFavoriteControls;
  /** Карточка «Для бизнеса», если с API нет рекомендованных объявлений для горизонтального блока. */
  featuredMarketingPlaceholder: HomeSectionItem;
};

export type HomeBlock = {
  id: string;
  kind: HomeBlockKind;
};

