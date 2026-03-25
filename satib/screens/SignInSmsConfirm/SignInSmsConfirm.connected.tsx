import {
  useConfirmRegisterSmsMutation,
  useConfirmSmsLoginMutation,
  useRegisterSmsStartMutation,
  useStartSmsLoginMutation,
} from '@/api/auth/useAuthMutations';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AuthStackParamList } from '@/navigation/types';
import { useOtpListener } from '@avasapp/react-native-otp-autofill';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useState } from 'react';
import { Keyboard, Platform } from 'react-native';
import { SignInSmsConfirmScreen } from './SignInSmsConfirm.screen';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignInSmsConfirm'>;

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


export function SignInSmsConfirmConnected({ route, navigation }: Props) {
  const { i18n } = useLingui();
  const { signIn } = useAuth();

  const phone = route?.params?.phone ?? '';
  const [code, setCode] = useState('');

  const confirmSms = useConfirmSmsLoginMutation();
  const confirmRegisterSms = useConfirmRegisterSmsMutation();
  const startSms = useStartSmsLoginMutation();
  const registerSms = useRegisterSmsStartMutation();

  const [resendLeft, setResendLeft] = useState(59);

  const otpListener = useOtpListener({
    onOtpReceived: (otp) => {
      if (typeof otp !== 'string') return;
      const normalized = otp.replace(/\D/g, '').slice(0, 6);
      if (normalized.length === 0) return;
      setCode(normalized);
    },
  });

  const onSubmit = React.useCallback(() => {
    console.log('onSubmit');
    const handleSuccess= {
      onSuccess: (data:any) => {
        console.log('data onSuccess', data);
        signIn();
        Keyboard.dismiss();
      },
      onError: (err:any) => {
        console.log('err onError', err);
        setCode('');
        const msg = toErrorMessage(err, i18n._(t`Ошибка. Попробуйте ещё раз.`));
        showBriefHintToast(msg);
        Keyboard.dismiss();
      },
    }
    switch (route.params.mode) {
      case 'login':
        confirmSms.mutate(
          { phone, code },
          handleSuccess
        );
        break;
      case 'register':
        confirmRegisterSms.mutate(
          { phone, code },
          handleSuccess
        );
    }
  }, [code, confirmSms, confirmRegisterSms, phone, route.params.mode, signIn]);

  React.useEffect(() => {
    if (Platform.OS !== 'android') return;
    void otpListener.startListener();
    return () => {
      otpListener.stopListener();
    };
  }, [otpListener]);

  useEffect(() => {
    if (resendLeft <= 0) return;
    const id = setInterval(() => setResendLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [resendLeft]);

  const resendTimerLabel = useMemo(() => {
    const mm = '00';
    const ss = String(resendLeft).padStart(2, '0');
    return `${mm}:${ss}`;
  }, [resendLeft]);

  const onResend = React.useCallback(() => {
    console.log('onResend');
    const handleSuccess:any={
      onSuccess: (data:any) => {
        showBriefHintToast(data.message);
        setCode('');
        setResendLeft(59);
        Keyboard.dismiss();
      },
      onError: (err:any) => {
        console.log('err onError', err);
        setCode('');
        const msg = toErrorMessage(err, i18n._(t`Ошибка. Попробуйте ещё раз.`));
        showBriefHintToast(msg);
      },
    }
    switch (route.params.mode) {
      case 'login':
        startSms.mutate(
          { phone },
          handleSuccess
        );
        break;
      case 'register':
        registerSms.mutate(
          { phone },
          handleSuccess
        );
    }
  }, [phone, registerSms, route.params.mode, startSms]);

  const isSubmitting = confirmSms.isPending;
  const isResending = startSms.isPending;
  const resendDisabled = resendLeft > 0 || isResending;

  const vm = useMemo(
    () => ({
      title: i18n._(t`Подтверждение`),
      subtitle: i18n._(t`Введите 4‑значный код, отправленный на ${phone}`),
      submitLabel: i18n._(t`Войти`),
      resendLabel: i18n._(t`Отправить код ещё раз`),
      resendTimerLabel,
      resendDisabled,
      isResending,
      isSubmitting,
      errorMessage: confirmSms.error ? toErrorMessage(confirmSms.error, i18n._(t`Ошибка. Попробуйте ещё раз.`)) : null,
    }),
    [confirmSms.error, i18n, isResending, isSubmitting, phone, resendDisabled, resendTimerLabel]
  );

  return (
    <SignInSmsConfirmScreen
      vm={vm}
      codeValue={code}
      handlers={{
        onChangeCode: (value) => setCode(value.replace(/\D/g, '').slice(0, 6)),
        onSubmit,
        onResend,
        onPressBack: () => navigation.goBack(),
      }}
    />
  );
}
