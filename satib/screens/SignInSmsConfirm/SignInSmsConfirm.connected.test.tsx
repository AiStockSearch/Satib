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
};

jest.mock('@/api/auth/useAuthMutations', () => ({
  useStartSmsLoginMutation: () => mocks.startSms,
  useConfirmSmsLoginMutation: () => mocks.confirmSms,
}));

jest.mock('@avasapp/react-native-otp-autofill', () => ({
  useOtpListener: () => ({ startListener: jest.fn(), stopListener: jest.fn() }),
}));

describe('SignInSmsConfirmConnected', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mocks.startSms.mutate.mockReset();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('locks resend until timer ends and resets after resend', () => {
    mocks.startSms.mutate.mockImplementation((_input: unknown, opts?: { onSuccess?: () => void }) => {
      opts?.onSuccess?.();
    });

    const { getByTestId, queryByTestId } = renderWithRestyle(
      // NativeStackScreenProps shape is big; component uses only route.params.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsConfirmConnected route={{ params: { phone: '+998901234567', mode: 'login' } } as any} navigation={{} as any} />
      </LinguiProvider>
    );

    expect(queryByTestId('signInSmsConfirm.resendButton')).toBeNull();

    act(() => {
      jest.advanceTimersByTime(59000);
    });

    const resendBtn = getByTestId('signInSmsConfirm.resendButton');
    fireEvent.press(resendBtn);
    expect(mocks.startSms.mutate).toHaveBeenCalledTimes(1);

    const timerChip = getByTestId('signInSmsConfirm.timerChip');
    expect(timerChip).toBeTruthy();
    // after press, button should be hidden again (timer restarted)
    expect(queryByTestId('signInSmsConfirm.resendButton')).toBeNull();
  });

  it('applies retry-after seconds on resend rate-limit', () => {
    mocks.startSms.mutate.mockImplementation((_input: unknown, opts?: { onError?: (e: unknown) => void }) => {
      opts?.onError?.({ response: { data: { message: 'Слишком часто. Повторите через 5 сек.' } } });
    });

    const { getByTestId, getByText, queryByTestId } = renderWithRestyle(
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

    // timer should be reset to 00:05
    expect(getByTestId('signInSmsConfirm.timerChip')).toBeTruthy();
    expect(getByText('00:05')).toBeTruthy();
    expect(queryByTestId('signInSmsConfirm.resendButton')).toBeNull();
  });
});

