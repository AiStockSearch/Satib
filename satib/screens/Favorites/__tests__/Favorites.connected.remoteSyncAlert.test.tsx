import React from 'react';
import { Alert, Pressable, Text } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const mockNavigate = jest.fn();
const mockIsFocused = jest.fn(() => true);

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({ navigate: mockNavigate, isFocused: mockIsFocused }),
    useFocusEffect: () => {},
  };
});

const mockRemove = jest.fn().mockRejectedValue(new Error('network'));
const mockCheck = jest.fn().mockRejectedValue(new Error('check-fail'));

const mockBulkCheck = jest.fn().mockResolvedValue({ favorites: ['pay-1'] });
const mockListFavorites = jest.fn().mockResolvedValue([]);

jest.mock('@/api/ads', () => {
  const actual = jest.requireActual('@/api/ads');
  return {
    ...actual,
    favoritesApi: {
      ...actual.favoritesApi,
      remove: (...args: unknown[]) => mockRemove(...args),
      check: (...args: unknown[]) => mockCheck(...args),
      bulkCheck: (...args: unknown[]) => mockBulkCheck(...args),
      listFavorites: (...args: unknown[]) => mockListFavorites(...args),
    },
  };
});

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: ({ testID }: { testID?: string }) => React.createElement(View, { testID }),
  };
});

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }: { children: unknown }) => children,
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

jest.mock('@/components/Modal', () => {
  const actual = jest.requireActual('@/components/Modal');
  return {
    ...actual,
    SavedSearchActionsSheet: () => null,
  };
});

jest.mock('@/components/Modal/ActionModal', () => {
  const React = require('react');
  return { ActionModal: () => null };
});

import { EventBus } from '@/core/events';
import { FAVORITE_REMOTE_SYNC_DEBOUNCE_MS } from '@/core/favorites';
import { FavoriteRemoteSyncProvider } from '@/core/favorites/FavoriteRemoteSyncContext';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider, useFamous } from '@/core/react/contexts/FamousContext';
import { SearchProvider } from '@/core/react/contexts/SearchContext';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AuthProvider, useAuth } from '@/navigation/auth/AuthContext';

import { FavoritesScreen } from '../Favorites.connected';

function AutoSignIn({ children }: { children: React.ReactNode }) {
  const { signIn, isSignedIn } = useAuth();
  React.useEffect(() => {
    if (!isSignedIn) signIn();
  }, [isSignedIn, signIn]);
  return <>{children}</>;
}

function buildOnePaymo() {
  return [
    {
      id: 'pay-1',
      label: 'Listing #1',
      meta: {
        price: 100000,
        currency: 'UZS',
        location: 'Tashkent',
        imageUri: 'https://picsum.photos/seed/fav-1/300/300',
      },
    },
  ];
}

function PinOneHarness() {
  const { actions } = useFamous();
  return (
    <>
      <Pressable
        testID='scenario-pin-one'
        onPress={() => {
          actions.mergePaymos(buildOnePaymo());
          actions.togglePinnedPaymosId('pay-1');
        }}
      >
        <Text>Pin one</Text>
      </Pressable>
      <FavoritesScreen />
    </>
  );
}

describe('FavoritesScreen remote sync failure', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsFocused.mockReturnValue(true);
    jest.spyOn(Alert, 'alert');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows Alert when favorites remove fails and reconcile check fails', async () => {
    jest.useFakeTimers();
    const eventBus = new EventBus();
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    const screen = render(
      <LinguiProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <AutoSignIn>
              <AppCoreProvider eventBus={eventBus}>
                <SearchProvider>
                  <FamousProvider>
                    <FavoriteRemoteSyncProvider>
                      <PinOneHarness />
                    </FavoriteRemoteSyncProvider>
                  </FamousProvider>
                </SearchProvider>
              </AppCoreProvider>
            </AutoSignIn>
          </AuthProvider>
        </QueryClientProvider>
      </LinguiProvider>
    );

    await act(async () => {
      fireEvent.press(screen.getByTestId('scenario-pin-one'));
    });

    expect(screen.getByTestId('home-offer-card-pay-1-root')).toBeTruthy();

    await act(async () => {
      fireEvent.press(screen.getByTestId('home-offer-card-pay-1-favorite'));
    });

    await act(async () => {
      jest.advanceTimersByTime(FAVORITE_REMOTE_SYNC_DEBOUNCE_MS);
    });
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(mockRemove).toHaveBeenCalled();
    expect(mockCheck).toHaveBeenCalled();
    expect(Alert.alert).toHaveBeenCalledWith(
      'Ошибка',
      'Не удалось обновить избранное. Попробуйте ещё раз.'
    );

    jest.useRealTimers();
  });

  it('does not show global Alert when Favorites tab is not focused', async () => {
    mockIsFocused.mockReturnValue(false);
    const eventBus = new EventBus();
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <LinguiProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <AutoSignIn>
              <AppCoreProvider eventBus={eventBus}>
                <SearchProvider>
                  <FamousProvider>
                    <FavoriteRemoteSyncProvider>
                      <FavoritesScreen />
                    </FavoriteRemoteSyncProvider>
                  </FamousProvider>
                </SearchProvider>
              </AppCoreProvider>
            </AutoSignIn>
          </AuthProvider>
        </QueryClientProvider>
      </LinguiProvider>
    );

    await act(async () => {
      eventBus.emit('favorites:remote_sync_failed', { adId: 'any-id' });
    });

    expect(Alert.alert).not.toHaveBeenCalled();
  });
});
