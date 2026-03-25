import React from 'react';
import { act, fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { SignInSmsStartConnected } from './SignInSmsStart.connected';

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

const mockStartSms = { mutate: jest.fn(), isPending: false, error: null as unknown };
jest.mock('@/api/auth/useAuthMutations', () => ({
  useStartSmsLoginMutation: () => mockStartSms,
}));

describe('SignInSmsStart (integration)', () => {
  beforeEach(() => {
    mockStartSms.mutate.mockReset();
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

  it('submits full phone with +7 after selecting Russia', () => {
    const nav = { navigate: jest.fn() };
    mockStartSms.mutate.mockImplementation((_input: unknown, opts?: { onSuccess?: () => void }) => opts?.onSuccess?.());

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
    expect(nav.navigate).toHaveBeenCalledWith('SignInSmsConfirm', expect.objectContaining({ phone: '+79991234567' }));
  });

  it('starts cooldown on rate-limit and blocks submit until cooldown ends', () => {
    jest.useFakeTimers();
    const nav = { navigate: jest.fn() };

    mockStartSms.mutate.mockImplementation((_input: unknown, opts?: { onError?: (e: unknown) => void }) => {
      opts?.onError?.({ response: { data: { message: 'Слишком часто. Повторите через 3 сек.' } } });
    });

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
});

