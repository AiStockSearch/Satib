import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useMemo } from 'react';
import type { ComponentType } from 'react';
import { useTheme } from '@shopify/restyle';

import { SignInSmsConfirmScreen } from '@/screens/SignInSmsConfirm';
import { SignInSmsStartScreen } from '@/screens/SignInSmsStart';

import { AUTH_ROUTER } from '@/constants/ROUTER';
import type { AppRestyleTheme } from '@/theme';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';
import type { AuthStackParamList } from '../types';
const Stack = createNativeStackNavigator<AuthStackParamList>();
const makeSafeScreen = <P,>(screen: ComponentType<P>, screenName: string): ComponentType<P> =>
  withRuntimeSafeScreen(screen, {
    ...runtimeSafeScreenDefaults,
    screenName,
  });
const SafeSignInSmsStartScreen = makeSafeScreen(SignInSmsStartScreen, AUTH_ROUTER.SignInSmsStart);
const SafeSignInSmsConfirmScreen = makeSafeScreen(SignInSmsConfirmScreen, AUTH_ROUTER.SignInSmsConfirm);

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
        component={SafeSignInSmsStartScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={AUTH_ROUTER.SignInSmsConfirm}
        component={SafeSignInSmsConfirmScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
