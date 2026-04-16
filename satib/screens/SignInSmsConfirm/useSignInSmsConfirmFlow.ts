import { mapAuthErrorToUi } from '@/api/http/httpError';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast';
import { authUiLog } from '@/core/logger';
import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard } from 'react-native';

export type SmsConfirmMode = 'login' | 'register';
export type RequestSessionVerificationPayload = {
  source: 'auth_flow';
  reason: 'auth_error_ambiguous';
  status: number | null;
};

export type SmsConfirmDeps = {
  i18n: I18n;
  phone: string;
  mode: SmsConfirmMode;
  initialCode?: string;
  signIn: () => void;
  goBack: () => void;
  confirmLogin: { mutate(input: { phone: string; code: string }, opts: { onSuccess?: () => void; onError?: (e: unknown) => void }): void; isPending: boolean };
  confirmRegister: { mutate(input: { phone: string; code: string }, opts: { onSuccess?: () => void; onError?: (e: unknown) => void }): void; isPending: boolean };
  resendLogin: { mutate(input: { phone: string }, opts: { onSuccess?: (data: unknown) => void; onError?: (e: unknown) => void }): void; isPending: boolean };
  resendRegister: { mutate(input: { phone: string }, opts: { onSuccess?: (data: unknown) => void; onError?: (e: unknown) => void }): void; isPending: boolean };
  requestSessionVerification?: (payload: RequestSessionVerificationPayload) => void;
};

const FIELD_VALIDATION_KEYS = new Set(['PHONE_REQUIRED', 'PHONE_AND_CODE_REQUIRED', 'INVALID_CODE']);
const AUTH_FLOW_KNOWN_KEYS = new Set(['NOT_REGISTERED', 'ALREADY_REGISTERED']);

export function useSignInSmsConfirmFlow(deps: SmsConfirmDeps) {
  const [code, setCode] = useState('');
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [resendLeft, setResendLeft] = useState(59);

  // Dev-хелпер: если backend вернул код в ответе на startSmsLogin,
  // можно сразу подставить его в OTP-инпут.
  useEffect(() => {
    if (!deps.initialCode) return;
    const normalized = String(deps.initialCode).replace(/\D/g, '').slice(0, 4);
    if (normalized.length === 4) setCode(normalized);
  }, [deps.initialCode]);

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

  const isSubmitting = deps.mode === 'login' ? deps.confirmLogin.isPending : deps.confirmRegister.isPending;
  const isResending = deps.mode === 'login' ? deps.resendLogin.isPending : deps.resendRegister.isPending;
  const resendDisabled = resendLeft > 0 || isResending;
  const submitDisabled = isSubmitting || code.length !== 4;

  const onSubmit = useCallback(() => {
    authUiLog('smsConfirm.submit.tap', { mode: deps.mode, phone: deps.phone, codeLen: code.length, submitDisabled });
    if (submitDisabled) return;
    authUiLog('smsConfirm.submit.request', { mode: deps.mode, phone: deps.phone, codeLen: code.length });
    const onSuccess = () => {
      setInlineError(null);
      authUiLog('smsConfirm.submit.success', { mode: deps.mode, phone: deps.phone });
      deps.signIn();
      Keyboard.dismiss();
    };

    const onError = (err: unknown) => {
      setCode('');
      const mapped = mapAuthErrorToUi(err, {
        fallbackMessage: deps.i18n._(t`Ошибка. Попробуйте ещё раз.`),
        presentation: 'field',
      });
      const status =
        typeof (err as { response?: { status?: unknown } })?.response?.status === 'number'
          ? ((err as { response?: { status?: number } }).response?.status ?? null)
          : null;
      authUiLog('smsConfirm.submit.error', { mode: deps.mode, phone: deps.phone, key: mapped.key });
      if (mapped.key === 'INVALID_CODE' || mapped.key === 'PHONE_AND_CODE_REQUIRED') {
        setInlineError(mapped.message);
      } else {
        setInlineError(null);
        showBriefHintToast(mapped.message);
      }
      if (!FIELD_VALIDATION_KEYS.has(mapped.key) && !AUTH_FLOW_KNOWN_KEYS.has(mapped.key)) {
        deps.requestSessionVerification?.({
          source: 'auth_flow',
          reason: 'auth_error_ambiguous',
          status,
        });
      }
      Keyboard.dismiss();
    };

    if (deps.mode === 'login') {
      deps.confirmLogin.mutate({ phone: deps.phone, code }, { onSuccess, onError });
    } else {
      deps.confirmRegister.mutate({ phone: deps.phone, code }, { onSuccess, onError });
    }
  }, [code, deps, submitDisabled]);

  const onResend = useCallback(() => {
    authUiLog('smsConfirm.resend.tap', { mode: deps.mode, phone: deps.phone, resendLeft, isResending });
    const onSuccess = (data: unknown) => {
      setInlineError(null);
      authUiLog('smsConfirm.resend.success', { mode: deps.mode, phone: deps.phone });
      const msg = data && typeof data === 'object' && 'message' in (data as any) ? (data as any).message : null;
      if (typeof msg === 'string' && msg.trim()) {
        showBriefHintToast(msg);
      } else {
        showBriefHintToast(deps.i18n._(t`Код отправлен`));
      }
      setCode('');
      setResendLeft(59);
      Keyboard.dismiss();
    };

    const onError = (err: unknown) => {
      setCode('');
      const mapped = mapAuthErrorToUi(err, {
        fallbackMessage: deps.i18n._(t`Ошибка. Попробуйте ещё раз.`),
        presentation: 'toast',
      });
      authUiLog('smsConfirm.resend.error', { mode: deps.mode, phone: deps.phone, key: mapped.key, retryAfterSeconds: mapped.retryAfterSeconds });
      if (mapped.retryAfterSeconds) setResendLeft(mapped.retryAfterSeconds);
      showBriefHintToast(mapped.message);
    };

    if (deps.mode === 'login') {
      deps.resendLogin.mutate({ phone: deps.phone }, { onSuccess, onError });
    } else {
      deps.resendRegister.mutate({ phone: deps.phone }, { onSuccess, onError });
    }
  }, [deps]);

  const vm = useMemo(
    () => ({
      title: deps.i18n._(t`Подтверждение`),
      subtitle: deps.i18n._(t`Введите 4‑значный код, отправленный на ${deps.phone}`),
      hintMessage: code.length > 0 && code.length < 4 && !inlineError ? deps.i18n._(t`Введите 4 цифры`) : null,
      submitLabel: deps.i18n._(t`Войти`),
      submitDisabled,
      resendLabel: deps.i18n._(t`Отправить код ещё раз`),
      resendTimerLabel,
      resendDisabled,
      isResending,
      isSubmitting,
      errorMessage: inlineError,
    }),
    [
      code.length,
      deps.i18n,
      deps.phone,
      inlineError,
      isResending,
      isSubmitting,
      resendDisabled,
      resendTimerLabel,
      submitDisabled,
    ]
  );

  return {
    vm,
    codeValue: code,
    handlers: {
      onChangeCode: (value: string) => {
        setInlineError(null);
        const next = value.replace(/\D/g, '').slice(0, 4);
        authUiLog('smsConfirm.code.change', { len: next.length });
        setCode(next);
      },
      onSubmit,
      onResend,
      onPressBack: deps.goBack,
    },
  };
}

