/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import { uiEventBus } from '@/core/events/uiEventBus';

import { notificationsSettingsStorage } from '../utils/notificationsSettingsStorage';
import { useNotificationCategoryToggleValue } from './useNotificationCategoryToggleValue';

jest.mock('../utils/notificationsSettingsStorage', () => ({
  notificationsSettingsStorage: {
    loadToggles: jest.fn(),
  },
}));

describe('useNotificationCategoryToggleValue', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('updates value when uiEventBus emits change event', () => {
    (notificationsSettingsStorage.loadToggles as jest.Mock).mockReturnValue({ news: false });
    const { result } = renderHook(() => useNotificationCategoryToggleValue('news'));
    expect(result.current.value).toBe(false);

    (notificationsSettingsStorage.loadToggles as jest.Mock).mockReturnValue({ news: true });
    act(() => {
      uiEventBus.emit('notifications:settings:category_toggles_changed', { source: 'storage' });
    });

    expect(result.current.value).toBe(true);
  });

  it('unsubscribes on unmount (no refresh after unmount)', () => {
    (notificationsSettingsStorage.loadToggles as jest.Mock).mockReturnValue({ news: false });
    const { unmount } = renderHook(() => useNotificationCategoryToggleValue('news'));

    (notificationsSettingsStorage.loadToggles as jest.Mock).mockClear();
    unmount();

    act(() => {
      uiEventBus.emit('notifications:settings:category_toggles_changed', { source: 'storage' });
    });

    expect(notificationsSettingsStorage.loadToggles).not.toHaveBeenCalled();
  });
});

