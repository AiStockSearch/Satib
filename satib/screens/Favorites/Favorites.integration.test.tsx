import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { favoritesApi } from '@/api/ads';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({ navigate: jest.fn() }),
    /** useFocusEffect требует NavigationContainer; в интеграционном тесте достаточно no-op. */
    useFocusEffect: () => {},
  };
});

jest.mock('@/api/ads', () => {
  const actual = jest.requireActual('@/api/ads');
  return {
    ...actual,
    favoritesApi: {
      ...actual.favoritesApi,
      listFavorites: jest.fn().mockResolvedValue([]),
      bulkCheck: jest.fn().mockResolvedValue({ favorites: [] }),
    },
  };
});

import { EventBus } from '@/core/events';
import { FavoriteRemoteSyncProvider } from '@/core/favorites/FavoriteRemoteSyncContext';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { SearchProvider, useSearch } from '@/core/react/contexts/SearchContext';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AuthProvider, useAuth } from '@/navigation/auth/AuthContext';

import { FavoritesScreen } from './Favorites.connected';

function AutoSignIn({ children }: { children: React.ReactNode }) {
  const { signIn, isSignedIn } = useAuth();
  React.useEffect(() => {
    if (!isSignedIn) signIn();
  }, [isSignedIn, signIn]);
  return <>{children}</>;
}

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: ({ testID }: { testID?: string }) => React.createElement(View, { testID }),
  };
});

jest.mock('react-native-safe-area-context', () => {
  return {
    SafeAreaProvider: ({ children }: { children: unknown }) => children,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('@/components/Modal', () => {
  const actual = jest.requireActual('@/components/Modal');
  return {
    ...actual,
    SavedSearchActionsSheet: () => null,
  };
});

jest.mock('@/components/Modal/ActionModal', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    ActionModal: ({
      visible,
      onPrimaryPress,
      onSecondaryPress,
      testIDPrefix = 'action-modal',
    }: {
      visible: boolean;
      onPrimaryPress: () => void;
      onSecondaryPress: () => void;
      testIDPrefix?: string;
    }) => {
      if (!visible) return null;
      return React.createElement(
        View,
        { testID: `${testIDPrefix}-mock-root` },
        React.createElement(Pressable, {
          accessibilityRole: 'button',
          testID: `${testIDPrefix}-primary`,
          onPress: onPrimaryPress,
        }),
        React.createElement(Pressable, {
          accessibilityRole: 'button',
          testID: `${testIDPrefix}-secondary`,
          onPress: onSecondaryPress,
        })
      );
    },
  };
});

function buildPaymos(count: number) {
  return Array.from({ length: count }).map((_, idx) => ({
    id: `pay-${idx + 1}`,
    label: `Listing #${idx + 1}`,
    meta: {
      price: 100000 + idx,
      currency: 'UZS',
      location: 'Tashkent',
      imageUri: `https://picsum.photos/seed/fav-${idx + 1}/300/300`,
    },
  }));
}

function FamousIntegrationHarness() {
  const { state, actions } = useFamous();
  const { searchQueries, actions: searchActions } = useSearch();

  return (
    <>
      <View>
        <Pressable
          testID='scenario-add-150'
          onPress={() => {
            actions.mergePaymos(buildPaymos(150));
            actions.mergePaymos([{ id: 'pay-151', label: 'Listing \u0023151' }]);
          }}
        >
          <Text>Add 151 paymos</Text>
        </Pressable>

        <Pressable
          testID='scenario-pin-first-2'
          onPress={() => {
            actions.togglePinnedPaymosId('pay-1');
            actions.togglePinnedPaymosId('pay-2');
          }}
        >
          <Text>Pin first two</Text>
        </Pressable>

        <Pressable
          testID='scenario-add-searches'
          onPress={() => {
            searchActions.addSearchQuery('Аренда Ташкент');
            searchActions.addSearchQuery({
              query: 'Аренда Андижан',
              categoryPath: 'Долгосрочная аренда квартир / Квартиры / Недвижимость',
              sortLabel: 'Сначала дешевле',
              emailEnabled: true,
            });
          }}
        >
          <Text>Add searches</Text>
        </Pressable>
      </View>

      <Text testID='probe-paymos-count'>{state.paymos.length}</Text>
      <Text testID='probe-pinned-count'>{state.pinnedPaymosIds.length}</Text>
      <Text testID='probe-search-count'>{searchQueries.length}</Text>

      <FavoritesScreen />
    </>
  );
}

describe('Favorites + Famous core integration', () => {
  jest.setTimeout(120_000);

  beforeEach(() => {
    jest.clearAllMocks();
    (favoritesApi.listFavorites as jest.Mock).mockResolvedValue([]);
  });

  it('supports 150 limit, pin/unpin, search remove and clear-all via screen controls', async () => {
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
                      <FamousIntegrationHarness />
                    </FavoriteRemoteSyncProvider>
                  </FamousProvider>
                </SearchProvider>
              </AppCoreProvider>
            </AutoSignIn>
          </AuthProvider>
        </QueryClientProvider>
      </LinguiProvider>
    );

    fireEvent.press(screen.getByTestId('scenario-add-150'));
    fireEvent.press(screen.getByTestId('scenario-pin-first-2'));
    fireEvent.press(screen.getByTestId('scenario-add-searches'));

    await waitFor(() => {
      expect(screen.getByTestId('probe-paymos-count').props.children).toBe(150);
      expect(screen.getByTestId('probe-pinned-count').props.children).toBe(2);
      expect(screen.getByTestId('probe-search-count').props.children).toBe(2);
    });

    // Favorites tab: two pinned cards visible.
    expect(screen.getByTestId('home-offer-card-pay-1-root')).toBeTruthy();
    expect(screen.getByTestId('home-offer-card-pay-2-root')).toBeTruthy();

    // Heart toggle removes first pinned favorite.
    fireEvent.press(screen.getByTestId('home-offer-card-pay-1-favorite'));
    await waitFor(() => {
      expect(screen.queryByTestId('home-offer-card-pay-1-root')).toBeNull();
      expect(screen.getByTestId('probe-pinned-count').props.children).toBe(1);
    });

    // Switch to saved searches and remove one row.
    fireEvent.press(screen.getByTestId('favorites-tab-savedSearches'));
    fireEvent.press(screen.getByTestId('saved-search-remove-Аренда Ташкент-0'));
    await waitFor(() => {
      expect(screen.getByTestId('favorites-saved-search-remove-primary')).toBeTruthy();
    });
    fireEvent.press(screen.getByTestId('favorites-saved-search-remove-primary'));
    await waitFor(() => {
      expect(screen.getByTestId('probe-search-count').props.children).toBe(1);
    });

    // Clear all saved searches.
    fireEvent.press(screen.getByTestId('saved-search-clear-all'));
    await waitFor(() => {
      expect(screen.getByTestId('favorites-saved-search-clear-all-primary')).toBeTruthy();
    });
    fireEvent.press(screen.getByTestId('favorites-saved-search-clear-all-primary'));
    await waitFor(() => {
      expect(screen.getByTestId('probe-search-count').props.children).toBe(0);
      expect(screen.getByTestId('favorites-empty')).toBeTruthy();
    });
  });

  it('keeps local location subtitle when server favorite has no address fields', async () => {
    (favoritesApi.listFavorites as jest.Mock).mockResolvedValue([
      {
        id: 'pay-1',
        title: 'Listing #1',
        price: 100000,
        previewUrl: 'https://picsum.photos/seed/fav-1/300/300',
      },
    ]);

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
                      <FamousIntegrationHarness />
                    </FavoriteRemoteSyncProvider>
                  </FamousProvider>
                </SearchProvider>
              </AppCoreProvider>
            </AutoSignIn>
          </AuthProvider>
        </QueryClientProvider>
      </LinguiProvider>
    );

    fireEvent.press(screen.getByTestId('scenario-add-150'));
    fireEvent.press(screen.getByTestId('scenario-pin-first-2'));

    await waitFor(() => {
      expect(screen.getByTestId('home-offer-card-pay-1-subtitle')).toBeTruthy();
      expect(screen.getByText('Tashkent')).toBeTruthy();
    });
  });
});

