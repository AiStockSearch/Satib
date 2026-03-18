import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import React from 'react';
import 'react-native-gesture-handler';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';
import { useAuth } from '@/navigation/auth/AuthContext';
import { ModalScreen } from '@/screens/ModalScreen';

import { AppNavigator } from './AppNavigator';
import { AuthNavigator } from './AuthNavigator';
import { createStackNavigator } from '@react-navigation/stack';
import type { RootStackParamList } from './types';

const RootStack = createStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const colorScheme = useColorScheme();
  const { isSignedIn } = useAuth();

  return (
    <NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <RootStack.Navigator>
        {isSignedIn ? (
          <RootStack.Screen name='App' component={AppNavigator} options={{ headerShown: false }} />
        ) : (
          <RootStack.Screen
            name='Auth'
            component={AuthNavigator}
            options={{ headerShown: false }}
          />
        )}

        <RootStack.Screen
          name='Modal'
          component={ModalScreen}
          options={{ presentation: 'modal', headerShown: false }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
