import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { act, render, waitFor } from '@testing-library/react-native';
import type { QueryClient } from '@tanstack/react-query';
import { QueryClientProvider } from '@tanstack/react-query';

import { favoritesApi } from '@/api/ads';
import { EventBus } from '@/core/events';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider, useFamous } from '@/core/react/contexts/FamousContext';

import { useHybridFavorite } from '../useHybridFavorite';

jest.mock('@/api/ads', () => {
  const actual = jest.requireActual('@/api/ads');
  return {
    ...actual,
    favoritesApi: {
      add: jest.fn(),
      remove: jest.fn(),
    },
  };
});

function createTestQueryClient(): QueryClient {
  const { QueryClient } = require('@tanstack/react-query');
  return new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
}

function StateProbe({ itemId }: { itemId: string }) {
  const queryClient = React.useMemo(() => createTestQueryClient(), []);
  const { state } = useFamous();
  const [errorCount, setErrorCount] = React.useState(0);

  const favorite = useHybridFavorite({
    queryClient,
    itemId,
    serverIsFavorite: false,
    onFavoriteToggleError: () => setErrorCount((c) => c + 1),
  });

  return (
    <QueryClientProvider client={queryClient}>
      <Text testID='effective-is-favorite'>{favorite.isFavorite ? '1' : '0'}</Text>
      <Text testID='local-pinned'>{state.pinnedPaymosIds.join('|')}</Text>
      <Text testID='error-count'>{String(errorCount)}</Text>
      <Text testID='press' onPress={favorite.onPressFavorite}>
        press
      </Text>
    </QueryClientProvider>
  );
}

describe('useHybridFavorite', () => {
  it('toggles local Famous immediately and does not rollback on API error', async () => {
    (favoritesApi.add as jest.Mock).mockRejectedValueOnce(new Error('net'));

    const eventBus = new EventBus();
    const { getByTestId } = render(
      <AppCoreProvider eventBus={eventBus}>
        <FamousProvider>
          <StateProbe itemId='ad-1' />
        </FamousProvider>
      </AppCoreProvider>
    );

    await act(async () => {
      getByTestId('press').props.onPress();
    });

    // Hybrid: UI becomes favorite immediately (optimistic/local-first).
    await waitFor(() => {
      expect(getByTestId('effective-is-favorite').props.children).toBe('1');
    });

    await waitFor(() => {
      expect(getByTestId('error-count').props.children).toBe('1');
    });

    // No rollback on API error.
    expect(getByTestId('effective-is-favorite').props.children).toBe('1');
  });
});

