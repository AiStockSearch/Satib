import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ChatsScreen } from '@/screens/ChatsScreen';
import { CreateListingScreen } from '@/screens/CreateListingScreen';
import { DetailsScreen } from '@/screens/DetailsScreen';
import { FavoritesScreen } from '@/screens/FavoritesScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { HowToOrderScreen } from '@/screens/HowToOrder';
import { NotFoundScreen } from '@/screens/NotFound';
import { ProfileScreen } from '@/screens/ProfileScreen';

import type { AppStackParamList } from './types';
import { APP_ROUTER } from '@/constants/ROUTER';

const options = { headerShown: false };

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name={APP_ROUTER.Home} component={HomeScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Favorites} component={FavoritesScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Chats} component={ChatsScreen} options={options} />
      <Stack.Screen name={APP_ROUTER.Profile} component={ProfileScreen} options={options} />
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
