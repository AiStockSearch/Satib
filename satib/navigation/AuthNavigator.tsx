import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { SignInPasswordScreen } from '@/screens/SignInPassword';
import { SignInScreen } from '@/screens/SignInScreen';
import { SignInSmsConfirmScreen } from '@/screens/SignInSmsConfirm';
import { SignInSmsStartScreen } from '@/screens/SignInSmsStart';

import type { AuthStackParamList } from './types';
import { AUTH_ROUTER } from '@/constants/ROUTER';
import { HOME_HEADER_CHROME_BG } from '@/constants/homeHeaderChrome';
const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false,
      contentStyle: { backgroundColor: HOME_HEADER_CHROME_BG }
    }}>
      <Stack.Screen name={AUTH_ROUTER.SignIn} component={SignInScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name={AUTH_ROUTER.SignInPassword}
        component={SignInPasswordScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={AUTH_ROUTER.SignInSmsStart}
        component={SignInSmsStartScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={AUTH_ROUTER.SignInSmsConfirm}
        component={SignInSmsConfirmScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
