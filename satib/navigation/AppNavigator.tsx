import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChatsScreen } from '@/screens/ChatsScreen';
import { DetailsScreen } from '@/screens/Details';
import { FavoritesScreen } from '@/screens/Favorites/Favorites.connected';
import { AboutScreen } from '@/screens/About/About.connected';
import { HowToOrderScreen } from '@/screens/HowToOrder/HowToOrder.connected';
import { OurCompanyScreen } from '@/screens/OurCompany/OurCompany.connected';
import { HomeScreen } from '@/screens/Home/Home.connected';
import { HomeSubcategoriesScreen } from '@/screens/HomeSubcategories';
import { CategoryFiltersScreen } from '@/screens/CategoryFilters';
import { CategoryFiltersMapPickerScreen } from '@/screens/CategoryFiltersMapPicker';
import type {
  AppStackParamList,
  ChatStackParamList,
  HomeStackParamList,
  MenuStackParamList,
} from './types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { ContactsScreen } from '@/screens/Contacts/Contacts.connected';
import { PolicyScreen } from '@/screens/Policy/Policy.connected';
import { EditContactsScreen } from '@/screens/EditContacts';
import { EditEmailScreen } from '@/screens/EditEmail';
import { RequisitesSettingsScreen } from '@/screens/RequisitesSettings';
import { NotificationsScreen } from '@/screens/Notifications';
import { NotificationsSettingsScreen } from '@/screens/NotificationsSettings';
import { AdvertisementScreen } from '@/screens/advertisement-screen';
import { SettingsScreen } from '@/screens/Settings';
import { ReviewsScreen } from '@/screens/Reviews';
import { ChatDialogScreen } from '@/screens/ChatDialog/ChatDialog.connected';
import { PaymentsScreen } from '@/screens/Payments';
import { PaidServicesScreen } from '@/screens/PaidServices';
import { PaidServicesSuccessScreen } from '@/screens/PaidServicesSuccess';
import { MyWalletScreen } from '@/screens/MyWallet';
import { CreateListingFlowStack } from '@/screens/CreateListing';
import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';
import type { AppRestyleTheme } from '@/theme';
import { MenuHomeScreen } from '@/screens/MenuHome';
import { MenuCategoryScreen } from '@/screens/MenuCategory';
import { MenuSubcategoryScreen } from '@/screens/MenuSubcategory';
import { PlaceholderScreen } from '@/screens/Placeholder';
import { MenuLocationScreen } from '@/screens/MenuLocation';
const options = { headerShown: false };

const Stack = createNativeStackNavigator<AppStackParamList>();

const ProfileStack = createNativeStackNavigator<AppStackParamList>();
const SettingsStack = () => {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular],
  );
  return (
    <ProfileStack.Navigator screenOptions={screenOptions}>
      <ProfileStack.Screen name={APP_ROUTER.Profile} component={ProfileScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Settings} component={SettingsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.EditContacts} component={EditContactsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.EditEmail} component={EditEmailScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.HowToOrder} component={HowToOrderScreen} options={options} />
      <ProfileStack.Screen
        name={APP_ROUTER.RequisitesSettings}
        component={RequisitesSettingsScreen}
        options={options}
      />
      <ProfileStack.Screen
        name={APP_ROUTER.NotificationsSettings}
        component={NotificationsSettingsScreen}
        options={options}
      />
      <ProfileStack.Screen name={APP_ROUTER.Advertisement} component={AdvertisementScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Reviews} component={ReviewsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Payments} component={PaymentsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.PaidServices} component={PaidServicesScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.PaidServicesSuccess} component={PaidServicesSuccessScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.MyWallet} component={MyWalletScreen} options={options} />
    </ProfileStack.Navigator>
  );
};

const ChatStack = createNativeStackNavigator<ChatStackParamList>();
const ChatRouteStack = () => {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular],
  );
  return (
    <ChatStack.Navigator screenOptions={screenOptions}>
      <ChatStack.Screen name={APP_ROUTER.Chats} component={ChatsScreen} options={options} />
      <ChatStack.Screen name={APP_ROUTER.ChatDialog} component={ChatDialogScreen} options={options} />
    </ChatStack.Navigator>
  );
};

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const HomeRouteStack = () => {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular],
  );
  return (
    <HomeStack.Navigator screenOptions={screenOptions}>
      <HomeStack.Screen name={APP_ROUTER.HomeFeed} component={HomeScreen} options={options} />
      <HomeStack.Screen name={APP_ROUTER.HomeSubcategories} component={HomeSubcategoriesScreen} options={options} />
      <HomeStack.Screen
        name={APP_ROUTER.CategoryFilters}
        component={CategoryFiltersScreen}
        options={{ ...options }}
      />
      <HomeStack.Screen
        name={APP_ROUTER.CategoryFiltersMapPicker}
        component={CategoryFiltersMapPickerScreen}
        options={{ ...options }}
      />
    </HomeStack.Navigator>
  );
};

const MenuStack = createNativeStackNavigator<MenuStackParamList>();
const MenuRouteStack = () => {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular],
  );
  return (
    <MenuStack.Navigator screenOptions={screenOptions}>
      <MenuStack.Screen name={APP_ROUTER.MenuHome} component={MenuHomeScreen} options={options} />
      <MenuStack.Screen name={APP_ROUTER.MenuCategory} component={MenuCategoryScreen} options={options} />
      <MenuStack.Screen name={APP_ROUTER.MenuSubcategory} component={MenuSubcategoryScreen} options={options} />
      <MenuStack.Screen name={APP_ROUTER.MenuLocation} component={MenuLocationScreen} options={options} />
      <MenuStack.Screen name={APP_ROUTER.Placeholder} component={PlaceholderScreen} options={options} />
    </MenuStack.Navigator>
  );
};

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
      <Stack.Screen name={APP_ROUTER.Details} component={DetailsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Favorites} component={FavoritesScreen} options={options} />

      <Stack.Screen name={APP_ROUTER.OurCompany} component={OurCompanyScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Policy} component={PolicyScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Contacts} component={ContactsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.About} component={AboutScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Notifications} component={NotificationsScreen} options={options} />
      {/* CreateListing: нижние табы скрываются через useFocusEffect + bottomTabsVisibilityLock (модалки не должны снова «показывать» табы). */}
      <Stack.Screen name={APP_ROUTER.CreateListing} component={CreateListingFlowStack} options={options} />
    </Stack.Navigator>
  );
}
