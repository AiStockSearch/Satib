import React from 'react';
import { fireEvent, act } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { SignInSmsConfirmConnected } from './SignInSmsConfirm.connected';
import { LinguiProvider } from '@/i18n/LinguiProvider';

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({ signIn: jest.fn() }),
}));

const mocks = {
  startSms: { mutate: jest.fn(), isPending: false, error: null as unknown },
  confirmSms: { mutate: jest.fn(), isPending: false, error: null as unknown },
  registerSms: { mutate: jest.fn(), isPending: false, error: null as unknown },
  confirmRegisterSms: { mutate: jest.fn(), isPending: false, error: null as unknown },
};

jest.mock('@/api/auth/useAuthMutations', () => ({
  useStartSmsLoginMutation: () => mocks.startSms,
  useConfirmSmsLoginMutation: () => mocks.confirmSms,
  useRegisterSmsStartMutation: () => mocks.registerSms,
  useConfirmRegisterSmsMutation: () => mocks.confirmRegisterSms,
}));

const mockToastSpy = jest.fn();
jest.mock('@/components/Molecules/BriefHintToast', () => ({
  showBriefHintToast: (msg: string) => mockToastSpy(msg),
}));

jest.mock('@avasapp/react-native-otp-autofill', () => ({
  useOtpListener: () => ({ startListener: jest.fn(), stopListener: jest.fn() }),
}));

describe('SignInSmsConfirmConnected', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mocks.startSms.mutate.mockReset();
    mocks.registerSms.mutate.mockReset();
    mocks.confirmSms.mutate.mockReset();
    mocks.confirmRegisterSms.mutate.mockReset();
    mockToastSpy.mockReset();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('locks resend until timer ends and resets after resend', () => {
    mocks.startSms.mutate.mockImplementation(
      (_input: unknown, opts?: { onSuccess?: (data: { message: string }) => void }) => {
        opts?.onSuccess?.({ message: 'ok' });
      }
    );

    const { getByTestId } = renderWithRestyle(
      // NativeStackScreenProps shape is big; component uses only route.params.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsConfirmConnected route={{ params: { phone: '+998901234567', mode: 'login' } } as any} navigation={{} as any} />
      </LinguiProvider>
    );

    // New UX keeps resend button mounted while cooldown is active.
    expect(getByTestId('signInSmsConfirm.resendButton')).toBeTruthy();

    act(() => {
      jest.advanceTimersByTime(59000);
    });

    const resendBtn = getByTestId('signInSmsConfirm.resendButton');
    fireEvent.press(resendBtn);
    expect(mocks.startSms.mutate).toHaveBeenCalledTimes(1);

    const timerChip = getByTestId('signInSmsConfirm.timerChip');
    expect(timerChip).toBeTruthy();
    // after press, button remains mounted in DOM (cooldown state is visual/disabled).
    expect(getByTestId('signInSmsConfirm.resendButton')).toBeTruthy();
  });

  it('applies retry-after seconds on resend rate-limit', () => {
    mocks.startSms.mutate.mockImplementation((_input: unknown, opts?: { onError?: (e: unknown) => void }) => {
      opts?.onError?.({ response: { data: { message: 'Слишком часто. Повторите через 5 сек.' } } });
    });

    const { getByTestId, getByText } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsConfirmConnected route={{ params: { phone: '+998901234567', mode: 'login' } } as any} navigation={{} as any} />
      </LinguiProvider>
    );

    act(() => {
      jest.advanceTimersByTime(59000);
    });

    fireEvent.press(getByTestId('signInSmsConfirm.resendButton'));
    expect(mocks.startSms.mutate).toHaveBeenCalledTimes(1);

    // on resend error: toast shown, timer set to retry-after while resend button stays mounted
    expect(mockToastSpy).toHaveBeenCalledWith('Слишком часто. Повторите через 5 сек.');
    expect(getByTestId('signInSmsConfirm.timerChip')).toBeTruthy();
    expect(getByText('00:05')).toBeTruthy();
    expect(getByTestId('signInSmsConfirm.resendButton')).toBeTruthy();
  });

  it('submits confirm via confirmRegisterSms mutation when mode=register', () => {
    mocks.confirmRegisterSms.mutate.mockImplementation((_input: unknown, opts?: { onSuccess?: () => void }) => {
      opts?.onSuccess?.();
    });

    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsConfirmConnected route={{ params: { phone: '+998901234567', mode: 'register' } } as any} navigation={{} as any} />
      </LinguiProvider>
    );

    fireEvent.changeText(getByTestId('signInSmsConfirm.otp.input.0'), '1234');
    fireEvent.press(getByTestId('signInSmsConfirm.submitButton'));

    expect(mocks.confirmRegisterSms.mutate).toHaveBeenCalledWith(
      { phone: '+998901234567', code: '1234' },
      expect.any(Object)
    );
  });

  it('does not submit when code is incomplete', () => {
    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsConfirmConnected route={{ params: { phone: '+998901234567', mode: 'login' } } as any} navigation={{} as any} />
      </LinguiProvider>
    );

    fireEvent.changeText(getByTestId('signInSmsConfirm.otp.input.0'), '12');
    fireEvent.press(getByTestId('signInSmsConfirm.submitButton'));
    expect(mocks.confirmSms.mutate).toHaveBeenCalledTimes(0);
  });

  it('shows inline error and clears code on invalid code', () => {
    mocks.confirmSms.mutate.mockImplementation((_input: unknown, opts?: { onError?: (e: unknown) => void }) => {
      opts?.onError?.({ response: { data: { message: 'Неверный код' } } });
    });

    const { getByTestId, getByText } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsConfirmConnected route={{ params: { phone: '+998901234567', mode: 'login' } } as any} navigation={{} as any} />
      </LinguiProvider>
    );

    fireEvent.changeText(getByTestId('signInSmsConfirm.otp.input.0'), '1234');
    fireEvent.press(getByTestId('signInSmsConfirm.submitButton'));

    expect(getByText('Неверный код')).toBeTruthy();
    expect(mockToastSpy).toHaveBeenCalledTimes(0);
    // code cleared => first cell should become empty
    expect(getByTestId('signInSmsConfirm.otp.input.0').props.value).toBe('');
  });

  it('shows neutral hint while code is incomplete and hides when complete', () => {
    const { getByTestId, queryByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsConfirmConnected route={{ params: { phone: '+998901234567', mode: 'login' } } as any} navigation={{} as any} />
      </LinguiProvider>
    );

    expect(queryByTestId('signInSmsConfirm.hint')).toBeNull();
    fireEvent.changeText(getByTestId('signInSmsConfirm.otp.input.0'), '1');
    expect(getByTestId('signInSmsConfirm.hint')).toBeTruthy();

    fireEvent.changeText(getByTestId('signInSmsConfirm.otp.input.0'), '1234');
    expect(queryByTestId('signInSmsConfirm.hint')).toBeNull();
  });
});

