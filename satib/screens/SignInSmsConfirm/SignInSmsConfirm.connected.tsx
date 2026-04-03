import {
  useConfirmRegisterSmsMutation,
  useConfirmSmsLoginMutation,
  useRegisterSmsStartMutation,
  useStartSmsLoginMutation,
} from '@/api/auth/useAuthMutations';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AuthStackParamList } from '@/navigation/types';
import { useLingui } from '@lingui/react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { SignInSmsConfirmScreen } from './SignInSmsConfirm.screen';
import { useSignInSmsConfirmFlow } from './useSignInSmsConfirmFlow';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignInSmsConfirm'>;

export function SignInSmsConfirmConnected({ route, navigation }: Props) {
  const { i18n } = useLingui();
  const { signIn } = useAuth();

  const phone = route?.params?.phone ?? '';

  const confirmSms = useConfirmSmsLoginMutation();
  const confirmRegisterSms = useConfirmRegisterSmsMutation();
  const startSms = useStartSmsLoginMutation();
  const registerSms = useRegisterSmsStartMutation();

  const flow = useSignInSmsConfirmFlow({
    i18n,
    phone,
    mode: route.params?.mode,
    initialCode: route.params?.initialCode,
    signIn,
    goBack: () => navigation.goBack(),
    confirmLogin: confirmSms,
    confirmRegister: confirmRegisterSms,
    resendLogin: startSms,
    resendRegister: registerSms,
  });

  return (
    <SignInSmsConfirmScreen
      vm={flow.vm}
      codeValue={flow?.codeValue ?? ''}
      handlers={flow?.handlers}
    />
  );
}
