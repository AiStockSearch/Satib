import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { useCallback, useMemo, useState } from 'react';
import { useLoginByPasswordMutation } from '@/api/auth/useAuthMutations';
import { navigateToAppAfterSignIn } from '@/navigation/navigate/navigateToAppAfterSignIn';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AuthStackParamList } from '@/navigation/types';
import { SignInPasswordScreen } from './SignInPassword.screen';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignInPassword'>;

function toErrorMessage(err: unknown, fallback: string): string {
  if (
    err &&
    typeof err === 'object' &&
    'message' in err &&
    typeof (err as { message: unknown }).message === 'string'
  ) {
    return (err as { message: string }).message;
  }
  return fallback;
}

export function SignInPasswordConnected({ navigation }: Props) {
  const { i18n } = useLingui();
  const { signIn } = useAuth();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const login = useLoginByPasswordMutation();

  const onSubmit = useCallback(() => {
    login.mutate(
      { phone, password },
      {
        onSuccess: () => {
          signIn();
          navigateToAppAfterSignIn();
        },
      }
    );
  }, [login, password, phone, signIn]);

  const onPressSms = useCallback(() => {
    navigation.replace('SignInSmsStart');
  }, [navigation]);

  const vm = useMemo(
    () => ({
      title: i18n._(t`Войти по паролю`),
      subtitle: i18n._(t`Введите телефон и пароль.`),
      phoneLabel: i18n._(t`Телефон`),
      phonePlaceholder: i18n._(t`Например, +998901234567`),
      passwordLabel: i18n._(t`Пароль`),
      passwordPlaceholder: i18n._(t`Введите пароль`),
      submitLabel: i18n._(t`Войти`),
      switchToSmsLabel: i18n._(t`Войти по СМС`),
      isSubmitting: login.isPending,
      errorMessage: login.error ? toErrorMessage(login.error, i18n._(t`Ошибка. Попробуйте ещё раз.`)) : null,
    }),
    [i18n, login.error, login.isPending]
  );

  return (
    <SignInPasswordScreen
      vm={vm}
      phoneValue={phone}
      passwordValue={password}
      handlers={{
        onChangePhone: setPhone,
        onChangePassword: setPassword,
        onSubmit,
        onPressSms,
      }}
    />
  );
}
