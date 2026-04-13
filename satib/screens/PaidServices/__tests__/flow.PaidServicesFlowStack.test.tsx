import React from 'react';
import { act } from '@testing-library/react-native';
import { createNavigationContainerRef, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { APP_ROUTER } from '@/constants/ROUTER';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AppStackParamList } from '@/navigation/types';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { PaidServicesFlowStack } from '../flow/PaidServicesFlowStack';
import { PAID_SERVICES_FLOW_ROUTER } from '../flow/PaidServicesFlowRouter';

const TestStack = createNativeStackNavigator<AppStackParamList>();

function PaidServicesFlowTestHost() {
  return (
    <TestStack.Navigator>
      <TestStack.Screen
        name={APP_ROUTER.PaidServicesFlow}
        component={PaidServicesFlowStack}
        options={{ headerShown: false }}
      />
    </TestStack.Navigator>
  );
}

jest.mock('@react-navigation/native', () => {
  const ReactNav = jest.requireActual('@react-navigation/native');
  const React = require('react');
  return {
    ...ReactNav,
    useFocusEffect: (cb: () => void | (() => void)) => {
      React.useEffect(() => {
        const cleanup = cb();
        return typeof cleanup === 'function' ? cleanup : undefined;
      }, []);
    },
  };
});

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

jest.mock('@/hooks/useBottomTabsVisibility', () => ({
  useBottomTabsVisibility: () => ({
    hideBottomTabs: jest.fn(),
    showBottomTabs: jest.fn(),
  }),
}));

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

describe('PaidServicesFlowStack smoke', () => {
  it('renders packages step initially', async () => {
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <NavigationContainer>
          <PaidServicesFlowTestHost />
        </NavigationContainer>
      </LinguiProvider>,
    );

    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
    });

    expect(getByTestId('paid-services-packages-screen')).toBeTruthy();
  });

  it('navigates to promotion via nested navigation', async () => {
    const navigationRef = createNavigationContainerRef<AppStackParamList>();

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <NavigationContainer ref={navigationRef}>
          <PaidServicesFlowTestHost />
        </NavigationContainer>
      </LinguiProvider>,
    );

    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
    });

    expect(getByTestId('paid-services-packages-screen')).toBeTruthy();

    await act(async () => {
      navigationRef.navigate(APP_ROUTER.PaidServicesFlow, {
        screen: PAID_SERVICES_FLOW_ROUTER.Promotion,
        params: { packageId: 'pkg-1' },
      });
    });

    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
    });

    expect(getByTestId('paid-services-promotion-screen')).toBeTruthy();
  });
});
