import React from 'react';
import { Text } from 'react-native';
import { act } from '@testing-library/react-native';
import { NavigationContainer, createNavigationContainerRef, useRoute } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { APP_ROUTER } from '@/constants/ROUTER';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AppStackParamList } from '@/navigation/types';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

const TestStack = createNativeStackNavigator<AppStackParamList>();

function HomeStub() {
  return <Text testID='home-stub'>home</Text>;
}

function RealtyMapRouteProbe() {
  const route = useRoute();
  const params = route.params as AppStackParamList['RealtyMap'];
  return <Text testID='realty-map-initial-subcategory'>{params?.initialSubcategory ?? 'none'}</Text>;
}

function RealtyMapNavTestHost() {
  return (
    <TestStack.Navigator initialRouteName={APP_ROUTER.Home}>
      <TestStack.Screen name={APP_ROUTER.Home} component={HomeStub} />
      <TestStack.Screen name={APP_ROUTER.RealtyMap} component={RealtyMapRouteProbe} />
    </TestStack.Navigator>
  );
}

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const insets = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 390, height: 844 };
  const SafeAreaInsetsContext = React.createContext(insets);
  const SafeAreaFrameContext = React.createContext(frame);
  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) =>
      React.createElement(
        SafeAreaFrameContext.Provider,
        { value: frame },
        React.createElement(SafeAreaInsetsContext.Provider, { value: insets }, children),
      ),
    SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
    useSafeAreaInsets: () => insets,
  };
});

describe('RealtyMap navigation integration', () => {
  it('passes initialSubcategory through APP_ROUTER.RealtyMap route params', async () => {
    const navigationRef = createNavigationContainerRef<AppStackParamList>();

    const screen = renderWithRestyle(
      <LinguiProvider>
        <NavigationContainer ref={navigationRef}>
          <RealtyMapNavTestHost />
        </NavigationContainer>
      </LinguiProvider>,
    );

    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
    });

    expect(screen.getByTestId('home-stub')).toBeTruthy();

    await act(async () => {
      navigationRef.navigate(APP_ROUTER.RealtyMap, { initialSubcategory: 'buy-home' });
    });

    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
    });

    expect(screen.getByTestId('realty-map-initial-subcategory').props.children).toBe('buy-home');
  });
});
