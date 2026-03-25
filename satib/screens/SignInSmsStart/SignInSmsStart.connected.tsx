import { useRegisterSmsStartMutation, useStartSmsLoginMutation } from '@/api/auth/useAuthMutations';
import { AuthFlagSelectModal, type AuthCountryOption } from '@/components/Molecules/AuthFlagSelectModal';
import type { AuthStackParamList } from '@/navigation/types';
import { useLingui } from '@lingui/react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { SignInSmsStartScreen } from './SignInSmsStart.screen';
import { useSignInSmsStartFlow } from './useSignInSmsStartFlow';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignInSmsStart'>;

export function SignInSmsStartConnected({ navigation }: Props) {
  const { i18n } = useLingui();
  const startSms = useStartSmsLoginMutation();
  const registerSms = useRegisterSmsStartMutation();
  const flow = useSignInSmsStartFlow({
    i18n,
    navigateToConfirm: (params) => navigation.navigate('SignInSmsConfirm', params),
    startSmsLogin: startSms,
    startSmsRegister: registerSms,
  });

  return (
    <>
      <SignInSmsStartScreen
        vm={flow.vm}
        country={flow.country}
        phoneDigits={flow.phoneDigits}
        handlers={flow.handlers}
      />

      <AuthFlagSelectModal
        visible={flow.flagModalVisible}
        selectedId={flow.countryId}
        onClose={flow.handlers.onCloseFlagModal}
        onSelect={(next: AuthCountryOption) => {
          flow.handlers.onSelectCountry(next);
        }}
      />
    </>
  );
}
