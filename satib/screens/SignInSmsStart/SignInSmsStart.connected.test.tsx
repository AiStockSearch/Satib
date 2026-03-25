import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';

jest.mock('@/components/Molecules/BriefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

const nav = { navigate: jest.fn() };

const mocks = {
  startSms: { mutate: jest.fn(), isPending: false, error: null as unknown },
  registerSms: { mutate: jest.fn(), isPending: false, error: null as unknown },
};

jest.mock('@/api/auth/useAuthMutations', () => ({
  useStartSmsLoginMutation: () => mocks.startSms,
  useRegisterSmsStartMutation: () => mocks.registerSms,
}));

jest.mock('@/utils/requestUserGeolocation', () => ({
  requestUserGeolocation: async () => ({ ok: true, coords: { latitude: 0, longitude: 0 } }),
}));

describe('SignInSmsStartConnected', () => {
  beforeEach(() => {
    nav.navigate.mockReset();
    mocks.startSms.mutate.mockReset();
    mocks.registerSms.mutate.mockReset();
  });

  it('register mode uses sms login start endpoint after geo is completed', () => {
    mocks.registerSms.mutate.mockImplementation((_input: unknown, opts?: { onSuccess?: () => void }) => opts?.onSuccess?.());

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { SignInSmsStartConnected } = require('./SignInSmsStart.connected');
    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected navigation={nav as any} route={{ params: { initialMode: 'login' } } as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('auth-tabs.register'));
    fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '901234567');
    fireEvent.press(getByTestId('signInSmsStart.submitButton'));

    expect(mocks.registerSms.mutate).toHaveBeenCalledTimes(1);
    expect(nav.navigate).toHaveBeenCalledWith('SignInSmsConfirm', expect.objectContaining({ mode: 'register' }));
  });
});

