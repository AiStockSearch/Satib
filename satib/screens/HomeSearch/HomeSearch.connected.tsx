import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import type { NavigationProp } from '@react-navigation/native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';
import React from 'react';

import type { AdListItemDto } from '@/api/ads';
import {
  buildHomeSubcategoriesSortChoiceOptions,
  SORT_SURFACE_OPTION_TEST_ID_PREFIX,
  withHomeSubcategoriesSortRowIcons,
} from '@/components/Feature/sort';
import { SortingModalConnected } from '@/components/Modal/SortingModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import { useHomeRecommendationsFavoriteControls } from '@/features/favorites';
import { buildDetailsParamsFromCard } from '@/navigation/addons/buildDetailsParams';
import { navigateToAppDetails } from '@/navigation/navigate/navigateToAppDetails';
import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { mapAdToHomeItem } from '@/screens/Home/domain/homeAdsMapper';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { mapDynamicAttributesToSummary } from '@/screens/CategoryFilters/domain/mapDynamicAttributesToSummary';
import { removeFilterTagWithGroups } from '@/screens/_shared/filterSummaryTags/removeFilterTagWithGroups';
import { resolveListingToolbarState } from '@/screens/_shared/listingToolbar/listingToolbarState';
import { isRealEstateCategoryContext } from '@/screens/_shared/listingToolbar/isRealEstateCategoryContext';
import type { AppRestyleTheme } from '@/theme';
import { uiLogInfo } from '@/core/logger/uiLog';

import { useHomeSearchAdsData } from './data/useHomeSearchAdsData';
import { mapHomeSearchSortIdToPublicSort } from './data/mapHomeSearchSortIdToPublicSort';
import { marketToSearchDisplayCurrency } from './data/marketToSearchDisplayCurrency';
import { initialHomeSearchUiReducerState, reduceHomeSearchUi } from './flow/homeSearchUi.reducer';
import { HomeSearchView } from './HomeSearch.screen';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeSearch'>;

const HOME_SEARCH_SORT_OPTION_TEST_ID_PREFIX = `${SORT_SURFACE_OPTION_TEST_ID_PREFIX['home-subcategories-feed']}-home-search`;
const HOME_SEARCH_SORT_MODAL_CLOSE_TEST_ID = 'home-search-sort-close-button';

type HomeSearchFilterTagKind = 'category' | 'region' | 'price' | 'dynamic';

type HomeSearchFilterTag = {
  id: string;
  label: string;
  kind: HomeSearchFilterTagKind;
  dynamicKey?: string;
};

function formatPriceSummaryLabel(minPrice?: number | null, maxPrice?: number | null): string {
  const hasMin = minPrice != null && Number.isFinite(minPrice);
  const hasMax = maxPrice != null && Number.isFinite(maxPrice);
  if (hasMin && hasMax) return `${minPrice} — ${maxPrice}`;
  if (hasMin) return `от ${minPrice}`;
  if (hasMax) return `до ${maxPrice}`;
  return '';
}

function buildFilterSummaryTags(input: {
  filterSummaryLine: string;
  categoryId?: string;
  region?: string;
  minPrice?: number | null;
  maxPrice?: number | null;
  dynamicAttributes: Record<string, string | number | boolean>;
}): HomeSearchFilterTag[] {
  const fallbackParts = input.filterSummaryLine
    .split(' · ')
    .map((part) => part.trim())
    .filter(Boolean);
  const tags: HomeSearchFilterTag[] = [];
  const knownFallbackLabels = [...fallbackParts];
  if (input.categoryId) {
    tags.push({
      id: 'category',
      label: knownFallbackLabels.shift() ?? input.categoryId,
      kind: 'category',
    });
  }
  if (input.region) {
    tags.push({
      id: 'region',
      label: knownFallbackLabels.shift() ?? input.region,
      kind: 'region',
    });
  }
  const priceLabel = formatPriceSummaryLabel(input.minPrice, input.maxPrice);
  if (priceLabel.length > 0) {
    tags.push({
      id: 'price',
      label: knownFallbackLabels.shift() ?? priceLabel,
      kind: 'price',
    });
  }

  const dynamicFallbackLabels = knownFallbackLabels;
  Object.entries(input.dynamicAttributes).forEach(([key, value], dynamicIndex) => {
    const summaryLabel = mapDynamicAttributesToSummary({ [key]: value })[0] ?? `${key}: ${String(value)}`;
    tags.push({
      id: `dynamic-${key}`,
      // Keep dynamic tag ↔ dynamic key mapping deterministic.
      // Index-based fallback can swap labels between keys and break chip removal.
      label: summaryLabel,
      kind: 'dynamic',
      dynamicKey: key,
    });
  });

  if (Object.keys(input.dynamicAttributes).length === 0) {
    dynamicFallbackLabels.forEach((label, dynamicIndex) => {
      tags.push({ id: `dynamic-unmapped-${dynamicIndex}`, label, kind: 'dynamic' });
    });
  }

  const seenLabels = new Set<string>();
  return tags.filter((tag) => {
    const normalizedLabel = tag.label.trim();
    if (normalizedLabel.length === 0) return false;
    const dedupeKey = normalizedLabel.toLocaleLowerCase();
    if (seenLabels.has(dedupeKey)) return false;
    seenLabels.add(dedupeKey);
    return true;
  });
}

function getStructuredFiltersCount(input: {
  categoryId: string;
  region: string;
  hasPriceFilter: boolean;
  dynamicAttributes: Record<string, string | number | boolean>;
}): number {
  let count = 0;
  if (input.categoryId.length > 0) count += 1;
  if (input.region.length > 0) count += 1;
  if (input.hasPriceFilter) count += 1;
  count += Object.keys(input.dynamicAttributes).length;
  return count;
}

export function HomeSearchConnectedScreen({ route, navigation }: Props) {
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const { locale, market } = useSatibRuntimeSettings();
  const {hideBottomTabs,showBottomTabs} = useBottomTabsVisibility();

  const routeSearchSeed = route.params?.searchQuery ?? '';
  const [searchUi, dispatchSearchUi] = React.useReducer(
    reduceHomeSearchUi,
    undefined,
    () =>
      initialHomeSearchUiReducerState({
        queryDraft: routeSearchSeed,
        submittedQuery: routeSearchSeed,
      }),
  );

  const {
    queryDraft,
    submittedQuery,
    selectedSortId,
    sortModalOpen: sortModalVisible,
    hasSubmittedNonEmptyQuery,
  } = searchUi;

  const searchCategoryId = route.params?.searchCategoryId?.trim() ?? '';
  const searchRegion = route.params?.searchRegion?.trim() ?? '';
  const searchMinPrice = route.params?.searchMinPrice;
  const searchMaxPrice = route.params?.searchMaxPrice;
  const searchDynamicAttributes = route.params?.searchDynamicAttributes ?? {};
  const searchDynamicAttributesKey = React.useMemo(
    () => JSON.stringify(searchDynamicAttributes),
    [searchDynamicAttributes]
  );
  const filterSummaryLine = route.params?.searchFiltersSummary?.trim() ?? '';
  const hasPriceFilter =
    (searchMinPrice != null && Number.isFinite(searchMinPrice)) ||
    (searchMaxPrice != null && Number.isFinite(searchMaxPrice));
  const filterSummaryTags = React.useMemo(
    () =>
      buildFilterSummaryTags({
        filterSummaryLine,
        categoryId: searchCategoryId || undefined,
        region: searchRegion || undefined,
        minPrice: searchMinPrice ?? null,
        maxPrice: searchMaxPrice ?? null,
        dynamicAttributes: searchDynamicAttributes,
      }),
    [filterSummaryLine, hasPriceFilter, searchCategoryId, searchDynamicAttributes, searchRegion, searchMinPrice, searchMaxPrice]
  );
  React.useEffect(() => {
    uiLogInfo('home.search.tags.built', {
      tagIds: filterSummaryTags.map((tag) => tag.id),
      tagLabels: filterSummaryTags.map((tag) => tag.label),
      searchCategoryId,
      searchRegion,
      searchMinPrice,
      searchMaxPrice,
      dynamicKeys: Object.keys(searchDynamicAttributes),
      summary: filterSummaryLine,
    });
  }, [
    filterSummaryLine,
    filterSummaryTags,
    searchCategoryId,
    searchDynamicAttributes,
    searchMaxPrice,
    searchMinPrice,
    searchRegion,
  ]);

  useFocusEffect(
    React.useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );
  const onSubmitQuery = React.useCallback((value: string) => {
    const trimmed = value.trim();
    dispatchSearchUi({
      type: 'COMMIT_TEXT_SEARCH',
      draft: value,
      submittedTrimmed: trimmed,
    });
  }, []);

  const backendSortBy = React.useMemo(
    () => mapHomeSearchSortIdToPublicSort(selectedSortId),
    [selectedSortId]
  );
  const displayCurrency = React.useMemo(
    () => marketToSearchDisplayCurrency(market),
    [market]
  );

  const adsQuery = useHomeSearchAdsData({
    query: submittedQuery,
    sortId: selectedSortId,
    locale,
    market,
    categoryId: searchCategoryId || undefined,
    region: searchRegion || undefined,
    minPrice: searchMinPrice ?? null,
    maxPrice: searchMaxPrice ?? null,
    dynamicAttributes: searchDynamicAttributes,
  });

  const searchQuery = route.params?.searchQuery;
  const initialCategoryLabel = route.params?.initialCategoryLabel;
  const [hideLoadMoreByResponse, setHideLoadMoreByResponse] = React.useState(false);

  const timeoutIdRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const q = searchQuery?.trim() ?? '';
    if (q.length === 0) return;
    timeoutIdRef.current = setTimeout(() => {
      onSubmitQuery(searchQuery ?? '');
    }, 400);
    return () => {
      if (timeoutIdRef.current != null) clearTimeout(timeoutIdRef.current);
    };
  }, [onSubmitQuery, searchQuery]);

  React.useEffect(() => {
    setHideLoadMoreByResponse(false);
  }, [
    submittedQuery,
    selectedSortId,
    searchCategoryId,
    searchRegion,
    searchMinPrice,
    searchMaxPrice,
    searchDynamicAttributesKey,
  ]);

  const dynamicAttributesCount = Object.keys(searchDynamicAttributes).length;
  const hasStructuralSearch =
    searchCategoryId.length > 0 ||
    searchRegion.length > 0 ||
    hasPriceFilter ||
    dynamicAttributesCount > 0;

  /** Лендинг с фильтрами из маршрута: выводим фазу из `initial` без текстового submit. */
  React.useEffect(() => {
    if (!hasStructuralSearch) return;
    if (searchUi.phase !== 'initial') return;
    dispatchSearchUi({ type: 'COMMIT_STRUCTURAL_ONLY' });
  }, [hasStructuralSearch, searchUi.phase]);

  const isDebouncePending = submittedQuery.length > 0 && adsQuery.debouncedQuery !== submittedQuery;
  const isSearchPending = isDebouncePending || adsQuery.isLoading || adsQuery.isFetching;
  const hasCompletedSearchCycle =
    (submittedQuery.length > 0 && adsQuery.debouncedQuery === submittedQuery && adsQuery.isFetched) ||
    (hasStructuralSearch && adsQuery.isFetched && !adsQuery.isLoading);

  const prevSearchPendingRef = React.useRef(false);

  React.useEffect(() => {
    if (hasCompletedSearchCycle && searchUi.phase === 'pending') {
      dispatchSearchUi({ type: 'ADS_SESSION_READY' });
    }
  }, [hasCompletedSearchCycle, searchUi.phase]);

  React.useEffect(() => {
    const prev = prevSearchPendingRef.current;
    prevSearchPendingRef.current = isSearchPending;
    if (searchUi.phase === 'ready' && !prev && isSearchPending) {
      dispatchSearchUi({ type: 'ADS_REFRESH_STARTED' });
    }
  }, [isSearchPending, searchUi.phase]);

  const adsCopy = React.useMemo(
    () => ({
      fallbackTitle: i18n._(t`Объявление`),
      urgentBadge: i18n._(t`Срочноe`),
      highlightedBadge: i18n._(t`Топ`),
      negotiablePriceLabel: i18n._(t`Договорная`),
      exchangePriceLabel: i18n._(t`Обмен`),
      freePriceLabel: i18n._(t`Бесплатно`),
    }),
    [i18n]
  );

  const items = React.useMemo<HomeSectionItem[]>(() => {
    const pages = adsQuery.data?.pages ?? [];
    const out: HomeSectionItem[] = [];

    pages.forEach((page, pageIndex) => {
      page.data.forEach((ad: AdListItemDto, rowIndex: number) => {
        out.push(mapAdToHomeItem(ad, rowIndex, adsCopy, { listRowKey: `${ad.id}-${pageIndex}-${rowIndex}` }));
      });
    });

    return out;
  }, [adsCopy, adsQuery.data?.pages]);

  const sortModalOptions = React.useMemo(
    () =>
      withHomeSubcategoriesSortRowIcons(
        buildHomeSubcategoriesSortChoiceOptions({
          dateDesc: i18n._(t`Сначала новые`),
          dateAsc: i18n._(t`Сначала старые`),
          priceAsc: i18n._(t`Сначала дешёвые`),
          priceDesc: i18n._(t`Сначала дорогие`),
          popular: i18n._(t`Популярные`),
        }),
        { tint: theme.colors.modalIconDefault }
      ),
    [i18n, theme.colors.modalIconDefault]
  );

  const onPressSort = React.useCallback(() => {
    dispatchSearchUi({ type: 'OPEN_SORT_MODAL' });
  }, []);

  const onCloseSortModal = React.useCallback(() => {
    dispatchSearchUi({ type: 'CLOSE_SORT_MODAL' });
  }, []);

  const onSelectSortOption = React.useCallback((sortId: string) => {
    dispatchSearchUi({ type: 'PICK_SORT_APPLIED', sortId });
  }, []);

  const onPressFilters = React.useCallback(() => {
    appNavigation.navigate(APP_ROUTER.CategoryFilters, {
      initialCategoryId: searchCategoryId || undefined,
      initialCategoryLabel,
    });
  }, [appNavigation, initialCategoryLabel, searchCategoryId]);

  const onRemoveFilterTag = React.useCallback(
    (tagId: string) => {
      const tag = filterSummaryTags.find((entry) => entry.id === tagId);
      if (!tag) return;
      uiLogInfo('home.search.tag.remove.start', {
        tagId,
        tagKind: tag.kind,
        tagLabel: tag.label,
        tagDynamicKey: tag.dynamicKey,
        routeParamsBefore: route.params,
      });

      const nextParams: NonNullable<HomeStackParamList['HomeSearch']> = {
        ...(route.params ?? {}),
      };

      const helperTagId =
        tag.kind === 'price'
          ? 'price:min'
          : tag.kind === 'region'
            ? 'location'
            : tag.kind === 'dynamic' && (tag.dynamicKey === 'brand' || tag.dynamicKey === 'model')
              ? tag.dynamicKey
              : tagId;

      const helperState = removeFilterTagWithGroups(
        {
          searchCategoryId: nextParams.searchCategoryId ?? '',
          minPrice: nextParams.searchMinPrice != null ? String(nextParams.searchMinPrice) : '',
          maxPrice: nextParams.searchMaxPrice != null ? String(nextParams.searchMaxPrice) : '',
          selectedLocation: nextParams.searchRegion ?? '',
          locationCountryId: nextParams.searchRegion ? '__region__' : '',
          locationDistrictId: nextParams.searchRegion ? '__region__' : '',
          selectedManufacturers: nextParams.searchDynamicAttributes?.brand != null ? [String(nextParams.searchDynamicAttributes.brand)] : [],
          selectedModels: nextParams.searchDynamicAttributes?.model != null ? [String(nextParams.searchDynamicAttributes.model)] : [],
        },
        helperTagId
      );

      if (tag.kind === 'category' || helperState.searchCategoryId === '') {
        nextParams.searchCategoryId = undefined;
        nextParams.initialCategoryId = undefined;
        nextParams.initialCategoryLabel = undefined;
        // Category chip is the parent context for this flow.
        // Dropping it should also clear dependent filter chips/state.
        nextParams.searchRegion = undefined;
        nextParams.searchMinPrice = undefined;
        nextParams.searchMaxPrice = undefined;
        nextParams.searchDynamicAttributes = undefined;
      }
      if (tag.kind === 'region' || helperState.selectedLocation === '') {
        nextParams.searchRegion = undefined;
      }
      if (tag.kind === 'price' || (helperState.minPrice === '' && helperState.maxPrice === '')) {
        nextParams.searchMinPrice = undefined;
        nextParams.searchMaxPrice = undefined;
      }

      const nextDynamic = { ...(nextParams.searchDynamicAttributes ?? {}) };
      if (tag.kind === 'dynamic' && tag.dynamicKey) {
        if (Object.prototype.hasOwnProperty.call(nextDynamic, tag.dynamicKey)) {
          delete nextDynamic[tag.dynamicKey];
        }
      }
      if (tag.kind === 'dynamic' && (!tag.dynamicKey || Object.keys(nextDynamic).length > 0)) {
        // Fallback for mismatched/legacy dynamic chips where dynamicKey may be missing
        // or no longer aligned with the actual payload key.
        const dynamicEntries = Object.entries(nextDynamic);
        const matchedKeys = dynamicEntries
          .filter(([key, value]) => {
            const summaryLabel =
              mapDynamicAttributesToSummary({ [key]: value })[0] ?? `${key}: ${String(value)}`;
            return summaryLabel === tag.label;
          })
          .map(([key]) => key);

        if (matchedKeys.length > 0) {
          matchedKeys.forEach((key) => {
            delete nextDynamic[key];
          });
        } else if (!tag.dynamicKey && dynamicEntries.length === 1) {
          delete nextDynamic[dynamicEntries[0][0]];
        }
      }
      if (helperState.selectedManufacturers.length === 0) {
        delete nextDynamic.brand;
      }
      if (helperState.selectedModels.length === 0) {
        delete nextDynamic.model;
      }
      if (Object.keys(nextDynamic).length > 0) {
        nextParams.searchDynamicAttributes = nextDynamic;
      } else {
        nextParams.searchDynamicAttributes = undefined;
      }

      const shouldDropCategory = !nextParams.searchCategoryId;
      const shouldDropRegion = !nextParams.searchRegion;
      const shouldDropPrice = nextParams.searchMinPrice == null && nextParams.searchMaxPrice == null;
      const hasBrandDynamic = nextDynamic.brand != null;
      const hasModelDynamic = nextDynamic.model != null;
      const nextTags = filterSummaryTags.filter((entry) => {
        if (shouldDropCategory) return false;
        if (entry.id === tagId) return false;
        if (entry.kind === 'region' && shouldDropRegion) return false;
        if (entry.kind === 'price' && shouldDropPrice) return false;
        if (entry.kind === 'dynamic' && entry.dynamicKey === 'brand' && !hasBrandDynamic) return false;
        if (entry.kind === 'dynamic' && entry.dynamicKey === 'model' && !hasModelDynamic) return false;
        return true;
      });

      const nextSummary = nextTags.map((entry) => entry.label).join(' · ');
      if (nextSummary.length > 0) {
        nextParams.searchFiltersSummary = nextSummary;
      } else {
        nextParams.searchFiltersSummary = undefined;
      }
      uiLogInfo('home.search.tag.remove.next-params', {
        tagId,
        tagLabel: tag.label,
        nextSummary,
        nextDynamicKeys: Object.keys(nextDynamic),
        nextParams,
      });

      navigation.setParams(nextParams);
    },
    [filterSummaryTags, navigation, route.params]
  );

  const onPressItem = React.useCallback(
    (item: HomeSectionItem) => {
      navigateToAppDetails(
        appNavigation,
        buildDetailsParamsFromCard({
          itemId: item.id,
          title: item.title,
          price: { priceKind: item.priceKind ?? null, priceText: item.priceText ?? null },
          locationSnapshot: item.locationSnapshot,
        })
      );
    },
    [appNavigation]
  );

  const recommendationsFavorite = useHomeRecommendationsFavoriteControls({
    addFavoriteA11yLabel: i18n._(t`Добавить в избранное`),
    removeFavoriteA11yLabel: i18n._(t`Удалить из избранного`),
    favoriteToggleAnalytics: { screen: 'HomeSearch', target: 'FavoriteButton' },
  });

  const appliedFiltersCount = getStructuredFiltersCount({
    categoryId: searchCategoryId,
    region: searchRegion,
    hasPriceFilter,
    dynamicAttributes: searchDynamicAttributes,
  });
  const toolbarState = resolveListingToolbarState({
    selectedSortId: selectedSortId ?? undefined,
    resetSortId: '__home-search-sort-reset__',
    appliedFiltersCount,
  });
  const shouldShowOnMap = React.useMemo(
    () =>
      isRealEstateCategoryContext({
        categoryId: searchCategoryId,
        labels: [initialCategoryLabel, filterSummaryTags.find((tag) => tag.kind === 'category')?.label],
      }),
    [filterSummaryTags, initialCategoryLabel, searchCategoryId]
  );
  const onPressShowOnMap = React.useCallback(() => {
    appNavigation.navigate(APP_ROUTER.DetailsMap, {
      source: 'search',
      query: {
        query: submittedQuery || undefined,
        sortBy: backendSortBy ?? 'views:desc',
        categoryId: searchCategoryId || undefined,
        region: searchRegion || undefined,
        minPrice: searchMinPrice ?? undefined,
        maxPrice: searchMaxPrice ?? undefined,
        dynamicAttributes: searchDynamicAttributes as Record<string, string | number | boolean>,
        displayCurrency,
      },
    });
  }, [
    appNavigation,
    backendSortBy,
    displayCurrency,
    searchCategoryId,
    searchDynamicAttributes,
    searchMaxPrice,
    searchMinPrice,
    searchRegion,
    submittedQuery,
  ]);
  const isInitialState = !hasSubmittedNonEmptyQuery && !hasStructuralSearch;
  const canLoadMore = Boolean(adsQuery.hasNextPage) && !hideLoadMoreByResponse;
  const handleLoadMore = React.useCallback(async () => {
    if (!canLoadMore || adsQuery.isFetchingNextPage) return;

    const prevPagesCount = adsQuery.data?.pages.length ?? 0;
    try {
      const result = await adsQuery.fetchNextPage();
      const pages = result.data?.pages ?? [];
      const hasAppendedPage = pages.length > prevPagesCount;
      const appendedPage = hasAppendedPage ? pages[pages.length - 1] : undefined;
      const appendedItemsCount = Array.isArray(appendedPage?.data) ? appendedPage.data.length : 0;

      if (!hasAppendedPage || appendedItemsCount === 0) {
        setHideLoadMoreByResponse(true);
      }
    } catch {
      setHideLoadMoreByResponse(true);
    }
  }, [adsQuery, canLoadMore]);

  return (
    <>
      <HomeSearchView
        headerCopy={{
          title: i18n._(t`Поиск`),
          searchPlaceholder: i18n._(t`Поиск...`),
        }}
        copy={{
          initialEmptyTitle: i18n._(t`Начните поиск`),
          initialEmptySubtitle: i18n._(t`Введите запрос и нажмите поиск, чтобы увидеть объявления`),
          emptyResultsTitle: i18n._(t`Ничего не найдено`),
          emptyResultsSubtitle: i18n._(t`Попробуйте изменить запрос или сбросить фильтры`),
          sortButtonLabel: i18n._(t`Сортировать`),
          filtersButtonLabel: i18n._(t`Фильтры`),
        }}
        filterSummaryLine={filterSummaryLine || null}
        filterSummaryTags={filterSummaryTags}
        query={queryDraft ?? ''}
        onChangeQuery={(value) => dispatchSearchUi({ type: 'SET_QUERY_DRAFT', draft: value })}
        onSubmitQuery={onSubmitQuery}
        onPressSort={onPressSort}
        onPressFilters={onPressFilters}
        showOnMap={shouldShowOnMap}
        showOnMapLabel={i18n._(t`Показать на карте`)}
        onPressShowOnMap={onPressShowOnMap}
        onRemoveFilterTag={onRemoveFilterTag}
        sortActive={toolbarState.sortActive}
        filtersBadgeVisible={toolbarState.filtersBadgeVisible}
        items={items}
        isInitialState={isInitialState}
        isSearchPending={isSearchPending}
        hasCompletedSearchCycle={hasCompletedSearchCycle}
        onPressItem={onPressItem}
        recommendationsFavorite={recommendationsFavorite}
        onEndReached={canLoadMore && !adsQuery.isFetchingNextPage ? () => void handleLoadMore() : undefined}
        isFetchingNextPage={adsQuery.isFetchingNextPage}
        canLoadMore={canLoadMore}
        onPressLoadMore={canLoadMore && !adsQuery.isFetchingNextPage ? () => void handleLoadMore() : undefined}
      />

      <SortingModalConnected
        visible={sortModalVisible}
        onClose={onCloseSortModal}
        onSelect={onSelectSortOption}
        options={sortModalOptions}
        selectedId={selectedSortId ?? undefined}
        optionTestIDPrefix={HOME_SEARCH_SORT_OPTION_TEST_ID_PREFIX}
        closeButtonTestID={HOME_SEARCH_SORT_MODAL_CLOSE_TEST_ID}
      />
    </>
  );
}

export function HomeSearchEntryScreen(props: Props) {
  return <HomeSearchConnectedScreen {...props} />;
}