import { uiEventBus } from '@/core/events';

import {
  __resetBottomTabsVisibilityLockForTests,
  bottomTabsAcquireHidden,
  bottomTabsReleaseHidden,
  ensureBottomTabsVisible,
} from './bottomTabsVisibilityLock';

describe('bottomTabsVisibilityLock', () => {
  afterEach(() => {
    __resetBottomTabsVisibilityLockForTests();
  });

  it('emits hide once on first acquire and show after matching releases', () => {
    const emitSpy = jest.spyOn(uiEventBus, 'emit');
    bottomTabsAcquireHidden();
    bottomTabsAcquireHidden();
    expect(emitSpy).toHaveBeenCalledTimes(1);
    expect(emitSpy).toHaveBeenCalledWith('ui:bottom-tabs:hide', undefined);
    bottomTabsReleaseHidden();
    expect(emitSpy).toHaveBeenCalledTimes(1);
    bottomTabsReleaseHidden();
    expect(emitSpy).toHaveBeenCalledTimes(2);
    expect(emitSpy).toHaveBeenLastCalledWith('ui:bottom-tabs:show', undefined);
    emitSpy.mockRestore();
  });

  it('ensureBottomTabsVisible resets depth and emits show', () => {
    const emitSpy = jest.spyOn(uiEventBus, 'emit');
    bottomTabsAcquireHidden();
    bottomTabsAcquireHidden();
    emitSpy.mockClear();
    ensureBottomTabsVisible();
    expect(emitSpy).toHaveBeenCalledTimes(1);
    expect(emitSpy).toHaveBeenCalledWith('ui:bottom-tabs:show', undefined);
    emitSpy.mockRestore();
  });
});
