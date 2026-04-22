import { useCallback } from 'react';
import type { NavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { navigateToAppDetails } from '@/navigation/navigate/navigateToAppDetails';
import { buildDetailsParamsFromCard } from '@/navigation/addons/buildDetailsParams';
import { navigateToHomeSubcategories } from '@/navigation/navigate/navigateToHomeSubcategories';
import { navigateToNotifications } from '@/navigation/navigate/navigateToNotifications';

import type { HomeCategory, HomeSectionItem } from '../Home.types';

type HomeNavigation = NativeStackNavigationProp<HomeStackParamList, 'HomeFeed'>;
type AppNavigation = NavigationProp<AppStackParamList>;
type UseHomeNavigationHandlersOptions = {
  isSignedIn?: boolean;
};

export function useHomeNavigationHandlers(
  homeNavigation: Pick<HomeNavigation, 'push'>,
  appNavigation: AppNavigation,
  options?: UseHomeNavigationHandlersOptions
) {
  const onPressItem = useCallback(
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

  const onPressCategory = useCallback(
    (category: HomeCategory) => {
      navigateToHomeSubcategories(homeNavigation, {
        categoryId: category.id,
        title: category.label,
      });
    },
    [homeNavigation]
  );

  const onPressNotifications = useCallback(() => {
    navigateToNotifications(appNavigation, { isSignedIn: options?.isSignedIn });
  }, [appNavigation, options?.isSignedIn]);

  return {
    onPressItem,
    onPressCategory,
    onPressNotifications,
  };
}
