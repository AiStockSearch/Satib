import { CommonActions } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';

export type NavigateToHomeSubcategoriesFromMenuParams = {
  categoryId: string;
  title: string;
};

/**
 * Переход из Menu stack во вкладку Home → экран ленты подкатегории (`HomeSubcategories`) с нужным `categoryId`.
 *
 * Используем `rootNavigationRef`, как для `navigateToHomeCategoryFiltersFromMenu`, без `getParent()`.
 */
export function navigateToHomeSubcategoriesFromMenu(params: NavigateToHomeSubcategoriesFromMenuParams): void {
  if (!rootNavigationRef.isReady()) return;
  if (!params.categoryId) return;

  rootNavigationRef.dispatch(
    CommonActions.navigate('App', {
      screen: APP_ROUTER.Home,
      params: {
        screen: APP_ROUTER.HomeSubcategories,
        params: {
          categoryId: params.categoryId,
          title: params.title,
        },
      },
    })
  );
}
