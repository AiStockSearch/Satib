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
import { DetailsMapScreen } from '@/screens/DetailsMap';
import { RealtyMapConnected } from '@/screens/RealtyMap/RealtyMap.connected';
import type { ComponentType } from 'react';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';
import { MenuHomeScreen } from '@/screens/MenuHome';
import { MenuCategoryScreen } from '@/screens/MenuCategory';
import { MenuSubcategoryScreen } from '@/screens/MenuSubcategory';
import { PlaceholderScreen } from '@/screens/Placeholder';
import { MenuLocationScreen } from '@/screens/MenuLocation';
import { HelpScreen } from '@/screens/Help';
import { FaqScreen } from '@/screens/Faq';
import { ModalScreen } from '@/screens/ModalScreen';
import { AppNavigator } from '../AppNavigator';
import { AuthNavigator } from '../Route/AuthNavigator';

export const makeSafeScreen = <P,>(screen: ComponentType<P>, screenName: string): ComponentType<P> =>
  withRuntimeSafeScreen(screen, {
    ...runtimeSafeScreenDefaults,
    screenName,
  });

export const SafeProfileScreen = makeSafeScreen(ProfileScreen, APP_ROUTER.Profile);
export const SafeSettingsScreen = makeSafeScreen(SettingsScreen, APP_ROUTER.Settings);
export const SafeEditContactsScreen = makeSafeScreen(EditContactsScreen, APP_ROUTER.EditContacts);
export const SafeEditEmailScreen = makeSafeScreen(EditEmailScreen, APP_ROUTER.EditEmail);
export const SafeHowToOrderScreen = makeSafeScreen(HowToOrderScreen, APP_ROUTER.HowToOrder);
export const SafeRequisitesSettingsScreen = makeSafeScreen(RequisitesSettingsScreen, APP_ROUTER.RequisitesSettings);
export const SafeNotificationsSettingsScreen = makeSafeScreen(
  NotificationsSettingsScreen,
  APP_ROUTER.NotificationsSettings
);
export const SafeAdvertisementScreen = makeSafeScreen(AdvertisementScreen, APP_ROUTER.Advertisement);
export const SafeReviewsScreen = makeSafeScreen(ReviewsScreen, APP_ROUTER.Reviews);
export const SafePaymentsScreen = makeSafeScreen(PaymentsScreen, APP_ROUTER.Payments);
export const SafePaidServicesFlowStack = makeSafeScreen(PaidServicesFlowStack, APP_ROUTER.PaidServicesFlow);
export const SafeMyWalletScreen = makeSafeScreen(MyWalletScreen, APP_ROUTER.MyWallet);
export const SafeChatsScreen = makeSafeScreen(ChatsScreen, APP_ROUTER.Chats);
export const SafeChatDialogScreen = makeSafeScreen(ChatDialogScreen, APP_ROUTER.ChatDialog);
export const SafeHelpScreen = makeSafeScreen(HelpScreen, APP_ROUTER.Help);
export const SafeFaqScreen = makeSafeScreen(FaqScreen, APP_ROUTER.Faq);
export const SafeHomeScreen = makeSafeScreen(HomeScreen, APP_ROUTER.HomeFeed);
export const SafeHomeSearchScreen = makeSafeScreen(HomeSearchEntryScreen, APP_ROUTER.HomeSearch);
export const SafeHomeSubcategoriesScreen = makeSafeScreen(HomeSubcategoriesScreen, APP_ROUTER.HomeSubcategories);
export const SafeCategoryFiltersScreen = makeSafeScreen(CategoryFiltersScreen, APP_ROUTER.CategoryFilters);
export const SafeCategoryFiltersMapPickerScreen = makeSafeScreen(
  CategoryFiltersMapPickerScreen,
  APP_ROUTER.CategoryFiltersMapPicker
);
export const SafeMenuHomeScreen = makeSafeScreen(MenuHomeScreen, APP_ROUTER.MenuHome);
export const SafeMenuCategoryScreen = makeSafeScreen(MenuCategoryScreen, APP_ROUTER.MenuCategory);
export const SafeMenuSubcategoryScreen = makeSafeScreen(MenuSubcategoryScreen, APP_ROUTER.MenuSubcategory);
export const SafeMenuLocationScreen = makeSafeScreen(MenuLocationScreen, APP_ROUTER.MenuLocation);
export const SafePlaceholderScreen = makeSafeScreen(PlaceholderScreen, APP_ROUTER.Placeholder);
export const SafeDetailsScreen = makeSafeScreen(DetailsScreen, APP_ROUTER.Details);
export const SafeDetailsMapScreen = makeSafeScreen(DetailsMapScreen, APP_ROUTER.DetailsMap);
export const SafeRealtyMapScreen = makeSafeScreen(RealtyMapConnected, APP_ROUTER.RealtyMap);
export const SafeFavoritesScreen = makeSafeScreen(FavoritesScreen, APP_ROUTER.Favorites);
export const SafeOurCompanyScreen = makeSafeScreen(OurCompanyScreen, APP_ROUTER.OurCompany);
export const SafePolicyScreen = makeSafeScreen(PolicyScreen, APP_ROUTER.Policy);
export const SafeContactsScreen = makeSafeScreen(ContactsScreen, APP_ROUTER.Contacts);
export const SafeAboutScreen = makeSafeScreen(AboutScreen, APP_ROUTER.About);
export const SafeNotificationsScreen = makeSafeScreen(NotificationsScreen, APP_ROUTER.Notifications);
export const SafeCreateListingFlowStack = makeSafeScreen(CreateListingFlowStack, APP_ROUTER.CreateListing);
export const SafeAppNavigator = makeSafeScreen(AppNavigator, 'AppNavigator');
export const SafeAuthNavigator = makeSafeScreen(AuthNavigator, 'AuthNavigator');
export const SafeModalScreen = makeSafeScreen(ModalScreen, 'Modal');
