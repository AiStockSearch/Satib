import { useCallback } from 'react';
import type { NavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { navigateToAppDetails } from '@/navigation/navigate/navigateToAppDetails';
import { buildDetailsParamsFromCard } from '@/navigation/addons/buildDetailsParams';
import { navigateToHomeSubcategories } from '@/navigation/navigate/navigateToHomeSubcategories';
import { navigateToNotifications } from '@/navigation/navigate/navigateToNotifications';

import type { HomeCategory, HomeSectionItem } from '../HomeSubcategories.types';

type HomeNavigation = NativeStackNavigationProp<HomeStackParamList>;
type AppNavigation = NavigationProp<AppStackParamList>;

export function useHomeNavigationHandlers(
  homeNavigation: Pick<HomeNavigation, 'push'>,
  appNavigation: AppNavigation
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
    navigateToNotifications(appNavigation);
  }, [appNavigation]);

  return {
    onPressItem,
    onPressCategory,
    onPressNotifications,
  };
}
