/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

const mockTokenClearTokens = jest.fn(async (_reason: string) => undefined);
const mockTokenGetAuthSessionRealm = jest.fn(() => 'site' as const);

jest.mock('@/core', () => ({
  tokenManager: {
    getAuthSessionRealm: () => mockTokenGetAuthSessionRealm(),
    clearTokens: (reason: string) => mockTokenClearTokens(reason),
  },
}));

jest.mock('@/api/auth/authApi', () => ({
  authApi: {
    logout: jest.fn().mockResolvedValue(undefined),
  },
}));

import { SettingsScreen } from './Settings.connected';

let capturedProps: any;
let capturedActionModalProps: any;
let mockCapturedStatusModalPropsById: Record<string, any>;
let mockSignOut: jest.Mock;
let mockDeleteAccount: jest.Mock;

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

jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: (props: any) => {
    if (!mockCapturedStatusModalPropsById) {
      mockCapturedStatusModalPropsById = {};
    }
    mockCapturedStatusModalPropsById[props.testIDPrefix] = props;
    return null;
  },
}));

const mockUseAuth = jest.fn();
jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => mockUseAuth(),
}));

const mockUseUserMeQuery = jest.fn();
const mockUseDeleteAccountMutation = jest.fn();
jest.mock('@/api/users', () => ({
  useUserMeQuery: (...args: unknown[]) => mockUseUserMeQuery(...args),
  useDeleteAccountMutation: () => mockUseDeleteAccountMutation(),
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual<typeof import('@react-navigation/native')>('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      canGoBack: mockCanGoBack,
      goBack: mockGoBack,
      navigate: mockNavigate,
    }),
  };
});

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 10, left: 0 }),
}));

function renderSettings() {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <SettingsScreen />
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

describe('Settings.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockTokenClearTokens.mockClear();
    mockTokenGetAuthSessionRealm.mockReturnValue('site');
    capturedProps = undefined;
    capturedActionModalProps = undefined;
    mockCapturedStatusModalPropsById = {};
    mockSignOut = jest.fn();
    mockDeleteAccount = jest.fn(async () => undefined);
    mockUseAuth.mockReturnValue({ signOut: mockSignOut, isSignedIn: true });
    mockUseUserMeQuery.mockReturnValue({ data: { id: 'user-1' } });
    mockUseDeleteAccountMutation.mockReturnValue({ isPending: false, mutateAsync: mockDeleteAccount });
  });

  it('wires row actions and opens delete modal', () => {
    mockCanGoBack.mockReturnValue(false);

    renderSettings();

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

  it('shows auth-required modal when userId is missing', () => {
    mockCanGoBack.mockReturnValue(false);
    mockUseUserMeQuery.mockReturnValue({ data: null });

    renderSettings();
    const rows = capturedProps.blocks[0].rows;
    const deleteAccount = rows.find((r: any) => r.id === 'delete-account');

    act(() => {
      deleteAccount.onPress();
    });

    expect(mockCapturedStatusModalPropsById['delete-account-auth-required'].visible).toBe(true);
    expect(capturedActionModalProps.visible).toBe(false);
  });

  it('shows auth-required modal when me data exists but id is missing', () => {
    mockCanGoBack.mockReturnValue(false);
    mockUseUserMeQuery.mockReturnValue({ data: { phone: '+998901234567' } });

    renderSettings();
    const rows = capturedProps.blocks[0].rows;
    const deleteAccount = rows.find((r: any) => r.id === 'delete-account');

    act(() => {
      deleteAccount.onPress();
    });

    expect(mockCapturedStatusModalPropsById['delete-account-auth-required'].visible).toBe(true);
    expect(capturedActionModalProps.visible).toBe(false);
  });

  it('runs delete-account happy path from confirm modal', async () => {
    mockCanGoBack.mockReturnValue(false);

    renderSettings();
    const rows = capturedProps.blocks[0].rows;
    const deleteAccount = rows.find((r: any) => r.id === 'delete-account');

    act(() => {
      deleteAccount.onPress();
    });

    await act(async () => {
      await capturedActionModalProps.onPrimaryPress();
    });

    expect(mockDeleteAccount).toHaveBeenCalledWith('user-1');
    expect(mockSignOut).toHaveBeenCalledTimes(1);
  });

  it('shows delete-error modal when delete fails', async () => {
    mockCanGoBack.mockReturnValue(false);
    mockDeleteAccount.mockRejectedValueOnce(new Error('delete failed'));

    renderSettings();
    const rows = capturedProps.blocks[0].rows;
    const deleteAccount = rows.find((r: any) => r.id === 'delete-account');

    act(() => {
      deleteAccount.onPress();
    });

    await act(async () => {
      await capturedActionModalProps.onPrimaryPress();
    });

    expect(mockCapturedStatusModalPropsById['delete-account-error'].visible).toBe(true);
    expect(mockCapturedStatusModalPropsById['delete-account-error'].description).toBe('delete failed');
    expect(mockSignOut).not.toHaveBeenCalled();
  });

  it('goBack button navigates Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    renderSettings();

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith('Home');
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('goBack button calls navigation.goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    renderSettings();

    capturedProps.onPressBack();

    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});

