import React, { act, useEffect } from 'react';
import { Text } from 'react-native';
import { render, waitFor } from '@testing-library/react-native';

import { EventBus } from '@/core/events/EventBus';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { SearchProvider, useSearch } from './SearchContext';
import type { SearchContextValue } from './SearchContext';

function SearchStateProbe() {
  const { searchQueries } = useSearch();
  return <Text testID='search-queries'>{searchQueries.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join('|')}</Text>;
}

function ActionsCollector({ onCollect }: { onCollect: (value: SearchContextValue['actions']) => void }) {
  const { actions } = useSearch();
  useEffect(() => {
    onCollect(actions);
  }, [actions, onCollect]);
  return null;
}

describe('SearchContext', () => {
  it('adds, dedups, removes and clears search queries', async () => {
    const eventBus = new EventBus();
    let actions: SearchContextValue['actions'] | null = null;

    const { getByTestId } = render(
      <AppCoreProvider eventBus={eventBus}>
        <SearchProvider>
          <SearchStateProbe />
          <ActionsCollector
            onCollect={(next) => {
              actions = next;
            }}
          />
        </SearchProvider>
      </AppCoreProvider>
    );

    await waitFor(() => {
      expect(actions).not.toBeNull();
    });

    await act(async () => {
      actions!.addSearchQuery('q1');
      actions!.addSearchQuery('q1');
      actions!.addSearchQuery({ query: 'q2', categoryPath: 'cat' });
    });

    await waitFor(() => {
      expect(getByTestId('search-queries').props.children).toContain('q1');
      expect(getByTestId('search-queries').props.children).toContain('"query":"q2"');
    });

    await act(async () => {
      actions!.removeSearchQuery('q1');
    });

    await waitFor(() => {
      expect(getByTestId('search-queries').props.children).not.toContain('q1');
    });

    await act(async () => {
      actions!.clearSearchQueries();
    });

    await waitFor(() => {
      expect(getByTestId('search-queries').props.children).toBe('');
    });
  });
});
