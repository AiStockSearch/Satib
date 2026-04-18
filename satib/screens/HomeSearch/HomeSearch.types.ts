import type { AppHeaderProps } from '@/wrapper/AppHeader/AppHeader.types';
import type { HomeSectionItem } from '@/screens/Home/Home.types';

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
  query: string;
  onChangeQuery: (value: string) => void;
  onSubmitQuery: (value: string) => void;
  onPressSort: () => void;
  onPressFilters: () => void;
  sortActive: boolean;
  items: HomeSectionItem[];
  isInitialState: boolean;
  isSearchPending?: boolean;
  hasCompletedSearchCycle?: boolean;
  onPressItem: (item: HomeSectionItem) => void;
  onEndReached?: () => void;
  isFetchingNextPage?: boolean;
};
