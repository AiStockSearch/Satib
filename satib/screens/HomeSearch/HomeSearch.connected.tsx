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
import type { AppRestyleTheme } from '@/theme';

import { useHomeSearchAdsData } from './data/useHomeSearchAdsData';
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

function buildFilterSummaryTags(input: {
  filterSummaryLine: string;
  hasCategoryId: boolean;
  hasRegion: boolean;
  hasPrice: boolean;
  dynamicAttributes: Record<string, string | number | boolean>;
}): HomeSearchFilterTag[] {
  const parts = input.filterSummaryLine
    .split(' · ')
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) return [];

  const tags: HomeSearchFilterTag[] = [];
  let index = 0;

  if (input.hasCategoryId && parts[index]) {
    tags.push({ id: 'category', label: parts[index], kind: 'category' });
    index += 1;
  }
  if (input.hasRegion && parts[index]) {
    tags.push({ id: 'region', label: parts[index], kind: 'region' });
    index += 1;
  }
  if (input.hasPrice && parts[index]) {
    tags.push({ id: 'price', label: parts[index], kind: 'price' });
    index += 1;
  }

  const dynamicSummaryByKey = new Map<string, string>();
  Object.entries(input.dynamicAttributes).forEach(([key, value]) => {
    const summary = mapDynamicAttributesToSummary({ [key]: value })[0];
    if (summary) dynamicSummaryByKey.set(key, summary);
  });

  const unresolvedDynamicParts = [...parts.slice(index)];
  const matchedDynamicKeys = new Set<string>();
  for (const [key, summary] of dynamicSummaryByKey.entries()) {
    const partIndex = unresolvedDynamicParts.indexOf(summary);
    if (partIndex === -1) continue;
    matchedDynamicKeys.add(key);
    unresolvedDynamicParts.splice(partIndex, 1);
    tags.push({ id: `dynamic-${key}`, label: summary, kind: 'dynamic', dynamicKey: key });
  }

  Object.entries(input.dynamicAttributes).forEach(([key, value], dynamicIndex) => {
    if (matchedDynamicKeys.has(key)) return;
    const summary = mapDynamicAttributesToSummary({ [key]: value })[0] ?? `${key}: ${String(value)}`;
    tags.push({ id: `dynamic-${key}-${dynamicIndex}`, label: summary, kind: 'dynamic', dynamicKey: key });
  });

  unresolvedDynamicParts.forEach((label, dynamicIndex) => {
    tags.push({ id: `dynamic-unmapped-${dynamicIndex}`, label, kind: 'dynamic' });
  });

  return tags;
}

export function HomeSearchConnectedScreen({ route, navigation }: Props) {
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const { locale, market } = useSatibRuntimeSettings();
  const {hideBottomTabs,showBottomTabs} = useBottomTabsVisibility();

  const [queryDraft, setQueryDraft] = React.useState(route.params?.searchQuery ?? '');
  const [submittedQuery, setSubmittedQuery] = React.useState(route.params?.searchQuery ?? '');
  const [sortModalVisible, setSortModalVisible] = React.useState(false);
  const [selectedSortId, setSelectedSortId] = React.useState<string | null>(null);
  const [hasSubmittedNonEmptyQuery, setHasSubmittedNonEmptyQuery] = React.useState(false);

  const searchCategoryId = route.params?.searchCategoryId?.trim() ?? '';
  const searchRegion = route.params?.searchRegion?.trim() ?? '';
  const searchMinPrice = route.params?.searchMinPrice;
  const searchMaxPrice = route.params?.searchMaxPrice;
  const searchDynamicAttributes = route.params?.searchDynamicAttributes ?? {};
  const filterSummaryLine = route.params?.searchFiltersSummary?.trim() ?? '';
  const hasPriceFilter =
    (searchMinPrice != null && Number.isFinite(searchMinPrice)) ||
    (searchMaxPrice != null && Number.isFinite(searchMaxPrice));
  const filterSummaryTags = React.useMemo(
    () =>
      buildFilterSummaryTags({
        filterSummaryLine,
        hasCategoryId: searchCategoryId.length > 0,
        hasRegion: searchRegion.length > 0,
        hasPrice: hasPriceFilter,
        dynamicAttributes: searchDynamicAttributes,
      }),
    [filterSummaryLine, hasPriceFilter, searchCategoryId, searchDynamicAttributes, searchRegion]
  );

  useFocusEffect(
    React.useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );
  const onSubmitQuery = React.useCallback((value: string) => {
    const trimmed = value.trim();
    setQueryDraft(value);
    setSubmittedQuery(trimmed);
    if (trimmed.length > 0) {
      setHasSubmittedNonEmptyQuery(true);
    }
  }, []);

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
  const initialCategoryId = route.params?.initialCategoryId;
  const initialCategoryLabel = route.params?.initialCategoryLabel;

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
    [i18n]
  );

  const onPressSort = React.useCallback(() => {
    setSortModalVisible(true);
  }, []);

  const onCloseSortModal = React.useCallback(() => {
    setSortModalVisible(false);
  }, []);

  const onSelectSortOption = React.useCallback((sortId: string) => {
    setSelectedSortId(sortId);
    setSortModalVisible(false);
  }, []);

  const onPressFilters = React.useCallback(() => {
    appNavigation.navigate(APP_ROUTER.CategoryFilters, {
      initialCategoryId: searchCategoryId || initialCategoryId,
      initialCategoryLabel,
    });
  }, [appNavigation, initialCategoryId, initialCategoryLabel, searchCategoryId]);

  const onRemoveFilterTag = React.useCallback(
    (tagId: string) => {
      const tag = filterSummaryTags.find((entry) => entry.id === tagId);
      if (!tag) return;

      const nextTags = filterSummaryTags.filter((entry) => entry.id !== tagId);
      const nextSummary = nextTags.map((entry) => entry.label).join(' · ');
      const nextParams: NonNullable<HomeStackParamList['HomeSearch']> = {
        ...(route.params ?? {}),
      };
      delete nextParams.searchFiltersSummary;

      if (nextSummary.length > 0) {
        nextParams.searchFiltersSummary = nextSummary;
      }

      if (tag.kind === 'category') {
        delete nextParams.searchCategoryId;
      }
      if (tag.kind === 'region') {
        delete nextParams.searchRegion;
      }
      if (tag.kind === 'price') {
        delete nextParams.searchMinPrice;
        delete nextParams.searchMaxPrice;
      }
      if (tag.kind === 'dynamic' && tag.dynamicKey) {
        const nextDynamic = { ...(nextParams.searchDynamicAttributes ?? {}) };
        delete nextDynamic[tag.dynamicKey];
        if (Object.keys(nextDynamic).length > 0) {
          nextParams.searchDynamicAttributes = nextDynamic;
        } else {
          delete nextParams.searchDynamicAttributes;
        }
      }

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

  const sortActive = selectedSortId != null;
  const hasStructuralSearch =
    searchCategoryId.length > 0 ||
    searchRegion.length > 0 ||
    hasPriceFilter ||
    Object.keys(searchDynamicAttributes).length > 0;

  const isInitialState = !hasSubmittedNonEmptyQuery && !hasStructuralSearch;
  const isDebouncePending = submittedQuery.length > 0 && adsQuery.debouncedQuery !== submittedQuery;
  const isSearchPending = isDebouncePending || adsQuery.isLoading || adsQuery.isFetching;
  const hasCompletedSearchCycle =
    (submittedQuery.length > 0 && adsQuery.debouncedQuery === submittedQuery && adsQuery.isFetched) ||
    (hasStructuralSearch && adsQuery.isFetched && !adsQuery.isLoading);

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
        onChangeQuery={setQueryDraft}
        onSubmitQuery={onSubmitQuery}
        onPressSort={onPressSort}
        onPressFilters={onPressFilters}
        onRemoveFilterTag={onRemoveFilterTag}
        sortActive={sortActive}
        items={items}
        isInitialState={isInitialState}
        isSearchPending={isSearchPending}
        hasCompletedSearchCycle={hasCompletedSearchCycle}
        onPressItem={onPressItem}
        recommendationsFavorite={recommendationsFavorite}
        onEndReached={
          adsQuery.hasNextPage && !adsQuery.isFetchingNextPage
            ? () => {
                void adsQuery.fetchNextPage();
              }
            : undefined
        }
        isFetchingNextPage={adsQuery.isFetchingNextPage}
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