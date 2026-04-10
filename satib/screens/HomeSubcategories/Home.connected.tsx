import type { NavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { buildSearchAdsFilterParamsFromNormalizedQuery } from '@/api/ads';
import { SortingModalConnected } from '@/components/Modal/SortingModal';
import { useSearch } from '@/core/react/contexts/SearchContext';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import { navigateToHomeSearchOrFilters } from '@/navigation/navigateToHomeSearchOrFilters';
import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { navigateToMenuHome } from '@/navigation/navigateToMenuHome';
import { HomeView } from './Home.screen';
import { pickNormalizedSearchQueryForParentListing } from '@/utils/pickNormalizedSearchQueryForParentListing';

import {
  useHomeBackendViewModel,
  useHomeCustomText,
  useHomeHeaderActions,
  useHomeNavigationHandlers,
} from './hooks';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeSubcategories'>;

export function HomeScreen({ navigation, route }: Props) {
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const { i18n } = useLingui();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [sortModalVisible, setSortModalVisible] = React.useState(false);
  const [selectedSortId, setSelectedSortId] = React.useState<string | null>(null);
  const customText = useHomeCustomText();
  const { searchQueries } = useSearch();
  const redirectedRef = React.useRef(false);

  const categoryId = route.params?.categoryId?.trim() ?? '';
  const routeTitle = route.params?.title?.trim() ?? '';
  const subcategoriesSectionTitle = routeTitle.length > 0 ? routeTitle : customText.vmCopy.title;

  const listFilterParams = React.useMemo(() => {
    const normalized = pickNormalizedSearchQueryForParentListing(searchQueries, subcategoriesSectionTitle);
    return buildSearchAdsFilterParamsFromNormalizedQuery(normalized);
  }, [searchQueries, subcategoriesSectionTitle]);

  if (!categoryId) {
    if (!redirectedRef.current) {
      redirectedRef.current = true;
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        navigateToMenuHome(appNavigation);
      }
    }
    return null;
  }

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

  const onPressMenu = React.useCallback(() => {
    navigateToMenuHome(appNavigation);
  }, [appNavigation]);

  const appHeaderRightActions = useHomeHeaderActions({
    unreadCount: unreadQuery.data?.count ?? 0,
    onPressMenu,
    onPressNotifications,
  });

  const onPressSearchMenu = React.useCallback(() => {
    navigateToHomeSearchOrFilters(navigation, {
      initialCategoryId: categoryId || undefined,
      initialCategoryLabel: routeTitle || undefined,
    });
  }, [navigation, categoryId, routeTitle]);

  const onPressFiltersToolbar = React.useCallback(() => {
    navigateToHomeSearchOrFilters(navigation, {
      initialCategoryId: categoryId || undefined,
      initialCategoryLabel: routeTitle || undefined,
    });
  }, [navigation, categoryId, routeTitle]);

  const overlayBackAction = React.useMemo(() => {
    if (!navigation.canGoBack()) return undefined;
    return {
      label: customText.screenCopy.emptyBackLabel,
      onPress: () => navigation.goBack(),
      testID: 'home-empty-back-button',
    };
  }, [customText.screenCopy.emptyBackLabel, navigation]);

  const onPressBack = React.useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigateToMenuHome(appNavigation);
  }, [appNavigation, navigation]);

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

  const sortOptions = React.useMemo(
    () => [
      { id: 'new', label: i18n._(t`Новые`) },
      { id: 'old', label: i18n._(t`Старые`) },
    ],
    [i18n]
  );

  return (
    <View style={styles.root}>
      <HomeView
        vm={vm}
        headerCopy={customText.headerCopy}
        subcategoriesSectionTitle={subcategoriesSectionTitle}
        subcategoriesToolbarCopy={customText.subcategoriesToolbarCopy}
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
        onPressSearchMenu={onPressSearchMenu}
      />
      <SortingModalConnected
        visible={sortModalVisible}
        onClose={onCloseSortModal}
        onSelect={onSelectSortOption}
        options={sortOptions}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
