/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act } from '@testing-library/react-native';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { NotificationsSettingsScreen } from './NotificationsSettings.connected';

let capturedProps: any;
let mockCapturedStatusModalPropsById: Record<string, any>;
const mockLoadToggles = jest.fn();
const mockSaveToggles = jest.fn();

jest.mock('./NotificationsSettings.screen', () => ({
  NotificationsSettingsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

jest.mock('./utils/notificationsSettingsStorage', () => ({
  notificationsSettingsStorage: {
    loadToggles: (...args: any[]) => mockLoadToggles(...args),
    saveToggles: (...args: any[]) => mockSaveToggles(...args),
    clear: () => undefined,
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
    jest.useFakeTimers();
    jest.clearAllMocks();
    capturedProps = undefined;
    mockCapturedStatusModalPropsById = {};
    mockLoadToggles.mockReturnValue(null);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders view props and keeps error modal hidden by default', () => {
    mockCanGoBack.mockReturnValue(false);

    renderConnected();

    expect(capturedProps.headerTitle).toBe('Настройки уведомлений');
    expect(capturedProps.items).toBeTruthy();
    expect(Array.isArray(capturedProps.items)).toBe(true);

    expect(mockCapturedStatusModalPropsById['notifications-settings-toggle-error'].visible).toBe(false);
  });

  it('initializes items by merging stored toggles map', () => {
    mockLoadToggles.mockReturnValue({ news: true, delivery: false });

    renderConnected();

    const byId = Object.fromEntries(capturedProps.items.map((x: any) => [x.id, x.enabled]));
    expect(byId.news).toBe(true);
    expect(byId.delivery).toBe(false);
  });

  it('persists toggles on change', () => {
    renderConnected();

    const before = capturedProps.items.find((x: any) => x.id === 'news')?.enabled;
    expect(typeof before).toBe('boolean');

    act(() => {
      capturedProps.onToggle('news');
    });

    act(() => {
      jest.advanceTimersByTime(350);
    });

    expect(mockSaveToggles).toHaveBeenCalledTimes(1);
    const savedMap = mockSaveToggles.mock.calls[0][0];
    expect(savedMap).toEqual(expect.objectContaining({ news: !before }));
  });
});

