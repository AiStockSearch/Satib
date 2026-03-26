/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { NotificationsSettingsScreen } from './NotificationsSettings.connected';

let capturedProps: any;
let mockCapturedStatusModalPropsById: Record<string, any>;

jest.mock('./NotificationsSettings.screen', () => ({
  NotificationsSettingsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: (props: any) => {
    if (!mockCapturedStatusModalPropsById) {
      mockCapturedStatusModalPropsById = {};
    }
    mockCapturedStatusModalPropsById[props.testIDPrefix] = props;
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

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 10, left: 0 }),
}));

function renderConnected() {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <NotificationsSettingsScreen />
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

describe('NotificationsSettings.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    mockCapturedStatusModalPropsById = {};
  });

  it('renders view props and keeps error modal hidden by default', () => {
    mockCanGoBack.mockReturnValue(false);

    renderConnected();

    expect(capturedProps.headerTitle).toBe('Настройки уведомлений');
    expect(capturedProps.items).toBeTruthy();
    expect(Array.isArray(capturedProps.items)).toBe(true);

    expect(mockCapturedStatusModalPropsById['notifications-settings-toggle-error'].visible).toBe(false);
  });
});

