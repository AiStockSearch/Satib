import { CommonActions } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';
import type { CategoryFiltersRouteParams } from '@/navigation/types';

export type NavigateToHomeCategoryFiltersFromMenuOptions = Pick<
  NonNullable<CategoryFiltersRouteParams>,
  'initialCategoryId' | 'initialCategoryLabel'
>;

/**
 * Переход из Menu stack в Home stack → CategoryFilters с опциональным префиллом.
 *
 * Важно: используем rootNavigationRef, чтобы не зависеть от конкретной вложенности навигаторов
 * (и не делать `getParent()`/`as never` в экранах меню).
 */
export function navigateToHomeCategoryFiltersFromMenu(options?: NavigateToHomeCategoryFiltersFromMenuOptions) {
  if (!rootNavigationRef.isReady()) return;

  const params: CategoryFiltersRouteParams =
    options?.initialCategoryId != null || options?.initialCategoryLabel != null
      ? {
          initialCategoryId: options.initialCategoryId,
          initialCategoryLabel: options.initialCategoryLabel,
        }
      : undefined;

  rootNavigationRef.dispatch(
    CommonActions.navigate('App', {
      screen: APP_ROUTER.Home,
      params: {
        screen: APP_ROUTER.CategoryFilters,
        params,
      },
    })
  );
}

