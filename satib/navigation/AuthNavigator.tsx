import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import { SignInSmsConfirmScreen } from '@/screens/SignInSmsConfirm';
import { SignInSmsStartScreen } from '@/screens/SignInSmsStart';

import { AUTH_ROUTER } from '@/constants/ROUTER';
import type { AppRestyleTheme } from '@/theme';
import type { AuthStackParamList } from './types';
const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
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
