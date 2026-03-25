import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { AuthStackParamList } from '@/navigation/types';
import {
  useConfirmSmsLoginMutation,
  useStartSmsLoginMutation,
} from '@/api/auth/useAuthMutations';
import { useAuth } from '@/navigation/auth/AuthContext';
import { SignInSmsConfirmScreen } from './SignInSmsConfirm.screen';
import { Platform } from 'react-native';
import { useOtpListener } from '@avasapp/react-native-otp-autofill';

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

function parseRetryAfterSeconds(message: string): number | null {
  const m = message.match(/через\s+(\d+)\s*сек/i) ?? message.match(/(\d+)\s*сек/i);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function SignInSmsConfirmConnected({ route, navigation }: Props) {
  const { i18n } = useLingui();
  const { signIn } = useAuth();

  const phone = route?.params?.phone ?? '';
  const [code, setCode] = useState('');

  const confirmSms = useConfirmSmsLoginMutation();
  const startSms = useStartSmsLoginMutation();

  const [resendLeft, setResendLeft] = useState(59);

  const otpListener = useOtpListener({
    onOtpReceived: (otp) => {
      if (typeof otp !== 'string') return;
      const normalized = otp.replace(/\D/g, '').slice(0, 6);
      if (normalized.length === 0) return;
      setCode(normalized);
    },
  });

  const onSubmit = useCallback(() => {
    confirmSms.mutate(
      { phone, code },
      {
        onSuccess: () => {
          signIn();
        },
      }
    );
  }, [code, confirmSms, phone, signIn]);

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

  const onResend = useCallback(() => {
    if (resendLeft > 0) return;
    startSms.mutate(
      { phone },
      {
        onSuccess: () => {
          setCode('');
          setResendLeft(59);
        },
        onError: (err) => {
          const msg = toErrorMessage(err, '');
          const retryAfter = msg ? parseRetryAfterSeconds(msg) : null;
          if (retryAfter) setResendLeft(retryAfter);
        },
      }
    );
  }, [phone, resendLeft, startSms]);

  const isSubmitting = confirmSms.isPending;
  const isResending = startSms.isPending;
  const resendDisabled = resendLeft > 0 || isResending;

  const vm = useMemo(
    () => ({
      title: i18n._(t`Подтверждение`),
      subtitle: i18n._(t`Введите 6‑значный код, отправленный на ${phone}`),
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
