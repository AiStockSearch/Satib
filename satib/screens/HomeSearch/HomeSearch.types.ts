import type { AppHeaderProps } from '@/wrapper/AppHeader/AppHeader.types';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { HomeRecommendationsFavoriteControls } from '@/features/favorites';

export type HomeSearchHeaderCopy = Pick<AppHeaderProps, 'title' | 'searchPlaceholder'>;

export type HomeSearchCopy = {
  initialEmptyTitle: string;
  initialEmptySubtitle: string;
  emptyResultsTitle: string;
  emptyResultsSubtitle: string;
  sortButtonLabel: string;
  filtersButtonLabel: string;
};

export type HomeSearchViewProps = {
  headerCopy: HomeSearchHeaderCopy;
  copy: HomeSearchCopy;
  /** Строка активных фильтров (категория, регион, цена) под панелью сортировки. */
  filterSummaryLine?: string | null;
  filterSummaryTags?: { id: string; label: string }[];
  query: string;
  onChangeQuery: (value: string) => void;
  onSubmitQuery: (value: string) => void;
  onPressSort: () => void;
  onPressFilters: () => void;
  showOnMap?: boolean;
  showOnMapLabel?: string;
  onPressShowOnMap?: () => void;
  onRemoveFilterTag?: (tagId: string) => void;
  sortActive: boolean;
  filtersBadgeVisible: boolean;
  items: HomeSectionItem[];
  isInitialState: boolean;
  isSearchPending?: boolean;
  hasCompletedSearchCycle?: boolean;
  onPressItem: (item: HomeSectionItem) => void;
  recommendationsFavorite?: HomeRecommendationsFavoriteControls;
  onEndReached?: () => void;
  isFetchingNextPage?: boolean;
  canLoadMore?: boolean;
  onPressLoadMore?: () => void;
};
