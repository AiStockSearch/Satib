/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { NotificationsScreen } from './Notifications.connected';

let capturedProps: any;
let capturedStatusModalProps: any;

jest.mock('./Notifications.screen', () => ({
  NotificationsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));
jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: (props: any) => {
    capturedStatusModalProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 7, left: 0 }),
}));

describe('Notifications.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    capturedStatusModalProps = undefined;
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <NotificationsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigate Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <NotificationsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith('Home');
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('passes initial items to view', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <NotificationsScreen />
      </LinguiProvider>
    );

    expect(capturedProps.headerTitle).toBe('Уведомления');
    expect(Array.isArray(capturedProps.sections)).toBe(true);
    expect(capturedProps.sections).toHaveLength(2);
    expect(capturedProps.sections[0].title).toBe('Сегодня');
    expect(capturedProps.sections[0].data).toHaveLength(2);
    expect(capturedProps.sections[1].title).toBe('Вчера');
    expect(capturedProps.sections[1].data).toHaveLength(6);
  });

  it('opens status modal only for activated notification', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <NotificationsScreen />
      </LinguiProvider>
    );

    expect(capturedStatusModalProps.visible).toBe(false);

    act(() => {
      capturedProps.onPressNotification('saved-item');
    });
    expect(capturedStatusModalProps.visible).toBe(false);

    act(() => {
      capturedProps.onPressNotification('activated');
    });
    expect(capturedStatusModalProps.visible).toBe(true);
    expect(capturedStatusModalProps.testIDPrefix).toBe('notifications-enabled-modal');
  });
});

