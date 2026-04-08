/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { useNotificationsSelection } from '../useNotificationsSelection';

const L = appRestyleThemeLight.colors;

describe('useNotificationsSelection', () => {
  it('opens modal and calls markRead only for unread item', () => {
    const markRead = jest.fn();
    const dismiss = jest.fn();

    const sections = [
      {
        id: 'today',
        title: 'Сегодня',
        data: [
          {
            id: 'n1',
            title: 'T1',
            message: 'M1',
            time: 't',
            iconName: 'bell',
            iconColor: L.notificationTitle,
            iconBackground: L.notificationCardSurface,
            unread: true,
          },
          {
            id: 'n2',
            title: 'T2',
            message: 'M2',
            time: 't',
            iconName: 'bell',
            iconColor: L.notificationTitle,
            iconBackground: L.notificationCardSurface,
            unread: false,
          },
        ],
      },
    ] as any;

    const { result } = renderHook(() => useNotificationsSelection({ sections, markRead, dismiss }));

    expect(result.current.modalVisible).toBe(false);

    act(() => {
      result.current.onPressNotification({ id: 'n1', unread: true } as any);
    });

    expect(result.current.modalVisible).toBe(true);
    expect(result.current.selected?.title).toBe('T1');
    expect(markRead).toHaveBeenCalledTimes(1);
    expect(markRead).toHaveBeenCalledWith('n1');

    act(() => {
      result.current.hideModal();
    });

    expect(result.current.modalVisible).toBe(false);

    act(() => {
      result.current.onPressNotification({ id: 'n2', unread: false } as any);
    });

    expect(result.current.modalVisible).toBe(true);
    expect(result.current.selected?.title).toBe('T2');
    expect(markRead).toHaveBeenCalledTimes(1);
  });

  it('dismisses selected and closes modal on settled', () => {
    const markRead = jest.fn();
    const dismiss = jest.fn((_id: string, onSettled?: () => void) => onSettled?.());

    const sections = [
      {
        id: 'today',
        title: 'Сегодня',
        data: [
          {
            id: 'n1',
            title: 'T1',
            message: 'M1',
            time: 't',
            iconName: 'bell',
            iconColor: L.notificationTitle,
            iconBackground: L.notificationCardSurface,
            unread: false,
          },
        ],
      },
    ] as any;

    const { result } = renderHook(() => useNotificationsSelection({ sections, markRead, dismiss }));

    act(() => {
      result.current.onPressNotification({ id: 'n1', unread: false } as any);
    });

    expect(result.current.modalVisible).toBe(true);

    act(() => {
      result.current.onDismissSelected();
    });

    expect(dismiss).toHaveBeenCalledTimes(1);
    expect(dismiss.mock.calls[0][0]).toBe('n1');
    expect(result.current.modalVisible).toBe(false);
  });

  it('keeps actionUrl and actionLabel on selected details', () => {
    const markRead = jest.fn();
    const dismiss = jest.fn();

    const sections = [
      {
        id: 'today',
        title: 'Сегодня',
        data: [
          {
            id: 'n1',
            title: 'T1',
            message: 'M1',
            time: 't',
            iconName: 'bell',
            iconColor: L.notificationTitle,
            iconBackground: L.notificationCardSurface,
            unread: false,
            actionUrl: 'satib://chats',
            actionLabel: 'Go',
          },
        ],
      },
    ] as any;

    const { result } = renderHook(() => useNotificationsSelection({ sections, markRead, dismiss }));

    act(() => {
      result.current.onPressNotification({ id: 'n1', unread: false } as any);
    });

    expect(result.current.selected?.actionUrl).toBe('satib://chats');
    expect(result.current.selected?.actionLabel).toBe('Go');
  });
});

