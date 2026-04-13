import React from 'react';
import { render, act, fireEvent } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Pressable, Text, View } from 'react-native';

import { EventBus } from '@/core/events';
import { famousMergePaymos, famousSetPinnedPaymosExplicit } from '@/core/datastore/actions';
import { AppCoreProvider, useAppCore, useDataStoreSelector } from '@/core/react/AppCoreProvider';
import { FamousProvider } from '@/core/react/contexts/FamousContext';
import { SearchProvider } from '@/core/react/contexts/SearchContext';
import { AuthProvider, useAuth } from '@/navigation/auth/AuthContext';

import { FavoriteAuthSessionCleanup } from '../FavoriteAuthSessionCleanup';
import { FavoriteRemoteSyncProvider } from '../FavoriteRemoteSyncContext';

function PinsCount() {
  const n = useDataStoreSelector((s) => s.famous.pinnedPaymosIds.length);
  return <Text testID='pins-count'>{n}</Text>;
}

function SessionFlow() {
  const { signIn, signOut, isSignedIn } = useAuth();
  const { dataStore } = useAppCore();

  React.useEffect(() => {
    if (!isSignedIn) signIn();
  }, [isSignedIn, signIn]);

  return (
    <View>
      <Pressable
        testID='pin-one'
        onPress={() => {
          dataStore.dispatch(famousMergePaymos([{ id: 'p1', label: 'P' }]));
          dataStore.dispatch(famousSetPinnedPaymosExplicit('p1', true));
        }}
      >
        <Text>pin</Text>
      </Pressable>
      <Pressable testID='sign-out' onPress={signOut}>
        <Text>out</Text>
      </Pressable>
      <PinsCount />
      <FavoriteAuthSessionCleanup />
    </View>
  );
}

describe('FavoriteAuthSessionCleanup', () => {
  it('clears query cache and famous pins on sign-out', async () => {
    const eventBus = new EventBus();
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    queryClient.setQueryData(['ads', 'probe', 'x'], { ok: true });

    const screen = render(
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AppCoreProvider eventBus={eventBus}>
            <SearchProvider>
              <FamousProvider>
                <FavoriteRemoteSyncProvider>
                  <SessionFlow />
                </FavoriteRemoteSyncProvider>
              </FamousProvider>
            </SearchProvider>
          </AppCoreProvider>
        </AuthProvider>
      </QueryClientProvider>
    );

    await act(async () => {
      await Promise.resolve();
    });

    await act(async () => {
      fireEvent.press(screen.getByTestId('pin-one'));
    });
    expect(screen.getByTestId('pins-count').props.children).toBe(1);
    expect(queryClient.getQueryData(['ads', 'probe', 'x'])).toEqual({ ok: true });

    await act(async () => {
      fireEvent.press(screen.getByTestId('sign-out'));
    });

    expect(queryClient.getQueryCache().findAll().length).toBe(0);
    expect(screen.getByTestId('pins-count').props.children).toBe(0);
  });
});
