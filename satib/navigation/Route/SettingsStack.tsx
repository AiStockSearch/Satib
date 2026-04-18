import { APP_ROUTER } from '@/constants/ROUTER';
import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import type { AppRestyleTheme } from '@/theme';
import { SafeProfileScreen, SafeSettingsScreen, SafeEditContactsScreen, SafeEditEmailScreen, SafeHowToOrderScreen, SafeRequisitesSettingsScreen, SafeNotificationsSettingsScreen, SafeAdvertisementScreen, SafeReviewsScreen, SafePaymentsScreen, SafePaidServicesFlowStack, SafeMyWalletScreen } from '../addons/SafeDetailsScreen';
import { ProfileStack, options } from '../addons/stackCteate';

export const SettingsStack = () => {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular]
  );
  return (
    <ProfileStack.Navigator screenOptions={screenOptions}>
      <ProfileStack.Screen name={APP_ROUTER.Profile} component={SafeProfileScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Settings} component={SafeSettingsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.EditContacts} component={SafeEditContactsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.EditEmail} component={SafeEditEmailScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.HowToOrder} component={SafeHowToOrderScreen} options={options} />
      <ProfileStack.Screen
        name={APP_ROUTER.RequisitesSettings}
        component={SafeRequisitesSettingsScreen}
        options={options} />
      <ProfileStack.Screen
        name={APP_ROUTER.NotificationsSettings}
        component={SafeNotificationsSettingsScreen}
        options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Advertisement} component={SafeAdvertisementScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Reviews} component={SafeReviewsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Payments} component={SafePaymentsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.PaidServicesFlow} component={SafePaidServicesFlowStack} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.MyWallet} component={SafeMyWalletScreen} options={options} />
    </ProfileStack.Navigator>
  );
};
