import type { PhoneCountry } from '@/utils/phone';
import { digitsOnly, getPhoneCountry, isPhoneComplete } from '@/utils/phone';
import { mapAuthErrorToUi } from '@/api/http/httpError';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast';
import { authUiLog } from '@/core/logger';
import { Keyboard } from 'react-native';
import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { MutationOptions } from '@tanstack/react-query';

export type SmsStartMode = 'login' | 'register';

export type SmsStartDeps = {
  i18n: I18n;
  navigateToConfirm: (params: { phone: string; mode: SmsStartMode; initialCode?: string }) => void;
  startSmsLogin: {
    mutate(input: { phone: string }, opts: MutationOptions<unknown, unknown, unknown>): void;
    isPending: boolean;
    error: unknown;
  };
  startSmsRegister: {
    mutate(
      input: { phone: string; lang?: PhoneCountry['lang'] },
      opts: MutationOptions<unknown, unknown, unknown>
    ): void;
    isPending: boolean;
    error: unknown;
  };
};

function extractDevLoginCode(data: unknown): string | undefined {
  // На dev окружении `POST /auth/mobile/login/sms` может возвращать "Код для логина: 5253" (text/html),
  // а в production ожидается JSON.
  if (typeof data === 'string') {
    const m = data.match(/(\d{4})/);
    return m?.[1];
  }
  if (data && typeof data === 'object') {
    const maybeMessage = (data as any).message;
    if (typeof maybeMessage === 'string') {
      const m = maybeMessage.match(/(\d{4})/);
      return m?.[1];
    }
  }
  return undefined;
}

export function useSignInSmsStartFlow(deps: SmsStartDeps) {
  const [mode, setMode] = useState<SmsStartMode>('login');
  const [countryId, setCountryId] = useState<PhoneCountry['id']>('uz');
  const country = useMemo(() => getPhoneCountry(countryId), [countryId]);
  const [nationalDigits, setNationalDigits] = useState('');
  const [flagModalVisible, setFlagModalVisible] = useState(false);
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const lastAutoSwitchRef = useRef<string | null>(null);

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const id = setInterval(() => setCooldownLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [cooldownLeft]);

  const onSubmit = useCallback(() => {
    authUiLog('smsStart.submit.tap', {
      mode,
      dialCode: country.dialCode,
      nationalDigitsLen: nationalDigits.length,
      cooldownLeft,
      isPending: mode === 'login' ? deps.startSmsLogin.isPending : deps.startSmsRegister.isPending,
    });
    if (cooldownLeft > 0) return;
    const phone = `${country.dialCode}${digitsOnly(nationalDigits)}`;
    authUiLog('smsStart.submit.request', { mode, phone });

    const handleResult = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onSuccess: (data: any) => {
        authUiLog('smsStart.submit.success', { mode, phone });
        deps.navigateToConfirm({ phone, mode, initialCode: extractDevLoginCode(data) });
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        const mapped = mapAuthErrorToUi(err, { fallbackMessage: '', presentation: 'field' });
        authUiLog('smsStart.submit.error', {
          mode,
          phone,
          key: mapped.key,
          retryAfterSeconds: mapped.retryAfterSeconds,
        });

        if (mode === 'login' && mapped.key === 'NOT_REGISTERED') {
          const guardKey = `login->register:${phone}`;
          if (lastAutoSwitchRef.current !== guardKey) {
            lastAutoSwitchRef.current = guardKey;
            setMode('register');
            showBriefHintToast(deps.i18n._(t`Номер не найден. Переключили на регистрацию.`));
            authUiLog('smsStart.autoSwitch', {
              from: 'login',
              to: 'register',
              phone,
              reason: mapped.key,
            });
            deps.startSmsRegister.mutate(
              { phone, lang: country.lang },
              {
                onSuccess: (data: any) => {
                  authUiLog('smsStart.autoSwitch.success', { mode: 'register', phone });
                  deps.navigateToConfirm({
                    phone,
                    mode: 'register',
                    initialCode: extractDevLoginCode(data),
                  });
                },
                onError: () => {
                  // Ошибку регистрации покажем как field-error через registerSms.error (react-query state)
                  authUiLog('smsStart.autoSwitch.error', { mode: 'register', phone });
                },
              }
            );
            return;
          }
        }

        if (mode === 'register' && mapped.key === 'ALREADY_REGISTERED') {
          const guardKey = `register->login:${phone}`;
          if (lastAutoSwitchRef.current !== guardKey) {
            lastAutoSwitchRef.current = guardKey;
            setMode('login');
            showBriefHintToast(deps.i18n._(t`Номер уже зарегистрирован. Переключили на вход.`));
            authUiLog('smsStart.autoSwitch', {
              from: 'register',
              to: 'login',
              phone,
              reason: mapped.key,
            });
            deps.startSmsLogin.mutate(
              { phone },
              {
                onSuccess: (data: any) => {
                  authUiLog('smsStart.autoSwitch.success', { mode: 'login', phone });
                  deps.navigateToConfirm({
                    phone,
                    mode: 'login',
                    initialCode: extractDevLoginCode(data),
                  });
                },
                onError: () => {
                  // Ошибку логина покажем как field-error через startSms.error (react-query state)
                  authUiLog('smsStart.autoSwitch.error', { mode: 'login', phone });
                },
              }
            );
            return;
          }
        }

        if (mapped.retryAfterSeconds) setCooldownLeft(mapped.retryAfterSeconds);
      },
    } satisfies MutationOptions<unknown, unknown, unknown>;

    if (mode === 'login') {
      deps.startSmsLogin.mutate({ phone }, handleResult);
    } else {
      deps.startSmsRegister.mutate({ phone, lang: country.lang }, handleResult);
    }
  }, [cooldownLeft, country.dialCode, country.lang, deps, mode, nationalDigits]);

  const canSubmit = isPhoneComplete(nationalDigits, country) && cooldownLeft <= 0;

  const vm = useMemo(
    () => ({
      tabLoginLabel: deps.i18n._(t`Вход`),
      tabRegisterLabel: deps.i18n._(t`Регистрация`),
      mode,
      phoneLabel: deps.i18n._(t`Номер телефона`),
      phonePlaceholder: country.placeholder,
      submitLabel:
        cooldownLeft > 0
          ? `${deps.i18n._(t`Получить смс`)} (${cooldownLeft}s)`
          : deps.i18n._(t`Получить смс`),
      legalPrefixText: deps.i18n._(
        t`Авторизуюсь, вы соглашаетесь с политикой обработки персональных данных и`
      ),
      legalLinkText: deps.i18n._(t`пользовательским соглашением`),
      selectedCountryTitle: country.title,
      selectedCountryFlag: country.flagEmoji,
      selectedDialCode: country.dialCode,
      isSubmitting:
        (mode === 'login' ? deps.startSmsLogin.isPending : deps.startSmsRegister.isPending) ||
        cooldownLeft > 0,
      errorMessage:
        mode === 'login'
          ? deps.startSmsLogin.error
            ? mapAuthErrorToUi(deps.startSmsLogin.error, {
                fallbackMessage: deps.i18n._(t`Ошибка. Попробуйте ещё раз.`),
                presentation: 'field',
              }).message
            : null
          : deps.startSmsRegister.error
            ? mapAuthErrorToUi(deps.startSmsRegister.error, {
                fallbackMessage: deps.i18n._(t`Ошибка. Попробуйте ещё раз.`),
                presentation: 'field',
              }).message
            : null,
    }),
    [cooldownLeft, country, deps, mode]
  );

  return {
    vm,
    country,
    phoneDigits: nationalDigits,
    flagModalVisible,
    countryId,
    handlers: {
      onChangeMode: (next: SmsStartMode) => {
        authUiLog('smsStart.mode.change', { from: mode, to: next });
        setMode(next);
      },
      onPressCountry: () => {
        authUiLog('smsStart.country.open');
        setFlagModalVisible(true);
        Keyboard.dismiss();
      },
      onChangePhone: (v: string) => {
        const next = digitsOnly(v);
        authUiLog('smsStart.phone.change', { len: next.length });
        setNationalDigits(next);
      },
      onSubmit: () => {
        if (!canSubmit) return;
        onSubmit();
      },
      onPressUserAgreement: () => {
        authUiLog('smsStart.userAgreement.press');
      },
      onCloseFlagModal: () => {
        authUiLog('smsStart.country.close');
        setFlagModalVisible(false);
      },
      onSelectCountry: (next: { id: PhoneCountry['id'] }) => {
        authUiLog('smsStart.country.select', { from: countryId, to: next.id });
        setCountryId(next.id);
        setNationalDigits('');
        Keyboard.dismiss();
      },
    },
  };
}
