import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { AppHeader } from '@/components/AppHeader';
import { DetailsScreen } from '@/screens/DetailsScreen';

import { RootTabsNavigator } from './RootTabsNavigator';
import type { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ navigation, options, route, back }) => {
          const title = typeof options.title === 'string' ? options.title : route.name;
          return (
            <AppHeader
              title={title}
              canGoBack={Boolean(back)}
              onPressBack={() => navigation.goBack()}
            />
          );
        },
      }}
    >
      <Stack.Screen
        name='RootTabs'
        component={RootTabsNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen name='Details' component={DetailsScreen} options={{ title: 'Details' }} />
    </Stack.Navigator>
  );
}
