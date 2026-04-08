import React from 'react';
import { act, render } from '@testing-library/react-native';

import { EventBus } from '@/core/events';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';

import { useMyAdsRemoteInvalidateSubscription } from '../useMyAdsRemoteInvalidateSubscription';

function Harness({ reload }: { reload: () => void }) {
  useMyAdsRemoteInvalidateSubscription({ reload });
  return null;
}

describe('useMyAdsRemoteInvalidateSubscription', () => {
  it('invokes reload when eventBus emits my-ads:invalidate', () => {
    const eventBus = new EventBus();
    const reload = jest.fn();

    render(
      <AppCoreProvider eventBus={eventBus}>
        <Harness reload={reload} />
      </AppCoreProvider>,
    );

    act(() => {
      eventBus.emit('my-ads:invalidate', undefined);
    });

    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('uses the latest reload callback without resubscribing (ref pattern)', () => {
    const eventBus = new EventBus();
    const reloadA = jest.fn();
    const reloadB = jest.fn();

    const { rerender } = render(
      <AppCoreProvider eventBus={eventBus}>
        <Harness reload={reloadA} />
      </AppCoreProvider>,
    );

    rerender(
      <AppCoreProvider eventBus={eventBus}>
        <Harness reload={reloadB} />
      </AppCoreProvider>,
    );

    act(() => {
      eventBus.emit('my-ads:invalidate', undefined);
    });

    expect(reloadA).not.toHaveBeenCalled();
    expect(reloadB).toHaveBeenCalledTimes(1);
  });
});
