import React from 'react';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { Linking } from 'react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast';
import { uiLogInfo } from '@/core/logger';

jest.mock('@/components/Molecules/BriefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));
jest.mock('@/core/logger', () => {
  const actual = jest.requireActual('@/core/logger');
  return {
    ...actual,
    uiLogInfo: jest.fn(),
  };
});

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
  let openURLSpy: jest.SpyInstance;

  beforeEach(() => {
    nav.navigate.mockReset();
    mocks.startSms.mutate.mockReset();
    mocks.registerSms.mutate.mockReset();
    openURLSpy = jest.spyOn(Linking, 'openURL').mockResolvedValueOnce();
    (showBriefHintToast as jest.Mock).mockReset();
    (uiLogInfo as jest.Mock).mockReset();
  });

  afterEach(() => {
    openURLSpy.mockRestore();
  });

  it('register mode uses sms login start endpoint after geo is completed', () => {
    mocks.registerSms.mutate.mockImplementation(
      (_input: unknown, opts?: { onSuccess?: () => void }) => opts?.onSuccess?.()
    );

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { SignInSmsStartConnected } = require('./SignInSmsStart.connected');
    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected
          navigation={nav as any}
          route={{ params: { initialMode: 'login' } } as any}
        />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('auth-tabs.register'));
    fireEvent.changeText(getByTestId('signInSmsStart.phoneField.input'), '901234567');
    fireEvent.press(getByTestId('signInSmsStart.submitButton'));

    expect(mocks.registerSms.mutate).toHaveBeenCalledTimes(1);
    expect(nav.navigate).toHaveBeenCalledWith(
      'SignInSmsConfirm',
      expect.objectContaining({ mode: 'register' })
    );
  });

  it('pressing user agreement opens legal URL', async () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { SignInSmsStartConnected } = require('./SignInSmsStart.connected');
    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected
          navigation={nav as any}
          route={{ params: { initialMode: 'login' } } as any}
        />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('signInSmsStart.legal.userAgreementLink'));

    await waitFor(() => {
      expect(openURLSpy).toHaveBeenCalledWith('https://birbir.uz/ru/legal/user-agreement');
    });
    expect(uiLogInfo).toHaveBeenCalledWith(
      'ui.action',
      expect.objectContaining({ actionId: 'auth.sms_start.user_agreement_open_success' })
    );
  });

  it('shows fallback toast when opening user agreement fails', async () => {
    openURLSpy.mockReset();
    openURLSpy.mockRejectedValueOnce(new Error('cannot open'));
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { SignInSmsStartConnected } = require('./SignInSmsStart.connected');
    const { getByTestId } = renderWithRestyle(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <LinguiProvider>
        <SignInSmsStartConnected
          navigation={nav as any}
          route={{ params: { initialMode: 'login' } } as any}
        />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('signInSmsStart.legal.userAgreementLink'));

    await waitFor(() => {
      expect(showBriefHintToast).toHaveBeenCalledWith('Не удалось открыть ссылку');
    });
    expect(uiLogInfo).toHaveBeenCalledWith(
      'ui.action',
      expect.objectContaining({ actionId: 'auth.sms_start.user_agreement_open_error' })
    );
  });
});
