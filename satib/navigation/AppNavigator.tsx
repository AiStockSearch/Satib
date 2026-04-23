import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppRestyleTheme } from '@/theme';
import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import { ChatRouteStack } from './Route/ChatRouteStack';
import { HomeRouteStack } from './Route/HomeRouteStack';
import { MenuRouteStack } from './Route/MenuRouteStack';
import {
  SafeAboutScreen,
  SafeContactsScreen,
  SafeCreateListingFlowStack,
  SafeDetailsMapScreen,
  SafeDetailsScreen,
  SafeFavoritesScreen,
  SafeNotificationsScreen,
  SafeOurCompanyScreen,
  SafePaidServicesFlowStack,
  SafeRealtyMapScreen,
  SafePolicyScreen
} from './addons/SafeDetailsScreen';
import { SettingsStack } from './Route/SettingsStack';
import { Stack, options } from './addons/stackCteate';

export function AppNavigator() {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular],
  );
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name={APP_ROUTER.Home} component={HomeRouteStack} options={options} />
      <Stack.Screen name={APP_ROUTER.Menu} component={MenuRouteStack} options={options} />
      <Stack.Screen name={APP_ROUTER.Profile} component={SettingsStack} options={options} />
      <Stack.Screen name={APP_ROUTER.Chats} component={ChatRouteStack} options={options} />
      <Stack.Screen name={APP_ROUTER.Details} component={SafeDetailsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.DetailsMap} component={SafeDetailsMapScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.RealtyMap} component={SafeRealtyMapScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Favorites} component={SafeFavoritesScreen} options={options} />

      <Stack.Screen name={APP_ROUTER.OurCompany} component={SafeOurCompanyScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Policy} component={SafePolicyScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Contacts} component={SafeContactsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.About} component={SafeAboutScreen} options={options} />
      <Stack.Screen
        name={APP_ROUTER.Notifications}
        component={SafeNotificationsScreen}
        options={options}
      />
      <Stack.Screen
        name={APP_ROUTER.PaidServicesFlow}
        component={SafePaidServicesFlowStack}
        options={options}
      />
      <Stack.Screen
        name={APP_ROUTER.CreateListing}
        component={SafeCreateListingFlowStack}
        options={options}
      />
    </Stack.Navigator>
  );
}
