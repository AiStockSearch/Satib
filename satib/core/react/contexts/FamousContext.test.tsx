import React, { act, useEffect } from 'react';
import { Text } from 'react-native';
import { render, waitFor } from '@testing-library/react-native';

import { EventBus } from '@/core/events/EventBus';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider, useFamous } from './FamousContext';
import type { FamousContextValue } from './FamousContext';

function FamousStateProbe() {
  const { state } = useFamous();
  return (
    <>
      <Text testID='famous-search'>{state.searchQueries.join('|')}</Text>
      <Text testID='famous-pinned'>{state.pinnedPaymosIds.join('|')}</Text>
      <Text testID='famous-paymos'>{state.paymos.map((p) => p.id).join('|')}</Text>
    </>
  );
}

function ActionsCollector({ onCollect }: { onCollect: (value: FamousContextValue['actions']) => void }) {
  const { actions } = useFamous();
  useEffect(() => {
    onCollect(actions);
  }, [actions, onCollect]);
  return null;
}

describe('FamousContext', () => {
  it('updates famous slice via actions', async () => {
    const eventBus = new EventBus();

    let actions: FamousContextValue['actions'] | null = null;

    const { getByTestId } = render(
      <AppCoreProvider eventBus={eventBus}>
        <FamousProvider>
          <FamousStateProbe />
          <ActionsCollector onCollect={(a) => { actions = a; }} />
        </FamousProvider>
      </AppCoreProvider>,
    );

    await waitFor(() => {
      expect(actions).not.toBeNull();
    });

    await act(async () => {
      actions!.addSearchQuery('q1');
      actions!.addSearchQuery('q1');
      actions!.mergePaymos([
        { id: 'p1', label: 'one' },
        { id: 'p2', label: 'two' },
        { id: 'p1', label: 'one-dup' },
      ]);
      actions!.togglePinnedPaymosId('p1');
    });

    await waitFor(() => {
      expect(getByTestId('famous-search').props.children).toBe('q1');
      expect(getByTestId('famous-pinned').props.children).toBe('p1');
      expect(getByTestId('famous-paymos').props.children).toBe('p1|p2');
    });
  });
});

