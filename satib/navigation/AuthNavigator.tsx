import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { SignInScreen } from '@/screens/SignInScreen';

import type { AuthStackParamList } from './types';
import { AUTH_ROUTER } from '@/constants/ROUTER';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={AUTH_ROUTER.SignIn}
        component={SignInScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
