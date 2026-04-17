import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChatsScreen } from '@/screens/ChatsScreen';
import { DetailsScreen } from '@/screens/Details';
import { FavoritesScreen } from '@/screens/Favorites/Favorites.connected';
import { AboutScreen } from '@/screens/About/About.connected';
import { HowToOrderScreen } from '@/screens/HowToOrder/HowToOrder.connected';
import { OurCompanyScreen } from '@/screens/OurCompany/OurCompany.connected';
import { HomeScreen } from '@/screens/Home/Home.connected';
import { HomeSearchEntryScreen } from '@/screens/HomeSearch';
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
import { PaidServicesFlowStack } from '@/screens/PaidServices/flow/PaidServicesFlowStack';
import { MyWalletScreen } from '@/screens/MyWallet';
import { CreateListingFlowStack } from '@/screens/CreateListing';
import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import type { ComponentType } from 'react';
import type { AppRestyleTheme } from '@/theme';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';
import { MenuHomeScreen } from '@/screens/MenuHome';
import { MenuCategoryScreen } from '@/screens/MenuCategory';
import { MenuSubcategoryScreen } from '@/screens/MenuSubcategory';
import { PlaceholderScreen } from '@/screens/Placeholder';
import { MenuLocationScreen } from '@/screens/MenuLocation';
import { HelpScreen } from '@/screens/Help';
import { FaqScreen } from '@/screens/Faq';
const options = { headerShown: false };

const Stack = createNativeStackNavigator<AppStackParamList>();
const ChatStack = createNativeStackNavigator<ChatStackParamList>();
const ProfileStack = createNativeStackNavigator<AppStackParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const MenuStack = createNativeStackNavigator<MenuStackParamList>();

const makeSafeScreen = <P,>(screen: ComponentType<P>, screenName: string): ComponentType<P> =>
  withRuntimeSafeScreen(screen, {
    ...runtimeSafeScreenDefaults,
    screenName,
  });

const SafeProfileScreen = makeSafeScreen(ProfileScreen, APP_ROUTER.Profile);
const SafeSettingsScreen = makeSafeScreen(SettingsScreen, APP_ROUTER.Settings);
const SafeEditContactsScreen = makeSafeScreen(EditContactsScreen, APP_ROUTER.EditContacts);
const SafeEditEmailScreen = makeSafeScreen(EditEmailScreen, APP_ROUTER.EditEmail);
const SafeHowToOrderScreen = makeSafeScreen(HowToOrderScreen, APP_ROUTER.HowToOrder);
const SafeRequisitesSettingsScreen = makeSafeScreen(RequisitesSettingsScreen, APP_ROUTER.RequisitesSettings);
const SafeNotificationsSettingsScreen = makeSafeScreen(
  NotificationsSettingsScreen,
  APP_ROUTER.NotificationsSettings
);
const SafeAdvertisementScreen = makeSafeScreen(AdvertisementScreen, APP_ROUTER.Advertisement);
const SafeReviewsScreen = makeSafeScreen(ReviewsScreen, APP_ROUTER.Reviews);
const SafePaymentsScreen = makeSafeScreen(PaymentsScreen, APP_ROUTER.Payments);
const SafePaidServicesFlowStack = makeSafeScreen(PaidServicesFlowStack, APP_ROUTER.PaidServicesFlow);
const SafeMyWalletScreen = makeSafeScreen(MyWalletScreen, APP_ROUTER.MyWallet);
const SafeChatsScreen = makeSafeScreen(ChatsScreen, APP_ROUTER.Chats);
const SafeChatDialogScreen = makeSafeScreen(ChatDialogScreen, APP_ROUTER.ChatDialog);
const SafeHelpScreen = makeSafeScreen(HelpScreen, APP_ROUTER.Help);
const SafeFaqScreen = makeSafeScreen(FaqScreen, APP_ROUTER.Faq);
const SafeHomeScreen = makeSafeScreen(HomeScreen, APP_ROUTER.HomeFeed);
const SafeHomeSearchScreen = makeSafeScreen(HomeSearchEntryScreen, APP_ROUTER.HomeSearch);
const SafeHomeSubcategoriesScreen = makeSafeScreen(HomeSubcategoriesScreen, APP_ROUTER.HomeSubcategories);
const SafeCategoryFiltersScreen = makeSafeScreen(CategoryFiltersScreen, APP_ROUTER.CategoryFilters);
const SafeCategoryFiltersMapPickerScreen = makeSafeScreen(
  CategoryFiltersMapPickerScreen,
  APP_ROUTER.CategoryFiltersMapPicker
);
const SafeMenuHomeScreen = makeSafeScreen(MenuHomeScreen, APP_ROUTER.MenuHome);
const SafeMenuCategoryScreen = makeSafeScreen(MenuCategoryScreen, APP_ROUTER.MenuCategory);
const SafeMenuSubcategoryScreen = makeSafeScreen(MenuSubcategoryScreen, APP_ROUTER.MenuSubcategory);
const SafeMenuLocationScreen = makeSafeScreen(MenuLocationScreen, APP_ROUTER.MenuLocation);
const SafePlaceholderScreen = makeSafeScreen(PlaceholderScreen, APP_ROUTER.Placeholder);
const SafeDetailsScreen = makeSafeScreen(DetailsScreen, APP_ROUTER.Details);
const SafeFavoritesScreen = makeSafeScreen(FavoritesScreen, APP_ROUTER.Favorites);
const SafeOurCompanyScreen = makeSafeScreen(OurCompanyScreen, APP_ROUTER.OurCompany);
const SafePolicyScreen = makeSafeScreen(PolicyScreen, APP_ROUTER.Policy);
const SafeContactsScreen = makeSafeScreen(ContactsScreen, APP_ROUTER.Contacts);
const SafeAboutScreen = makeSafeScreen(AboutScreen, APP_ROUTER.About);
const SafeNotificationsScreen = makeSafeScreen(NotificationsScreen, APP_ROUTER.Notifications);
const SafeCreateListingFlowStack = makeSafeScreen(CreateListingFlowStack, APP_ROUTER.CreateListing);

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
      <ProfileStack.Screen name={APP_ROUTER.Profile} component={SafeProfileScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Settings} component={SafeSettingsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.EditContacts} component={SafeEditContactsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.EditEmail} component={SafeEditEmailScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.HowToOrder} component={SafeHowToOrderScreen} options={options} />
      <ProfileStack.Screen
        name={APP_ROUTER.RequisitesSettings}
        component={SafeRequisitesSettingsScreen}
        options={options}
      />
      <ProfileStack.Screen
        name={APP_ROUTER.NotificationsSettings}
        component={SafeNotificationsSettingsScreen}
        options={options}
      />
      <ProfileStack.Screen name={APP_ROUTER.Advertisement} component={SafeAdvertisementScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Reviews} component={SafeReviewsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Payments} component={SafePaymentsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.PaidServicesFlow} component={SafePaidServicesFlowStack} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.MyWallet} component={SafeMyWalletScreen} options={options} />
    </ProfileStack.Navigator>
  );
};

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
      <ChatStack.Screen name={APP_ROUTER.Chats} component={SafeChatsScreen} options={options} />
      <ChatStack.Screen name={APP_ROUTER.ChatDialog} component={SafeChatDialogScreen} options={options} />
      <ChatStack.Screen name={APP_ROUTER.Help} component={SafeHelpScreen} options={options} />
      <ChatStack.Screen name={APP_ROUTER.Faq} component={SafeFaqScreen} options={options} />
    </ChatStack.Navigator>
  );
};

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
      <HomeStack.Screen name={APP_ROUTER.HomeFeed} component={SafeHomeScreen} options={options} />
      <HomeStack.Screen name={APP_ROUTER.HomeSearch} component={SafeHomeSearchScreen} options={options} />
      <HomeStack.Screen
        name={APP_ROUTER.HomeSubcategories}
        component={SafeHomeSubcategoriesScreen}
        options={options}
      />
      <HomeStack.Screen
        name={APP_ROUTER.CategoryFilters}
        component={SafeCategoryFiltersScreen}
        options={{ ...options }}
      />
      <HomeStack.Screen
        name={APP_ROUTER.CategoryFiltersMapPicker}
        component={SafeCategoryFiltersMapPickerScreen}
        options={{ ...options }}
      />
    </HomeStack.Navigator>
  );
};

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
      <MenuStack.Screen name={APP_ROUTER.MenuHome} component={SafeMenuHomeScreen} options={options} />
      <MenuStack.Screen name={APP_ROUTER.MenuCategory} component={SafeMenuCategoryScreen} options={options} />
      <MenuStack.Screen
        name={APP_ROUTER.MenuSubcategory}
        component={SafeMenuSubcategoryScreen}
        options={options}
      />
      <MenuStack.Screen name={APP_ROUTER.MenuLocation} component={SafeMenuLocationScreen} options={options} />
      <MenuStack.Screen name={APP_ROUTER.Placeholder} component={SafePlaceholderScreen} options={options} />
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
      <Stack.Screen name={APP_ROUTER.Details} component={SafeDetailsScreen} options={options} />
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
      {/* CreateListing: нижние табы скрываются через useFocusEffect + bottomTabsVisibilityLock (модалки не должны снова «показывать» табы). */}
      <Stack.Screen
        name={APP_ROUTER.CreateListing}
        component={SafeCreateListingFlowStack}
        options={options}
      />
    </Stack.Navigator>
  );
}
