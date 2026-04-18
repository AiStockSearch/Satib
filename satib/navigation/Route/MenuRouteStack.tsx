import { APP_ROUTER } from '@/constants/ROUTER';
import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import type { AppRestyleTheme } from '@/theme';
import { SafeMenuHomeScreen, SafeMenuCategoryScreen, SafeMenuSubcategoryScreen, SafeMenuLocationScreen, SafePlaceholderScreen } from '../addons/SafeDetailsScreen';
import { MenuStack, options } from '../addons/stackCteate';

export const MenuRouteStack = () => {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular]
  );
  return (
    <MenuStack.Navigator screenOptions={screenOptions}>
      <MenuStack.Screen name={APP_ROUTER.MenuHome} component={SafeMenuHomeScreen} options={options} />
      <MenuStack.Screen name={APP_ROUTER.MenuCategory} component={SafeMenuCategoryScreen} options={options} />
      <MenuStack.Screen
        name={APP_ROUTER.MenuSubcategory}
        component={SafeMenuSubcategoryScreen}
        options={options} />
      <MenuStack.Screen name={APP_ROUTER.MenuLocation} component={SafeMenuLocationScreen} options={options} />
      <MenuStack.Screen name={APP_ROUTER.Placeholder} component={SafePlaceholderScreen} options={options} />
    </MenuStack.Navigator>
  );
};
