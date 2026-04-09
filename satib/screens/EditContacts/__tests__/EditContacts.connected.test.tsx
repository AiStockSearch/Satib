/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { APP_ROUTER } from '@/constants/ROUTER';

import { EditContactsScreen } from '../EditContacts.connected';

let capturedProps: any;
let capturedLocationModalProps: any;

jest.mock('../EditContacts.screen', () => ({
  EditContactsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

jest.mock('@/components/Modal', () => {
  const actual = jest.requireActual('@/components/Modal');
  return {
    ...actual,
    RequisitesLocationModal: (props: any) => {
      capturedLocationModalProps = props;
      return null;
    },
  };
});

jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: () => null,
}));

jest.mock('@/wrapper/Modal/wrapper.modal', () => ({
  ModalWrapper: ({ children }: any) => children ?? null,
}));

jest.mock('@/components/Molecules/Modal/ModalState', () => ({
  ModalState: () => null,
}));

const mockLocationModalShow = jest.fn();
const mockLocationModalHide = jest.fn();

jest.mock('@/wrapper/Modal/action.modal', () => ({
  useModalVisible: () => ({
    visible: false,
    show: mockLocationModalShow,
    hide: mockLocationModalHide,
  }),
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
const mockUpdateMutate = jest.fn();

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

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({ isSignedIn: true }),
}));

jest.mock('@/api/users', () => ({
  buildProfileDisplayName: () => 'Виктор Андреев',
  buildLocationLine: () => 'Адижан',
  useUserMeQuery: () => ({
    data: { id: 'user-1', phone: '+998-71-120-55-00', name: '' },
  }),
  useUpdateMeMutation: () => ({
    isPending: false,
    mutate: mockUpdateMutate,
  }),
}));

describe('EditContacts.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    capturedLocationModalProps = undefined;
    mockUpdateMutate.mockReset();
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>,
    );

    capturedProps.onPressBack();

    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigate Home when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>,
    );

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('passes localized title/description to view', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>,
    );

    expect(capturedProps.title).toBe('Контактные данные');
    expect(capturedProps.nameLabel).toBe('Имя');
    expect(capturedProps.locationLabel).toBe('Ваше местоположение');
    expect(capturedProps.phoneLabel).toBe('Ваш контактный номер');
    expect(capturedProps.saveLabel).toBe('Сохранить');
    expect(capturedProps.nameValue).toBe('Виктор Андреев');
    expect(capturedProps.locationValue).toBe('Адижан');
    expect(capturedProps.phoneCountry.id).toBe('uz');
    expect(capturedProps.phoneDigits).toBe('711205500');
  });

  it('opens location modal on location press', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>,
    );

    capturedProps.onPressLocation();

    expect(mockLocationModalShow).toHaveBeenCalledTimes(1);
  });

  it('updates location when modal onSelectValue is called', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>,
    );

    expect(capturedProps.locationValue).toBe('Адижан');
    expect(typeof capturedLocationModalProps.onSelectValue).toBe('function');

    act(() => {
      capturedLocationModalProps.onSelectValue('Ташкент');
    });

    expect(capturedProps.locationValue).toBe('Ташкент');
  });

  it('sends updated phone in update payload on save', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditContactsScreen />
      </LinguiProvider>,
    );

    act(() => {
      capturedProps.onChangePhoneDigits('901234567');
    });

    act(() => {
      capturedProps.onPressSave();
    });

    expect(mockUpdateMutate).toHaveBeenCalledTimes(1);
    expect(mockUpdateMutate).toHaveBeenCalledWith(
      expect.objectContaining({
        phone: '+998901234567',
      }),
      expect.any(Object),
    );
  });
});

