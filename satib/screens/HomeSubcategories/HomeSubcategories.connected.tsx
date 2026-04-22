import type { NavigationProp } from '@react-navigation/native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';
import React, { useCallback } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { buildSearchAdsFilterParamsFromNormalizedQuery } from '@/api/ads';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import {
  SORT_SURFACE_OPTION_TEST_ID_PREFIX,
  withHomeSubcategoriesSortRowIcons
} from '@/components/Feature/sort';
import { SortingModalConnected } from '@/components/Modal/SortingModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useSearch } from '@/core/react/contexts/SearchContext';
import { useHomeRecommendationsFavoriteControls } from '@/features/favorites';
import {
  mergeSearchAdsFilterParamsWithUserLocationPreference,
  readUserAdLocationPreference,
} from '@/features/userAdLocationPreference';
import { NavigateToHomeSearchOrFiltersOptions, navigateToHomeSearchOrFilters } from '@/navigation/navigate/navigateToHomeSearchOrFilters';
import { navigateToMenuHome } from '@/navigation/navigate/navigateToMenuHome';
import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme';
import { pickNormalizedSearchQueryForParentListing } from '@/utils/pickNormalizedSearchQueryForParentListing';
import { HomeSubcategoriesView } from './HomeSubcategories.screen';
import { isHomeSubcategoriesSortAppliedToQuery } from './data/isHomeSubcategoriesSortAppliedToQuery';
import { resolveListingToolbarState } from '@/screens/_shared/listingToolbar/listingToolbarState';
import { isRealEstateCategoryContext } from '@/screens/_shared/listingToolbar/isRealEstateCategoryContext';

import { HomeGlobalEmptyState } from '@/components/Organisms/HomeGlobalEmptyState';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { HomeBlocksStatusMap } from './HomeSubcategories.types';
import {
  useHomeBackendViewModel,
  useHomeCustomText,
  useHomeHeaderActions,
  useHomeNavigationHandlers,
} from './hooks';

const HOME_SUBCATEGORIES_SORT_OPTION_TEST_ID_PREFIX =
  SORT_SURFACE_OPTION_TEST_ID_PREFIX['home-subcategories-feed'];
const HOME_SUBCATEGORIES_SORT_MODAL_CLOSE_TEST_ID = `${HOME_SUBCATEGORIES_SORT_OPTION_TEST_ID_PREFIX.replace(
  /-option$/,
  ''
)}-close-button`;

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeSubcategories'>;


export const useHomeSearchEffect = (categoryId: string | undefined, subcategoriesSectionTitle: string | undefined) => {
  const [searchQuery, setSearchQuery] = React.useState<string | undefined>('');
  const navigation = useNavigation<NavigationProp<AppStackParamList>>();

  useFocusEffect(
    React.useCallback(() => {
      setSearchQuery('');
    }, [])
  )

  const navigateToHomeSearch = React.useCallback((value: string) => {
    let data: NavigateToHomeSearchOrFiltersOptions = {
      searchQuery: value,
    }
    if (categoryId) {
      data['initialCategoryId'] = categoryId;
    }
    if (subcategoriesSectionTitle) {
      data['initialCategoryLabel'] = subcategoriesSectionTitle;
    }
    Keyboard.dismiss();
    navigateToHomeSearchOrFilters(navigation, data);

  }, [navigation, searchQuery])

  return {
    searchQuery,
    setSearchQuery,
    navigateToHomeSearch,
  }
}


export function HomeSubcategoriesConnectedScreen({ navigation, route }: Props) {
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const theme = useTheme<AppRestyleTheme>();
  const [sortModalVisible, setSortModalVisible] = React.useState(false);
  const [selectedSortId, setSelectedSortId] = React.useState<string | null>(null);
  const customText = useHomeCustomText();
  const { searchQueries } = useSearch();


  const sortModalOptionsWithIcons = React.useMemo(
    () =>
      withHomeSubcategoriesSortRowIcons(customText.sortModalOptions, {
        tint: theme.colors.modalIconDefault,
      }),
    [customText.sortModalOptions, theme.colors.modalIconDefault]
  );

  const categoryId = route.params?.categoryId?.trim() ?? '';
  const routeTitle = route.params?.title?.trim() ?? '';
  const subcategoriesSectionTitle = routeTitle.length > 0 ? routeTitle : customText.vmCopy.title;
  const { searchQuery,
    setSearchQuery,
    navigateToHomeSearch } = useHomeSearchEffect(categoryId, subcategoriesSectionTitle);

  const [locationPrefEpoch, setLocationPrefEpoch] = React.useState(0);
  useFocusEffect(
    React.useCallback(() => {
      setLocationPrefEpoch((n) => n + 1);
    }, [])
  );

  const listFilterParams = React.useMemo(() => {
    const normalized = pickNormalizedSearchQueryForParentListing(searchQueries, subcategoriesSectionTitle);
    const base = buildSearchAdsFilterParamsFromNormalizedQuery(normalized);
    const pref = readUserAdLocationPreference();
    return mergeSearchAdsFilterParamsWithUserLocationPreference(base, pref);
  }, [locationPrefEpoch, searchQueries, subcategoriesSectionTitle]);

  const unreadQuery = useNotificationUnreadCountQuery();

  const {
    vm,
    isInitialLoading,
    isFetching,
    isAllEmpty,
    status,
    canLoadMoreRecommendations,
    onLoadMoreRecommendations,
    onRetryAll,
  } = useHomeBackendViewModel({
    parentCategoryId: categoryId,
    vmCopy: customText.vmCopy,
    adsCopy: customText.adsCopy,
    sortId: selectedSortId ?? undefined,
    listFilterParams,
  });

  const { onPressItem, onPressCategory, onPressNotifications } = useHomeNavigationHandlers(
    navigation,
    appNavigation
  );

  const recommendationsFavorite = useHomeRecommendationsFavoriteControls({
    addFavoriteA11yLabel: customText.favoritesChrome.addFavoriteAccessibilityLabel,
    removeFavoriteA11yLabel: customText.favoritesChrome.removeFavoriteAccessibilityLabel,
  });

  const onPressMenu = React.useCallback(() => {
    navigateToMenuHome(appNavigation);
  }, [appNavigation]);

  const onPressFiltersToolbar = useCallback(() => {
    navigation.navigate(APP_ROUTER.CategoryFilters, {
      initialCategoryId: categoryId || undefined,
      initialCategoryLabel: subcategoriesSectionTitle,
    });
  }, [navigation, categoryId, subcategoriesSectionTitle]);

  const appliedFiltersCount = React.useMemo(
    () =>
      Object.values(listFilterParams).filter(
        (value) => value !== undefined && value !== null && value !== ''
      ).length,
    [listFilterParams]
  );
  const toolbarState = React.useMemo(
    () =>
      resolveListingToolbarState({
        selectedSortId: selectedSortId ?? undefined,
        resetSortId: '__home-subcategories-sort-reset__',
        appliedFiltersCount,
      }),
    [appliedFiltersCount, selectedSortId]
  );
  const shouldShowOnMap = React.useMemo(
    () =>
      isRealEstateCategoryContext({
        categoryId,
        labels: [routeTitle, subcategoriesSectionTitle],
      }),
    [categoryId, routeTitle, subcategoriesSectionTitle]
  );

  const showOnMapParams = React.useMemo(() => {
    const locationLabel = listFilterParams.location?.trim();
    const cityLabel = locationLabel?.includes(',') ? locationLabel.split(',')[0]?.trim() : locationLabel;

    return {
      source: 'webview' as const,
      initialAddress: locationLabel || undefined,
      initialLat: listFilterParams.lat,
      initialLng: listFilterParams.lng,
      cityLabel: cityLabel || undefined,
      activeFiltersCount: toolbarState.filtersBadgeVisible ? appliedFiltersCount : undefined,
    };
  }, [appliedFiltersCount, listFilterParams, toolbarState.filtersBadgeVisible]);

  const onPressShowOnMap = React.useCallback(() => {
    navigation.navigate(APP_ROUTER.CategoryFiltersMapPicker, showOnMapParams);
  }, [navigation, showOnMapParams]);

  const appHeaderRightActions = useHomeHeaderActions({
    unreadCount: unreadQuery.data?.count ?? 0,
    onPressNotifications,
  });

  const onPressBack = React.useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigateToMenuHome(appNavigation);
  }, [appNavigation, navigation]);

  const overlayBackAction = React.useMemo(
    () => ({
      label: customText.screenCopy.emptyBackLabel,
      onPress: onPressBack,
      testID: 'home-empty-back-button',
    }),
    [customText.screenCopy.emptyBackLabel, onPressBack]
  );

  const onPressSortToolbar = React.useCallback(() => {
    setSortModalVisible(true);
  }, []);

  const onCloseSortModal = React.useCallback(() => {
    setSortModalVisible(false);
  }, []);

  const onSelectSortOption = React.useCallback((sortId: string) => {
    setSelectedSortId(sortId);
    setSortModalVisible(false);
  }, []);

  const sortToolbarActive = isHomeSubcategoriesSortAppliedToQuery(selectedSortId);

  return (
    <View style={styles.root}>
      <HomeSubcategoriesView
        vm={vm}
        headerCopy={customText.headerCopy}
        subcategoriesSectionTitle={subcategoriesSectionTitle}
        subcategoriesToolbarCopy={customText.subcategoriesToolbarCopy}
        sortToolbarActive={sortToolbarActive}
        filtersBadgeVisible={toolbarState.filtersBadgeVisible}
        onPressSortToolbar={onPressSortToolbar}
        onPressFiltersToolbar={onPressFiltersToolbar}
        showOnMap={shouldShowOnMap}
        onPressShowOnMap={onPressShowOnMap}
        onPressBack={onPressBack}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        onSubmitSearchQuery={navigateToHomeSearch}
        copy={customText.screenCopy}
        isInitialLoading={isInitialLoading}
        isRefreshing={!isInitialLoading && isFetching}
        isAllEmpty={isAllEmpty}
        overlayBackAction={overlayBackAction}
        status={status as HomeBlocksStatusMap}
        canLoadMoreRecommendations={canLoadMoreRecommendations}
        onLoadMoreRecommendations={onLoadMoreRecommendations}
        onRetryAll={onRetryAll}
        onPressItem={onPressItem}
        onPressCategory={onPressCategory}
        appHeaderRightActions={appHeaderRightActions}
        onPressSearchMenu={onPressMenu}
        recommendationsFavorite={recommendationsFavorite}
      />
      <SortingModalConnected
        visible={sortModalVisible}
        onClose={onCloseSortModal}
        onSelect={onSelectSortOption}
        options={sortModalOptionsWithIcons}
        selectedId={selectedSortId ?? undefined}
        optionTestIDPrefix={HOME_SUBCATEGORIES_SORT_OPTION_TEST_ID_PREFIX}
        closeButtonTestID={HOME_SUBCATEGORIES_SORT_MODAL_CLOSE_TEST_ID}
      />
    </View>
  );
}

export function HomeSubcategoriesEntryScreen({ navigation, route }: Props) {
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const categoryId = route.params?.categoryId?.trim() ?? '';
  const routeTitle = route.params?.title?.trim() ?? '';
  const { i18n } = useLingui();

  const onLeaveInvalidRoute = React.useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigateToMenuHome(appNavigation);
  }, [appNavigation, navigation]);

  if (!categoryId || !routeTitle) {
    return (
      <HomeGlobalEmptyState
        title={i18n._(t`Страница не найдена`)}
        subtitle={i18n._(t`Возможно, она была удалена или вы перешли по устаревшей ссылке`)}
        actionLabel={i18n._(t`Вернуться на главную`)}
        actionVariant='primarySolid'
        actionTestID='home-subcategories-not-found-primary'
        uiLogScreen='homeSubcategories'
        uiLogReason='invalid_route_params'
        onRetry={onLeaveInvalidRoute}
      />
    );
  }
  return <HomeSubcategoriesConnectedScreen navigation={navigation} route={route} />;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
