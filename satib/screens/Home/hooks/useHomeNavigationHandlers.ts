import { useCallback } from 'react';
import type { NavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { navigateToAppDetails } from '@/navigation/navigateToAppDetails';
import { navigateToHomeSubcategories } from '@/navigation/navigateToHomeSubcategories';
import { navigateToNotifications } from '@/navigation/navigateToNotifications';

import type { HomeCategory, HomeSectionItem } from '../Home.types';

type HomeNavigate = NativeStackNavigationProp<HomeStackParamList, 'HomeFeed'>['navigate'];
type AppNavigation = NavigationProp<AppStackParamList>;

export function useHomeNavigationHandlers(homeNavigate: HomeNavigate, appNavigation: AppNavigation) {
  const onPressItem = useCallback(
    (item: HomeSectionItem) => {
      navigateToAppDetails(appNavigation, {
        itemId: item.id,
        title: item.title,
      });
    },
    [appNavigation]
  );

  const onPressCategory = useCallback(
    (category: HomeCategory) => {
      navigateToHomeSubcategories(homeNavigate, {
        categoryId: category.id,
        title: category.label,
      });
    },
    [homeNavigate]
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
