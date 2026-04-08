/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { APP_ROUTER } from '@/constants/ROUTER';

import { EditEmailScreen } from '../EditEmail.connected';

let capturedProps: any;

jest.mock('../EditEmail.screen', () => ({
  EditEmailView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));
jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: () => null,
}));
jest.mock('@/wrapper/Modal/wrapper.modal', () => ({
  ModalWrapper: ({ children }: any) => children ?? null,
}));
jest.mock('@/components/Molecules/Modal/ModalState', () => ({
  ModalState: () => null,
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

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({ isSignedIn: true }),
}));

jest.mock('@/api/users', () => ({
  useUserMeQuery: () => ({
    data: { id: 'user-1', email: 'viktoriia.kravchenko@gmail.com' },
  }),
  useUpdateMeMutation: () => ({
    isPending: false,
    mutate: jest.fn(),
  }),
}));

describe('EditEmail.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <EditEmailScreen />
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
        <EditEmailScreen />
      </LinguiProvider>,
    );

    capturedProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('passes localized title/labels and default email value to view', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditEmailScreen />
      </LinguiProvider>,
    );

    expect(capturedProps.title).toBe('Изменить email-адрес');
    expect(capturedProps.emailLabel).toBe('Email-адрес');
    expect(capturedProps.saveLabel).toBe('Сохранить');
    expect(capturedProps.emailValue).toBe('viktoriia.kravchenko@gmail.com');
    expect(typeof capturedProps.emailPlaceholder).toBe('string');
    expect(typeof capturedProps.saveDisabled).toBe('boolean');
    expect(typeof capturedProps.saveLoading).toBe('boolean');
    expect(typeof capturedProps.emailEditable).toBe('boolean');
    expect(typeof capturedProps.emailStatus).toBe('string');
  });

  it('enables Save when email becomes valid (trimmed)', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <EditEmailScreen />
      </LinguiProvider>,
    );

    expect(capturedProps.saveDisabled).toBe(false);

    act(() => {
      capturedProps.onChangeEmail('bad-email');
    });
    expect(capturedProps.emailStatus).toBe('error');
    expect(capturedProps.saveDisabled).toBe(true);

    act(() => {
      capturedProps.onChangeEmail('  user@example.com  ');
    });
    expect(capturedProps.emailStatus).toBe('success');
    expect(capturedProps.saveDisabled).toBe(false);
  });
});

