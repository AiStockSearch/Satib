import {
  useConfirmRegisterSmsMutation,
  useConfirmSmsLoginMutation,
  useRegisterSmsStartMutation,
  useStartSmsLoginMutation,
} from '@/api/auth/useAuthMutations';
import { navigateToAppAfterSignIn } from '@/navigation/navigate/navigateToAppAfterSignIn';
import { useAuth } from '@/navigation/auth/AuthContext';
import { uiLogInfo } from '@/core/logger';
import type { AuthStackParamList } from '@/navigation/types';
import { useLingui } from '@lingui/react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { SignInSmsConfirmScreen } from './SignInSmsConfirm.screen';
import { useSignInSmsConfirmFlow } from './useSignInSmsConfirmFlow';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignInSmsConfirm'>;

export function SignInSmsConfirmConnected({ route, navigation }: Props) {
  const { i18n } = useLingui();
  const { signIn } = useAuth();

  const phone = typeof route?.params?.phone === 'string' ? route.params.phone : '';
  const mode = route?.params?.mode === 'register' ? 'register' : 'login';

  const confirmSms = useConfirmSmsLoginMutation();
  const confirmRegisterSms = useConfirmRegisterSmsMutation();
  const startSms = useStartSmsLoginMutation();
  const registerSms = useRegisterSmsStartMutation();

  useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'auth.sms_confirm.open',
      screen: 'SignInSmsConfirm',
      target: 'Screen',
      mode,
    });
  }, [mode]);

  const flow = useSignInSmsConfirmFlow({
    i18n,
    phone,
    mode,
    initialCode: route.params?.initialCode,
    signIn: () => {
      uiLogInfo('ui.action', {
        actionId: 'auth.sms_confirm.sign_in',
        screen: 'SignInSmsConfirm',
        target: 'AuthContext',
        mode,
      });
      signIn();
      navigateToAppAfterSignIn();
    },
    goBack: () => {
      uiLogInfo('ui.action', {
        actionId: 'auth.sms_confirm.back',
        screen: 'SignInSmsConfirm',
        target: 'NavigationBack',
      });
      navigation.goBack();
    },
    confirmLogin: confirmSms,
    confirmRegister: confirmRegisterSms,
    resendLogin: startSms,
    resendRegister: registerSms,
  });

  const isOtpAutofillBridgeEnabled = process.env.EXPO_PUBLIC_ENABLE_OTP_AUTOFILL === '1';
  const OtpAutofillBridge = isOtpAutofillBridgeEnabled
    ? // Lazy require: in production (flag off) module is never evaluated.
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require('./SignInSmsConfirm.otpAutofill').SignInSmsConfirmOtpAutofillBridge
    : null;

  return (
    <>
      <SignInSmsConfirmScreen
        vm={flow.vm}
        codeValue={flow?.codeValue ?? ''}
        handlers={flow?.handlers}
      />
      {OtpAutofillBridge ? <OtpAutofillBridge onOtpCode={flow.handlers.onChangeCode} /> : null}
    </>
  );
}
