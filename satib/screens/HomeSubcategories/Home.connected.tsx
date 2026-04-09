import type { NavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { SortingModalConnected } from '@/components/Modal/SortingModal';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import { navigateToHomeSearchOrFilters } from '@/navigation/navigateToHomeSearchOrFilters';
import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { navigateToMenuHome } from '@/navigation/navigateToMenuHome';
import { HomeView } from './Home.screen';
import {
  useHomeBackendViewModel,
  useHomeCustomText,
  useHomeHeaderActions,
  useHomeNavigationHandlers,
} from './hooks';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeSubcategories'>;

export function HomeScreen({ navigation, route }: Props) {
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [sortModalVisible, setSortModalVisible] = React.useState(false);
  const customText = useHomeCustomText();

  const categoryId = route.params?.categoryId?.trim() ?? '';
  const routeTitle = route.params?.title?.trim() ?? '';

  React.useEffect(() => {
    if (!categoryId) {
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        navigateToMenuHome(appNavigation);
      }
    }
  }, [appNavigation, categoryId, navigation]);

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

  const subcategoriesSectionTitle =
    routeTitle.length > 0 ? routeTitle : customText.vmCopy.title;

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

  const onPressSortToolbar = React.useCallback(() => {
    setSortModalVisible(true);
  }, []);

  const onCloseSortModal = React.useCallback(() => {
    setSortModalVisible(false);
  }, []);

  const onSelectSortOption = React.useCallback((_id: string) => {
    setSortModalVisible(false);
  }, []);

  if (!categoryId) {
    return null;
  }

  return (
    <View style={styles.root}>
      <HomeView
        vm={vm}
        headerCopy={customText.headerCopy}
        subcategoriesSectionTitle={subcategoriesSectionTitle}
        subcategoriesToolbarCopy={customText.subcategoriesToolbarCopy}
        onPressSortToolbar={onPressSortToolbar}
        onPressFiltersToolbar={onPressFiltersToolbar}
        onPressBack={() => navigation.goBack()}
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
      <SortingModalConnected visible={sortModalVisible} onClose={onCloseSortModal} onSelect={onSelectSortOption} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
