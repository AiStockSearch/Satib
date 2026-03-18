import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { AppHeader } from '@/components/AppHeader';
import { SignInScreen } from '@/screens/SignInScreen';

import type { AuthStackParamList } from './types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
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
      <Stack.Screen name='SignIn' component={SignInScreen} options={{ title: 'Sign In' }} />
    </Stack.Navigator>
  );
}
