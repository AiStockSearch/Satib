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
import type { AppStackParamList } from './types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { ContactsScreen } from '@/screens/Contacts/Contacts.connected';
import { PolicyScreen } from '@/screens/Policy/Policy.connected';

const options = { headerShown: false };

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator>
      {/* <Stack.Screen name={APP_ROUTER.Home} component={HomeScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.About} component={AboutScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Favorites} component={FavoritesScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Chats} component={ChatsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Profile} component={ProfileScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.OurCompany} component={OurCompanyScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Contacts} component={ContactsScreen} options={options} /> */}
      <Stack.Screen name={APP_ROUTER.Policy} component={PolicyScreen} options={options} />
      <Stack.Screen
        name={APP_ROUTER.CreateListing}
        component={CreateListingScreen}
        options={options}
      />
      <Stack.Screen name={APP_ROUTER.Details} component={DetailsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.NotFound} component={NotFoundScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.HowToOrder} component={HowToOrderScreen} options={options} />
    </Stack.Navigator>
  );
}
