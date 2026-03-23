import React from 'react';
import { render } from '@testing-library/react-native';

import { useBottomTabsVisibility } from './useBottomTabsVisibility';
import { uiEventBus } from '@/core/events/uiEventBus';

function Probe() {
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();

  React.useEffect(() => {
    hideBottomTabs();
    showBottomTabs();
  }, [hideBottomTabs, showBottomTabs]);

  return null;
}

describe('useBottomTabsVisibility', () => {
  it('emits hide/show UI events', () => {
    const emitSpy = jest.spyOn(uiEventBus, 'emit');

    render(<Probe />);

    expect(emitSpy).toHaveBeenNthCalledWith(1, 'ui:bottom-tabs:hide', undefined);
    expect(emitSpy).toHaveBeenNthCalledWith(2, 'ui:bottom-tabs:show', undefined);
  });
});
