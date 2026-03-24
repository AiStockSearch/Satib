import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ChatsScreen } from '@/screens/ChatsScreen';
import { CreateListingScreen } from '@/screens/CreateListingScreen';
import { DetailsScreen } from '@/screens/DetailsScreen';
import { FavoritesScreen } from '@/screens/Favorites/Favorites.connected';
import { AboutScreen } from '@/screens/About/About.connected';
import { HowToOrderScreen } from '@/screens/HowToOrder/HowToOrder.connected';
import { NotFoundScreen } from '@/screens/NotFound/NotFound.connected';
import { OurCompanyScreen } from '@/screens/OurCompany/OurCompany.connected';
import { HomeScreen } from '@/screens/Home/Home.connected';
import { CategoryFiltersScreen } from '@/screens/CategoryFilters';
import { CategoryFiltersMapPickerScreen } from '@/screens/CategoryFiltersMapPicker';
import { RealEstateCategoryScreen } from '@/screens/RealEstateCategory';
import type { AppStackParamList } from './types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { ContactsScreen } from '@/screens/Contacts/Contacts.connected';
import { PolicyScreen } from '@/screens/Policy/Policy.connected';
import { EditContactsScreen } from '@/screens/EditContacts';
import { EditEmailScreen } from '@/screens/EditEmail';
import { RequisitesSettingsScreen } from '@/screens/RequisitesSettings';
import { DeleteAccountScreen } from '@/screens/DeleteAccount';
import { NotificationsScreen } from '@/screens/Notifications';
import { NotificationsSettingsScreen } from '@/screens/NotificationsSettings';
import { AdvertisementScreen } from '@/screens/advertisement-screen';
import { SettingsScreen } from '@/screens/Settings';
import { ReviewsScreen } from '@/screens/Reviews';
import { ChatDialogScreen } from '@/screens/ChatDialog/ChatDialog.connected';
import { PaymentsScreen } from '@/screens/Payments';
import { MyWalletScreen } from '@/screens/MyWallet';

const options = { headerShown: false };

const Stack = createNativeStackNavigator<AppStackParamList>();

const ProfileStack = createNativeStackNavigator<AppStackParamList>();
const SettingsStack = () => {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen name={APP_ROUTER.Profile} component={ProfileScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.Settings} component={SettingsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.EditContacts} component={EditContactsScreen} options={options} />
      <ProfileStack.Screen name={APP_ROUTER.EditEmail} component={EditEmailScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.HowToOrder} component={HowToOrderScreen} options={options} />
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
      <ProfileStack.Screen name={APP_ROUTER.DeleteAccount} component={DeleteAccountScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Advertisement} component={AdvertisementScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Reviews} component={ReviewsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Payments} component={PaymentsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.MyWallet} component={MyWalletScreen} options={options} />
    </ProfileStack.Navigator>
  );
};

const ChatStack = createNativeStackNavigator<AppStackParamList>();
const ChatRouteStack = () => {
  return (
    <ChatStack.Navigator>
      <ChatStack.Screen name={APP_ROUTER.Chats} component={ChatsScreen} options={options} />
      <ChatStack.Screen name={APP_ROUTER.ChatDialog} component={ChatDialogScreen} options={options} />
    </ChatStack.Navigator>
  );
};

const HomeStack = createNativeStackNavigator<AppStackParamList>();
const HomeRouteStack = () => {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name={APP_ROUTER.Home} component={HomeScreen} options={options} />
      <HomeStack.Screen
        name={APP_ROUTER.RealEstateCategory}
        component={RealEstateCategoryScreen}
        options={options}
      />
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

export function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name={APP_ROUTER.Home} component={HomeRouteStack} options={options} />
      <Stack.Screen name={APP_ROUTER.Profile} component={SettingsStack} options={options} />
      <Stack.Screen name={APP_ROUTER.Chats} component={ChatRouteStack} options={options} />
      <Stack.Screen name={APP_ROUTER.Details} component={DetailsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Favorites} component={FavoritesScreen} options={options} />

      <Stack.Screen name={APP_ROUTER.OurCompany} component={OurCompanyScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Policy} component={PolicyScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Contacts} component={ContactsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.About} component={AboutScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Notifications} component={NotificationsScreen} options={options} />
    </Stack.Navigator>
  );
}
