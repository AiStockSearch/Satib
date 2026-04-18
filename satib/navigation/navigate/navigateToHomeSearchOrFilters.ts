import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { CategoryFiltersRouteParams, HomeStackParamList } from '@/navigation/types';

type HomeStackNavigation = NativeStackNavigationProp<HomeStackParamList>;

export type NavigateToHomeSearchOrFiltersOptions = Pick<
  NonNullable<CategoryFiltersRouteParams>,
  'initialCategoryId' | 'initialCategoryLabel'|'searchQuery'
>;

export function navigateToHomeSearchOrFilters(
  navigation: Pick<HomeStackNavigation, 'navigate'>,
  options?: NavigateToHomeSearchOrFiltersOptions
) {
  navigation.navigate(APP_ROUTER.HomeSearch, options);
}
