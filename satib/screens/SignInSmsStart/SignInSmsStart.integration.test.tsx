import React from 'react';
import { act, fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { SignInSmsStartConnected } from './SignInSmsStart.connected';
import { SignInSmsStartScreen } from './SignInSmsStart.screen';
import type { SignInSmsStartHandlers, SignInSmsStartViewModel } from './SignInSmsStart.types';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

jest.mock('@/utils/requestUserGeolocation', () => ({
  requestUserGeolocation: async () => ({ ok: true, coords: { latitude: 0, longitude: 0 } }),
}));

const mockToastSpy = jest.fn();
jest.mock('@/components/Molecules/BriefHintToast', () => ({
  showBriefHintToast: (msg: string) => mockToastSpy(msg),
}));

const mockStartSms = { mutate: jest.fn(), isPending: false, error: null as unknown };
const mockRegisterSms = { mutate: jest.fn(), isPending: false, error: null as unknown };
jest.mock('@/api/auth/useAuthMutations', () => ({
  useStartSmsLoginMutation: () => mockStartSms,
  useRegisterSmsStartMutation: () => mockRegisterSms,
}));

describe('SignInSmsStart (integration)', () => {
  beforeEach(() => {
    mockStartSms.mutate.mockReset();
    mockRegisterSms.mutate.mockReset();
    mockStartSms.error = null;
    mockRegisterSms.error = null;
    mockToastSpy.mockReset();
  });

  it('does not submit until phone is complete', () => {
    const nav = { navigate: jest.fn() };
    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
      </LinguiProvider>
    );

    fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '901');
    fireEvent.press(getByTestId('signInSmsStart.submitButton'));

    expect(mockStartSms.mutate).toHaveBeenCalledTimes(0);
  });

  it('renders legal disclaimer texts', () => {
    const nav = { navigate: jest.fn() };
    const { getByText } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
      </LinguiProvider>
    );

    expect(
      getByText('Авторизуюсь, вы соглашаетесь с политикой обработки персональных данных и')
    ).toBeTruthy();
    expect(getByText('пользовательским соглашением')).toBeTruthy();
  });

  it('calls onPressUserAgreement when legal link is pressed', () => {
    const onPressUserAgreement = jest.fn();
    const vm: SignInSmsStartViewModel = {
      tabLoginLabel: 'Вход',
      tabRegisterLabel: 'Регистрация',
      mode: 'login',
      phoneLabel: 'Телефон',
      phonePlaceholder: '',
      submitLabel: 'Получить смс',
      legalPrefixText: 'Авторизуюсь, вы соглашаетесь с политикой обработки персональных данных и',
      legalLinkText: 'пользовательским соглашением',
      selectedCountryTitle: 'Таджикистан',
      selectedCountryFlag: '🇹🇯',
      selectedDialCode: '+992',
      isSubmitting: false,
      errorMessage: null,
    };
    const handlers: SignInSmsStartHandlers = {
      onChangeMode: jest.fn(),
      onPressCountry: jest.fn(),
      onChangePhone: jest.fn(),
      onSubmit: jest.fn(),
      onPressUserAgreement,
    };

    const { getByText, getByTestId } = renderWithRestyle(
      <SignInSmsStartScreen
        vm={vm}
        handlers={handlers}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        country={
          {
            code: 'tj',
            name: 'Tajikistan',
            dialCode: '+992',
            flag: '🇹🇯',
            placeholder: '+992 XX XXX XX XX',
          } as any
        }
        phoneDigits=''
      />
    );

    expect(getByText(vm.legalPrefixText)).toBeTruthy();
    expect(getByText(vm.legalLinkText)).toBeTruthy();

    fireEvent.press(getByTestId('signInSmsStart.legal.userAgreementLink'));
    expect(onPressUserAgreement).toHaveBeenCalledTimes(1);
  });

  it('submits full phone with +7 after selecting Russia', () => {
    const nav = { navigate: jest.fn() };
    mockStartSms.mutate.mockImplementation((_input: unknown, opts?: { onSuccess?: () => void }) =>
      opts?.onSuccess?.()
    );

    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
      </LinguiProvider>
    );

    // pick Russia in modal
    fireEvent.press(getByTestId('signInSmsStart.phoneField.countryButton'));
    fireEvent.press(getByTestId('auth-flag-modal.option.ru'));

    // enter national digits for +7 (10 digits)
    fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '9991234567');
    fireEvent.press(getByTestId('signInSmsStart.submitButton'));

    expect(mockStartSms.mutate).toHaveBeenCalledWith(
      { phone: '+79991234567' },
      expect.objectContaining({ onSuccess: expect.any(Function) })
    );
    expect(nav.navigate).toHaveBeenCalledWith(
      'SignInSmsConfirm',
      expect.objectContaining({ phone: '+79991234567' })
    );
  });

  it('submits full phone with +992 after selecting Tajikistan', () => {
    const nav = { navigate: jest.fn() };
    mockStartSms.mutate.mockImplementation((_input: unknown, opts?: { onSuccess?: () => void }) =>
      opts?.onSuccess?.()
    );

    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('signInSmsStart.phoneField.countryButton'));
    fireEvent.press(getByTestId('auth-flag-modal.option.tj'));

    fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '901234567');
    fireEvent.press(getByTestId('signInSmsStart.submitButton'));

    expect(mockStartSms.mutate).toHaveBeenCalledWith(
      { phone: '+992901234567' },
      expect.objectContaining({ onSuccess: expect.any(Function) })
    );
    expect(nav.navigate).toHaveBeenCalledWith(
      'SignInSmsConfirm',
      expect.objectContaining({ phone: '+992901234567' })
    );
  });

  it('submits register flow via register mutation and navigates with mode=register', () => {
    const nav = { navigate: jest.fn() };
    mockRegisterSms.mutate.mockImplementation(
      (_input: unknown, opts?: { onSuccess?: () => void }) => opts?.onSuccess?.()
    );

    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
      </LinguiProvider>
    );

    // switch to register tab
    fireEvent.press(getByTestId('auth-tabs.register'));

    fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '901234567');
    fireEvent.press(getByTestId('signInSmsStart.submitButton'));

    expect(mockRegisterSms.mutate).toHaveBeenCalledTimes(1);
    expect(nav.navigate).toHaveBeenCalledWith(
      'SignInSmsConfirm',
      expect.objectContaining({ phone: expect.any(String), mode: 'register' })
    );
  });

  it('shows error from register mutation when in register mode', () => {
    const nav = { navigate: jest.fn() };
    mockRegisterSms.error = {
      response: { data: { message: 'Телефон уже зарегистрирован' } },
    } as unknown;

    const { getByTestId, getByText } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('auth-tabs.register'));
    // mapped to a human-readable message
    expect(getByText('Такой телефон уже зарегистрирован. Войдите через SMS-код.')).toBeTruthy();
  });

  it('starts cooldown on rate-limit and blocks submit until cooldown ends', () => {
    jest.useFakeTimers();
    const nav = { navigate: jest.fn() };

    mockStartSms.mutate.mockImplementation(
      (_input: unknown, opts?: { onError?: (e: unknown) => void }) => {
        opts?.onError?.({
          response: { data: { message: 'Слишком часто. Повторите через 3 сек.' } },
        });
      }
    );

    try {
      const { getByTestId, getByText } = renderWithRestyle(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        <LinguiProvider>
          <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
        </LinguiProvider>
      );

      fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '901234567');
      fireEvent.press(getByTestId('signInSmsStart.submitButton'));

      expect(mockStartSms.mutate).toHaveBeenCalledTimes(1);
      expect(getByText(/Получить смс\s+\(3s\)/)).toBeTruthy();

      // Still blocked while cooldown > 0
      fireEvent.press(getByTestId('signInSmsStart.submitButton'));
      expect(mockStartSms.mutate).toHaveBeenCalledTimes(1);

      // After 3 seconds cooldown ends
      act(() => {
        jest.advanceTimersByTime(3000);
      });
      expect(getByText(/^Получить смс$/)).toBeTruthy();
    } finally {
      act(() => {
        jest.runOnlyPendingTimers();
      });
      jest.useRealTimers();
    }
  });

  it('auto switches to register when login says not registered', () => {
    const nav = { navigate: jest.fn() };
    mockStartSms.mutate.mockImplementation(
      (_input: unknown, opts?: { onError?: (e: unknown) => void }) => {
        opts?.onError?.({
          response: {
            data: {
              statusCode: 401,
              message: 'Номер телефона не зарегистрирован',
              error: 'Unauthorized',
            },
          },
        });
      }
    );
    mockRegisterSms.mutate.mockImplementation(
      (_input: unknown, opts?: { onSuccess?: () => void }) => opts?.onSuccess?.()
    );

    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
      </LinguiProvider>
    );

    fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '901234567');
    fireEvent.press(getByTestId('signInSmsStart.submitButton'));

    expect(mockStartSms.mutate).toHaveBeenCalledTimes(1);
    expect(mockToastSpy).toHaveBeenCalledWith('Номер не найден. Переключили на регистрацию.');

    // auto submit should use register mutation right away (no second press)
    expect(mockRegisterSms.mutate).toHaveBeenCalledTimes(1);
  });

  it('auto switches to login when register says already registered', () => {
    const nav = { navigate: jest.fn() };
    mockRegisterSms.mutate.mockImplementation(
      (_input: unknown, opts?: { onError?: (e: unknown) => void }) => {
        opts?.onError?.({
          response: {
            data: {
              statusCode: 409,
              message: 'Такой телефон уже зарегистрирован. Войдите через SMS-код.',
              error: 'Conflict',
            },
          },
        });
      }
    );
    mockStartSms.mutate.mockImplementation((_input: unknown, opts?: { onSuccess?: () => void }) =>
      opts?.onSuccess?.()
    );

    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('auth-tabs.register'));
    fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '901234567');
    fireEvent.press(getByTestId('signInSmsStart.submitButton'));

    expect(mockRegisterSms.mutate).toHaveBeenCalledTimes(1);
    expect(mockToastSpy).toHaveBeenCalledWith('Номер уже зарегистрирован. Переключили на вход.');

    // auto submit should use login mutation right away (no second press)
    expect(mockStartSms.mutate).toHaveBeenCalledTimes(1);
  });
});
