import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { EventBus } from '@/core/events';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider, useFamous } from '@/core/react/contexts/FamousContext';

import { useFavoritePinnedCount } from './useFavoritePinnedCount';

function createWrapper() {
  const eventBus = new EventBus();
  return function W({ children }: { children: React.ReactNode }) {
    return (
      <AppCoreProvider eventBus={eventBus}>
        <FamousProvider>{children}</FamousProvider>
      </AppCoreProvider>
    );
  };
}

describe('useFavoritePinnedCount', () => {
  it('возвращает длину pinnedPaymosIds', () => {
    const wrapper = createWrapper();
    const { result } = renderHook(
      () => {
        const count = useFavoritePinnedCount();
        const { actions } = useFamous();
        return { count, actions };
      },
      { wrapper }
    );

    expect(result.current.count).toBe(0);

    act(() => {
      result.current.actions.togglePinnedPaymosId('ad-9');
    });
    expect(result.current.count).toBe(1);
  });
});
