import { APP_ROUTER } from '@/constants/ROUTER';
import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import type { AppRestyleTheme } from '@/theme';
import { SafeHomeScreen, SafeHomeSearchScreen, SafeHomeSubcategoriesScreen, SafeCategoryFiltersScreen, SafeCategoryFiltersMapPickerScreen } from '../addons/SafeDetailsScreen';
import { HomeStack, options } from '../addons/stackCteate';

export const HomeRouteStack = () => {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular]
  );
  return (
    <HomeStack.Navigator screenOptions={screenOptions}>
      <HomeStack.Screen name={APP_ROUTER.HomeFeed} component={SafeHomeScreen} options={options} />
      <HomeStack.Screen name={APP_ROUTER.HomeSearch} component={SafeHomeSearchScreen} options={options} />
      <HomeStack.Screen
        name={APP_ROUTER.HomeSubcategories}
        component={SafeHomeSubcategoriesScreen}
        options={options} />
      <HomeStack.Screen
        name={APP_ROUTER.CategoryFilters}
        component={SafeCategoryFiltersScreen}
        options={{ ...options }} />
      <HomeStack.Screen
        name={APP_ROUTER.CategoryFiltersMapPicker}
        component={SafeCategoryFiltersMapPickerScreen}
        options={{ ...options }} />
    </HomeStack.Navigator>
  );
};
