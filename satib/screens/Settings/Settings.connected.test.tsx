/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { SettingsScreen } from './Settings.connected';

let capturedProps: any;
let capturedActionModalProps: any;

jest.mock('./Settings.screen', () => ({
  SettingsScreenView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

jest.mock('@/components/Modal/ActionModal', () => ({
  ActionModal: (props: any) => {
    capturedActionModalProps = props;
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
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 10, left: 0 }),
}));

describe('Settings.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    capturedActionModalProps = undefined;
  });

  it('wires row actions and opens delete modal', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <SettingsScreen />
      </LinguiProvider>
    );

    const rows = capturedProps.blocks[0].rows;
    expect(rows).toHaveLength(5);

    const editContacts = rows.find((r: any) => r.id === 'edit-contacts');
    const editEmail = rows.find((r: any) => r.id === 'edit-email');
    const requisites = rows.find((r: any) => r.id === 'requisites');
    const notifications = rows.find((r: any) => r.id === 'notifications');
    const deleteAccount = rows.find((r: any) => r.id === 'delete-account');

    expect(editContacts?.onPress).toBeInstanceOf(Function);
    expect(editEmail?.onPress).toBeInstanceOf(Function);
    expect(requisites?.onPress).toBeInstanceOf(Function);
    expect(notifications?.onPress).toBeInstanceOf(Function);
    expect(deleteAccount?.onPress).toBeInstanceOf(Function);

    editContacts.onPress();
    editEmail.onPress();
    requisites.onPress();
    notifications.onPress();
    act(() => {
      deleteAccount.onPress();
    });

    expect(mockNavigate).toHaveBeenNthCalledWith(1, 'EditContacts');
    expect(mockNavigate).toHaveBeenNthCalledWith(2, 'EditEmail');
    expect(mockNavigate).toHaveBeenNthCalledWith(3, 'RequisitesSettings');
    expect(mockNavigate).toHaveBeenNthCalledWith(4, 'NotificationsSettings');
    expect(mockNavigate).toHaveBeenCalledTimes(4);

    expect(capturedActionModalProps.visible).toBe(true);
    expect(capturedActionModalProps.testIDPrefix).toBe('delete-account-modal');
  });

  it('goBack button navigates Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <SettingsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith('Home');
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('goBack button calls navigation.goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <SettingsScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});

