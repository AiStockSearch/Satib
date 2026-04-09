import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { CategoryFiltersRouteParams, HomeStackParamList } from '@/navigation/types';

type HomeStackNavigation = NativeStackNavigationProp<HomeStackParamList>;

export type NavigateToHomeSearchOrFiltersOptions = Pick<
  NonNullable<CategoryFiltersRouteParams>,
  'initialCategoryId' | 'initialCategoryLabel'
>;

/**
 * Facade для нажатия на меню поиска на Home / субкатегориях.
 *
 * Пока выделенного экрана Search в `HomeStackParamList` нет — безопасно деградируем на фильтры.
 */
export function navigateToHomeSearchOrFilters(
  navigation: Pick<HomeStackNavigation, 'navigate'>,
  options?: NavigateToHomeSearchOrFiltersOptions
) {
  const params: CategoryFiltersRouteParams =
    options?.initialCategoryId != null || options?.initialCategoryLabel != null
      ? {
          initialCategoryId: options.initialCategoryId,
          initialCategoryLabel: options.initialCategoryLabel,
        }
      : undefined;
  if (params) {
    navigation.navigate(APP_ROUTER.CategoryFilters, params);
  } else {
    navigation.navigate(APP_ROUTER.CategoryFilters);
  }
}
