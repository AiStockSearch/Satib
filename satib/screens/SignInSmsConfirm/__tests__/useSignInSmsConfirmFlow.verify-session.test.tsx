/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';
import { i18n as linguiI18n } from '@lingui/core';

import { useSignInSmsConfirmFlow } from '../useSignInSmsConfirmFlow';

jest.mock('@/components/Molecules/BriefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

jest.mock('@/core/logger', () => ({
  authUiLog: jest.fn(),
}));

type Mutation = {
  mutate: jest.Mock<void, [input: unknown, opts: { onSuccess?: () => void; onError?: (e: unknown) => void }]>;
  isPending: boolean;
};

const createMutation = (): Mutation => ({
  mutate: jest.fn(),
  isPending: false,
});

const createDeps = () => {
  return {
    i18n: { _: (message: unknown) => String(message) },
    phone: '+998901234567',
    mode: 'login' as const,
    signIn: jest.fn(),
    goBack: jest.fn(),
    confirmLogin: createMutation(),
    confirmRegister: createMutation(),
    resendLogin: createMutation(),
    resendRegister: createMutation(),
    requestSessionVerification: jest.fn(),
  };
};

describe('useSignInSmsConfirmFlow session verification', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    linguiI18n.load('ru', {});
    linguiI18n.activate('ru');
  });

  it('calls requestSessionVerification for ambiguous confirm errors', () => {
    const deps = createDeps();
    deps.confirmLogin.mutate.mockImplementation((_input, opts) => {
      opts.onError?.({ response: { status: 401, data: { message: 'Forbidden' } } });
    });

    const { result } = renderHook(() => useSignInSmsConfirmFlow(deps));

    act(() => {
      result.current.handlers.onChangeCode('1234');
    });
    act(() => {
      result.current.handlers.onSubmit();
    });

    expect(deps.requestSessionVerification).toHaveBeenCalledTimes(1);
    expect(deps.requestSessionVerification).toHaveBeenCalledWith({
      source: 'auth_flow',
      reason: 'auth_error_ambiguous',
      status: 401,
    });
  });

  it('does not call requestSessionVerification for INVALID_CODE', () => {
    const deps = createDeps();
    deps.confirmLogin.mutate.mockImplementation((_input, opts) => {
      opts.onError?.({ response: { status: 400, data: { message: 'Неверный код' } } });
    });

    const { result } = renderHook(() => useSignInSmsConfirmFlow(deps));

    act(() => {
      result.current.handlers.onChangeCode('1234');
    });
    act(() => {
      result.current.handlers.onSubmit();
    });

    expect(deps.requestSessionVerification).not.toHaveBeenCalled();
  });
});
