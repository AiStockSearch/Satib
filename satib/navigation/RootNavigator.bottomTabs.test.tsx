import React, { act } from 'react';
import { fireEvent, render } from '@testing-library/react-native';

jest.mock('@/api/chats', () => {
  const actual = jest.requireActual('@/api/chats') as typeof import('@/api/chats');
  return {
    ...actual,
    useChatsTabUnreadIndicator: () => false,
  };
});

import { RootNavigator } from './RootNavigator';
import { uiEventBus } from '@/core/events';

import { rootNavigationRef } from './addons/navigationRef';
import { CommonActions } from '@react-navigation/native';

// NOTE:
// В этом тесте мы целимся именно в интеграцию RootNavigator -> callbacks AppBottomTabs,
// поэтому AppBottomTabs мокнут (чтобы не тащить в тест reanimated/safe-area/expo-symbols).

jest.mock('react-native-gesture-handler', () => ({}));

jest.mock('react-native-reanimated', () => ({}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

let mockIsSignedIn = true;

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({
    isSignedIn: mockIsSignedIn,
    isAuthResolved: true,
    signIn: jest.fn(),
    signOut: jest.fn(),
  }),
}));

const mockTrackTabPress = jest.fn();
const mockTrackCtaPress = jest.fn();
const mockTrackTabLongPress = jest.fn();
const mockCaptureOnTabLongPress = jest.fn();
const mockSetVisible = jest.fn();

jest.mock('@/utils/bottomTabsAnalytics', () => ({
  trackTabPress: (...args: unknown[]) => mockTrackTabPress(...args),
  trackCtaPress: () => mockTrackCtaPress(),
  trackTabLongPress: (...args: unknown[]) => mockTrackTabLongPress(...args),
}));

jest.mock('./addons/navigationRef', () => ({
  rootNavigationRef: {
    isReady: jest.fn(() => true),
    getRootState: jest.fn(() => ({
      routes: [
        {
          name: 'App',
          state: {
            index: 0,
            routes: [{ name: 'Home' }],
          },
        },
      ],
    })),
    dispatch: jest.fn(),
  },
}));

jest.mock('../components/AppBottomTabs/bottomTabsRef', () => ({
  appBottomTabsRef: {
    current: {
      setVisible: (...args: unknown[]) => mockSetVisible(...args),
    },
  },
}));

jest.mock('./addons/SafeDetailsScreen', () => ({
  SafeAppNavigator: () => null,
  SafeAuthNavigator: () => null,
  SafeModalScreen: () => null,
}));

jest.mock('@/components/AppBottomTabs', () => ({
  AppBottomTabs: ({
    onTabPress,
    onTabLongPress,
    onCtaPress,
  }: {
    onTabPress: (tab: any) => void;
    onTabLongPress?: (tab: any) => void;
    onCtaPress: () => void;
  }) => {
    const { Pressable } = require('react-native') as typeof import('react-native');
    mockCaptureOnTabLongPress(onTabLongPress);
    return (
      <>
        <Pressable
          testID='bottom-tab-Home'
          onPress={() => onTabPress('Home')}
        />
        <Pressable
          testID='bottom-tab-Favorites'
          onPress={() => onTabPress('Favorites')}
        />
        <Pressable
          testID='bottom-tab-Chats'
          onPress={() => onTabPress('Chats')}
        />
        <Pressable
          testID='bottom-tab-Profile'
          onPress={() => onTabPress('Profile')}
        />
        <Pressable testID='bottom-tab-cta' onPress={onCtaPress} />
      </>
    );
  },
}));

jest.mock('@react-navigation/native', () => {
  return {
    NavigationContainer: ({ children }: { children: React.ReactNode }) => children,
    DefaultTheme: {},
    DarkTheme: {},
    CommonActions: {
      reset: jest.fn((payload: unknown) => ({ type: 'RESET', payload })),
      navigate: jest.fn((name: unknown, params: unknown) => ({ type: 'NAVIGATE', name, params })),
    },
  };
});

jest.mock('@react-navigation/native-stack', () => {
  return {
    createNativeStackNavigator: () => ({
      Navigator: ({ children }: { children: React.ReactNode }) => children,
      Screen: () => null,
    }),
  };
});

jest.mock('@react-navigation/stack', () => {
  return {
    createStackNavigator: () => ({
      Navigator: ({ children }: { children: React.ReactNode }) => children,
      Screen: () => null,
    }),
  };
});

describe('RootNavigator (bottom tabs integration)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsSignedIn = true;
    (rootNavigationRef.isReady as jest.Mock).mockReturnValue(true);
  });

  it('tap по tab вызывает dispatch(reset(...)) с выбранным табом', () => {
    const { dispatch } = rootNavigationRef;
    const resetMock = CommonActions.reset as jest.Mock;

    const { getByTestId } = render(<RootNavigator />);

    fireEvent.press(getByTestId('bottom-tab-Favorites'));

    expect(resetMock).toHaveBeenCalledWith({
      index: 0,
      routes: [{ name: 'App', state: { index: 0, routes: [{ name: 'Favorites' }] } }],
    });
    expect(dispatch).toHaveBeenCalledWith({
      type: 'RESET',
      payload: expect.anything(),
    });
    expect(mockTrackTabPress).toHaveBeenCalledWith('Favorites');
  });

  it('tap по CTA вызывает dispatch(navigate(App, CreateListing))', () => {
    const { dispatch } = rootNavigationRef;
    const navigateMock = CommonActions.navigate as jest.Mock;

    const { getByTestId } = render(<RootNavigator />);

    fireEvent.press(getByTestId('bottom-tab-cta'));

    expect(navigateMock).toHaveBeenCalledWith('App', { screen: 'CreateListing' });
    expect(dispatch).toHaveBeenCalledWith({
      type: 'NAVIGATE',
      name: 'App',
      params: { screen: 'CreateListing' },
    });
    expect(mockTrackCtaPress).toHaveBeenCalled();
  });

  it('гость при тапе по защищенному табу уходит на Auth', () => {
    mockIsSignedIn = false;
    const { dispatch } = rootNavigationRef;
    const navigateMock = CommonActions.navigate as jest.Mock;

    const { getByTestId } = render(<RootNavigator />);
    fireEvent.press(getByTestId('bottom-tab-Favorites'));

    expect(navigateMock).toHaveBeenCalledWith('Auth');
    expect(dispatch).toHaveBeenCalledWith({
      type: 'NAVIGATE',
      name: 'Auth',
      params: undefined,
    });
    expect(mockTrackTabPress).not.toHaveBeenCalled();
  });

  it('гость при тапе по CTA уходит на Auth', () => {
    mockIsSignedIn = false;
    const { dispatch } = rootNavigationRef;
    const navigateMock = CommonActions.navigate as jest.Mock;

    const { getByTestId } = render(<RootNavigator />);
    fireEvent.press(getByTestId('bottom-tab-cta'));

    expect(navigateMock).toHaveBeenCalledWith('Auth');
    expect(dispatch).toHaveBeenCalledWith({
      type: 'NAVIGATE',
      name: 'Auth',
      params: undefined,
    });
    expect(mockTrackCtaPress).not.toHaveBeenCalled();
  });

  it('если rootNavigationRef.isReady() = false, то dispatch не вызывается', () => {
    const { dispatch, isReady } = rootNavigationRef;

    (isReady as jest.Mock).mockReturnValue(false);

    const { getByTestId } = render(<RootNavigator />);
    fireEvent.press(getByTestId('bottom-tab-Favorites'));

    expect(dispatch).not.toHaveBeenCalled();
    expect(mockTrackTabPress).not.toHaveBeenCalled();
  });

  it('longPress по табу вызывает analytics adapter (без навигации)', () => {
    const { dispatch } = rootNavigationRef;

    const { getByTestId } = render(<RootNavigator />);
    void getByTestId('bottom-tab-Chats');

    const capturedOnTabLongPress = mockCaptureOnTabLongPress.mock.calls[0]?.[0] as
      | ((tab: any) => void)
      | undefined;

    expect(typeof capturedOnTabLongPress).toBe('function');

    act(() => {
      capturedOnTabLongPress?.('Chats');
    });

    expect(mockTrackTabLongPress).toHaveBeenCalledWith('Chats');
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('реагирует на ui-события hide/show для нижнего таббара', () => {
    render(<RootNavigator />);

    act(() => {
      uiEventBus.emit('ui:bottom-tabs:hide', undefined);
      uiEventBus.emit('ui:bottom-tabs:show', undefined);
    });

    expect(mockSetVisible).toHaveBeenNthCalledWith(1, false);
    expect(mockSetVisible).toHaveBeenNthCalledWith(2, true);
  });
});
