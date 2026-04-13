import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { EventBus } from '@/core/events';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { FamousProvider, useFamous } from '@/core/react/contexts/FamousContext';

import { useFavoriteIsPinned } from './useFavoriteIsPinned';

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

describe('useFavoriteIsPinned', () => {
  it('отражает наличие id в pinnedPaymosIds', () => {
    const wrapper = createWrapper();
    const { result } = renderHook(
      () => {
        const pinned = useFavoriteIsPinned('ad-7');
        const { actions } = useFamous();
        return { pinned, actions };
      },
      { wrapper }
    );

    expect(result.current.pinned).toBe(false);

    act(() => {
      result.current.actions.togglePinnedPaymosId('ad-7');
    });
    expect(result.current.pinned).toBe(true);
  });

  it('возвращает false для пустого / невалидного id', () => {
    const wrapper = createWrapper();
    const { result: r1 } = renderHook(() => useFavoriteIsPinned(''), { wrapper });
    expect(r1.current).toBe(false);

    const { result: r2 } = renderHook(() => useFavoriteIsPinned('   '), { wrapper });
    expect(r2.current).toBe(false);
  });
});
