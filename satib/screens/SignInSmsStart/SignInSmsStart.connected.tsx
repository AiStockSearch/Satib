import { useRegisterSmsStartMutation, useStartSmsLoginMutation } from '@/api/auth/useAuthMutations';
import { AuthFlagSelectModal, type AuthCountryOption } from '@/components/Molecules/AuthFlagSelectModal';
import type { AuthStackParamList } from '@/navigation/types';
import { digitsOnly, getPhoneCountry, isPhoneComplete, type PhoneCountry } from '@/utils/phone';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SignInSmsStartScreen } from './SignInSmsStart.screen';
import { MutationOptions } from '@tanstack/react-query';
import { RegistrationQueuedDto } from '@/api';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignInSmsStart'>;

function toErrorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === 'object') {
    const maybeResponse = (err as { response?: unknown }).response;
    if (maybeResponse && typeof maybeResponse === 'object') {
      const data = (maybeResponse as { data?: unknown }).data;
      if (data && typeof data === 'object') {
        const msg = (data as { message?: unknown }).message;
        if (typeof msg === 'string' && msg.trim()) return msg;
        if (Array.isArray(msg) && msg.every((x) => typeof x === 'string')) return msg.join('\n');
      }
    }
  }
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

function parseRetryAfterSeconds(message: string): number | null {
  const m = message.match(/через\s+(\d+)\s*сек/i) ?? message.match(/(\d+)\s*сек/i);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function SignInSmsStartConnected({ navigation }: Props) {
  const { i18n } = useLingui();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [countryId, setCountryId] = useState<PhoneCountry['id']>('uz');
  const country = useMemo(() => getPhoneCountry(countryId), [countryId]);
  const [nationalDigits, setNationalDigits] = useState('');
  const [flagModalVisible, setFlagModalVisible] = useState(false);
  const [cooldownLeft, setCooldownLeft] = useState(0);

  const startSms = useStartSmsLoginMutation();
  const registerSms = useRegisterSmsStartMutation();

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const id = setInterval(() => setCooldownLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [cooldownLeft]);

  const onSubmit = useCallback(() => {
    if (cooldownLeft > 0) return;
    const phone = `${country.dialCode}${digitsOnly(nationalDigits)}`;

    const handleSuccess:any={
      onSuccess: (data:any) => {
        console.log('data onSuccess', data);
        navigation.navigate('SignInSmsConfirm', { phone, mode });
      },
      onError: (err:any) => {
        const msg = toErrorMessage(err, '');
        const retryAfter = msg ? parseRetryAfterSeconds(msg) : null;
        if (retryAfter) setCooldownLeft(retryAfter);
      },
    }

    switch (mode) {
      case 'register':
        registerSms.mutate(
          { phone, lang:country.lang },
          handleSuccess
        );
        break;
      case 'login':
        startSms.mutate(
          { phone},
          handleSuccess
        );
        break;
  }}, [mode,cooldownLeft, country.dialCode, mode, nationalDigits, navigation, startSms]);

  const onPressCountry = useCallback(() => {
    setFlagModalVisible(true);
  }, []);


  const vm = useMemo(
    () => ({
      tabLoginLabel: i18n._(t`Вход`),
      tabRegisterLabel: i18n._(t`Регистрация`),
      mode,
      phoneLabel: i18n._(t`Номер телефона`),
      phonePlaceholder: country.placeholder,
      submitLabel: cooldownLeft > 0 ? `${i18n._(t`Получить смс`)} (${cooldownLeft}s)` : i18n._(t`Получить смс`),
      selectedCountryTitle: country.title,
      selectedCountryFlag: country.flagEmoji,
      selectedDialCode: country.dialCode,
      isSubmitting: startSms.isPending || cooldownLeft > 0,
      errorMessage: startSms.error ? toErrorMessage(startSms.error, i18n._(t`Ошибка. Попробуйте ещё раз.`)) : null,
    }),
    [
      cooldownLeft,
      country.dialCode,
      country.flagEmoji,
      country.placeholder,
      country.title,
      i18n,
      mode,
      startSms.error,
      startSms.isPending,
    ]
  );

  const canSubmit = isPhoneComplete(nationalDigits, country) && cooldownLeft <= 0;

  return (
    <>
      <SignInSmsStartScreen
        vm={vm}
        country={country}
        phoneDigits={nationalDigits}
        handlers={{
          onChangeMode: (v) => setMode(v),
          onPressCountry,
          onChangePhone: (v) => setNationalDigits(digitsOnly(v)),
          onSubmit: () => {
            if (!canSubmit) return;
            onSubmit();
          },
        }}
      />

      <AuthFlagSelectModal
        visible={flagModalVisible}
        selectedId={countryId}
        onClose={() => setFlagModalVisible(false)}
        onSelect={(next: AuthCountryOption) => {
          setCountryId(next.id);
          setNationalDigits('');
        }}
      />
    </>
  );
}
