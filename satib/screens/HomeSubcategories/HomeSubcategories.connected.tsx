import type { NavigationProp } from '@react-navigation/native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { buildSearchAdsFilterParamsFromNormalizedQuery } from '@/api/ads';
import {
  mergeSearchAdsFilterParamsWithUserLocationPreference,
  readUserAdLocationPreference,
} from '@/features/userAdLocationPreference';
import {
  HOME_SUBCATEGORIES_FEED_SORT_ID,
  SORT_SURFACE_OPTION_TEST_ID_PREFIX,
  withHomeSubcategoriesSortRowIcons,
} from '@/components/Feature/sort';
import type { AppRestyleTheme } from '@/theme';
import { SortingModalConnected } from '@/components/Modal/SortingModal';
import { useSearch } from '@/core/react/contexts/SearchContext';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { useFavoriteCommands } from '@/features/favorites';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { navigateToMenuHome } from '@/navigation/navigateToMenuHome';
import { HomeSubcategoriesView } from './HomeSubcategories.screen';
import type { HomeSectionItem } from './Home.types';
import type { HomeRecommendationsFavoriteControls } from './Home.view-props.types';
import { isHomeSubcategoriesSortAppliedToQuery } from './data/isHomeSubcategoriesSortAppliedToQuery';
import { pickNormalizedSearchQueryForParentListing } from '@/utils/pickNormalizedSearchQueryForParentListing';

import {
  useHomeBackendViewModel,
  useHomeCustomText,
  useHomeHeaderActions,
  useHomeNavigationHandlers,
} from './hooks';
import { HomeGlobalEmptyState } from '@/components/Organisms/HomeGlobalEmptyState';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

const HOME_SUBCATEGORIES_SORT_OPTION_TEST_ID_PREFIX =
  SORT_SURFACE_OPTION_TEST_ID_PREFIX['home-subcategories-feed'];
const HOME_SUBCATEGORIES_SORT_MODAL_CLOSE_TEST_ID = `${HOME_SUBCATEGORIES_SORT_OPTION_TEST_ID_PREFIX.replace(
  /-option$/,
  ''
)}-close-button`;

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeSubcategories'>;

export function HomeSubcategoriesConnectedScreen({ navigation, route }: Props) {
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const theme = useTheme<AppRestyleTheme>();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [sortModalVisible, setSortModalVisible] = React.useState(false);
  const [selectedSortId, setSelectedSortId] = React.useState<string | null>(null);
  const customText = useHomeCustomText();
  const { state: famousState } = useFamous();
  const { toggleFavoriteFromListingCard } = useFavoriteCommands();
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

  const recommendationsFavorite = useMemo<HomeRecommendationsFavoriteControls>(
    () => ({
      isPinned: (adId: string) => famousState.pinnedPaymosIds.includes(adId.trim()),
      onToggle: (sectionItem: HomeSectionItem) => {
        const id = sectionItem.id.trim();
        if (!id.length) return;
        toggleFavoriteFromListingCard(sectionItem);
      },
      addFavoriteA11yLabel: customText.favoritesChrome.addFavoriteAccessibilityLabel,
      removeFavoriteA11yLabel: customText.favoritesChrome.removeFavoriteAccessibilityLabel,
      pinnedListSignature: famousState.pinnedPaymosIds.join(','),
    }),
    [
      customText.favoritesChrome.addFavoriteAccessibilityLabel,
      customText.favoritesChrome.removeFavoriteAccessibilityLabel,
      toggleFavoriteFromListingCard,
      famousState.pinnedPaymosIds,
    ]
  );

  const onPressMenu = React.useCallback(() => {
    navigateToMenuHome(appNavigation);
  }, [appNavigation]);

  const onPressFiltersToolbar = useCallback(() => {
    navigation.navigate(APP_ROUTER.CategoryFilters, {
      initialCategoryId: categoryId || undefined,
      initialCategoryLabel: subcategoriesSectionTitle,
    });
  }, [navigation, categoryId, subcategoriesSectionTitle]);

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
    setSelectedSortId(sortId === HOME_SUBCATEGORIES_FEED_SORT_ID.RESET ? null : sortId);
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
        onPressSortToolbar={onPressSortToolbar}
        onPressFiltersToolbar={onPressFiltersToolbar}
        onPressBack={onPressBack}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        copy={customText.screenCopy}
        isInitialLoading={isInitialLoading}
        isRefreshing={!isInitialLoading && isFetching}
        isAllEmpty={isAllEmpty}
        overlayBackAction={overlayBackAction}
        status={status}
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
