import { useRegisterSmsStartMutation, useStartSmsLoginMutation } from '@/api/auth/useAuthMutations';
import {
  AuthFlagSelectModal,
  type AuthCountryOption,
} from '@/components/Molecules/AuthFlagSelectModal';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast';
import { uiLogInfo } from '@/core/logger';
import type { AuthStackParamList } from '@/navigation/types';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect } from 'react';
import { Linking } from 'react-native';
import { SignInSmsStartScreen } from './SignInSmsStart.screen';
import { useSignInSmsStartFlow } from './useSignInSmsStartFlow';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignInSmsStart'>;
const USER_AGREEMENT_URL = 'https://birbir.uz/ru/legal/user-agreement';

export function SignInSmsStartConnected({ navigation }: Props) {
  const { i18n } = useLingui();
  const startSms = useStartSmsLoginMutation();
  const registerSms = useRegisterSmsStartMutation();
  useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'auth.sms_start.open',
      screen: 'SignInSmsStart',
      target: 'Screen',
    });
  }, []);

  const flow = useSignInSmsStartFlow({
    i18n,
    navigateToConfirm: (params) => {
      uiLogInfo('ui.action', {
        actionId: 'auth.sms_start.navigate_confirm',
        screen: 'SignInSmsStart',
        target: 'Navigation',
        mode: params.mode,
      });
      navigation.navigate('SignInSmsConfirm', params);
    },
    startSmsLogin: startSms,
    startSmsRegister: registerSms,
  });
  const onPressUserAgreement = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'auth.sms_start.user_agreement_open_tap',
      screen: 'SignInSmsStart',
      target: 'Linking',
      url: USER_AGREEMENT_URL,
    });
    void Linking.openURL(USER_AGREEMENT_URL)
      .then(() => {
        uiLogInfo('ui.action', {
          actionId: 'auth.sms_start.user_agreement_open_success',
          screen: 'SignInSmsStart',
          target: 'Linking',
          url: USER_AGREEMENT_URL,
        });
      })
      .catch((error: unknown) => {
        uiLogInfo('ui.action', {
          actionId: 'auth.sms_start.user_agreement_open_error',
          screen: 'SignInSmsStart',
          target: 'Linking',
          url: USER_AGREEMENT_URL,
          error: error instanceof Error ? error.message : String(error),
        });
        showBriefHintToast(i18n._(t`Не удалось открыть ссылку`));
      });
  }, [i18n]);

  return (
    <>
      <SignInSmsStartScreen
        vm={flow.vm}
        country={flow.country}
        phoneDigits={flow.phoneDigits}
        handlers={{
          ...flow.handlers,
          onPressUserAgreement,
        }}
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
