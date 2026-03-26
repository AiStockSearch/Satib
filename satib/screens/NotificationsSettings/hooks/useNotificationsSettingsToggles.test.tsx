/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

import { useNotificationsSettingsToggles } from './useNotificationsSettingsToggles';

describe('useNotificationsSettingsToggles', () => {
  const initialItems: NotificationToggleItemModel[] = [
    { id: 'news', title: 'News', subtitle: 'n', enabled: false },
    { id: 'delivery', title: 'Delivery', subtitle: 'd', enabled: true },
  ];

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('initializes items by merging stored toggles map', () => {
    const storage = {
      loadToggles: () => ({ news: true, delivery: false }),
      saveToggles: jest.fn(),
    };

    const { result } = renderHook(() =>
      useNotificationsSettingsToggles({
        initialItems,
        storage,
      })
    );

    const byId = Object.fromEntries(result.current.items.map((x) => [x.id, x.enabled]));
    expect(byId.news).toBe(true);
    expect(byId.delivery).toBe(false);
  });

  it('debounces save and persists last state', () => {
    const saveToggles = jest.fn();
    const storage = {
      loadToggles: () => null,
      saveToggles,
    };

    const { result } = renderHook(() =>
      useNotificationsSettingsToggles({
        initialItems,
        storage,
        debounceMs: 300,
      })
    );

    act(() => {
      result.current.onToggle('news'); // false -> true
      result.current.onToggle('news'); // true -> false (last write wins)
    });

    expect(saveToggles).toHaveBeenCalledTimes(0);

    act(() => {
      jest.advanceTimersByTime(350);
    });

    expect(saveToggles).toHaveBeenCalledTimes(1);
    expect(saveToggles.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        news: false,
      })
    );
  });

  it('flushes pending save on unmount', () => {
    const saveToggles = jest.fn();
    const storage = {
      loadToggles: () => null,
      saveToggles,
    };

    const { result, unmount } = renderHook(() =>
      useNotificationsSettingsToggles({
        initialItems,
        storage,
        debounceMs: 300,
      })
    );

    act(() => {
      result.current.onToggle('news');
    });

    unmount();

    expect(saveToggles).toHaveBeenCalledTimes(1);
  });

  it('calls onError when save throws', () => {
    const onError = jest.fn();
    const storage = {
      loadToggles: () => null,
      saveToggles: () => {
        throw new Error('save-failed');
      },
    };

    const { result } = renderHook(() =>
      useNotificationsSettingsToggles({
        initialItems,
        storage,
        debounceMs: 10,
        onError,
      })
    );

    act(() => {
      result.current.onToggle('news');
      jest.advanceTimersByTime(20);
    });

    expect(onError).toHaveBeenCalledTimes(1);
  });
});

