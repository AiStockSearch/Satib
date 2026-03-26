import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useUpdateMeMutation, useUserMeQuery } from '@/api/users';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { useAuth } from '@/navigation/auth/AuthContext';

import type { EditEmailViewProps } from './EditEmail.types';
import { validateEditEmail } from './EditEmail.validation';

export function useEditEmailFlow(args: { i18n: I18n; navigation: any }) {
  const { i18n, navigation } = args;
  const savedModal = useModalVisible();
  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const updateMu = useUpdateMeMutation();

  const [email, setEmail] = useState('');
  const [lastSavedEmail, setLastSavedEmail] = useState<string>('');
  const [saveErrorVisible, setSaveErrorVisible] = useState(false);
  const hydratedUserId = useRef<string | null>(null);

  useEffect(() => {
    const me = meQuery.data;
    if (!me?.id) return;
    if (hydratedUserId.current === me.id) return;
    hydratedUserId.current = me.id;
    const e = me.email ?? '';
    setLastSavedEmail(e);
    setEmail(e);
  }, [meQuery.data]);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Home' as never);
  }, [navigation]);

  const trimmedEmail = email.trim();
  const v = useMemo(() => validateEditEmail({ email }), [email]);
  const isValid = v.ok;
  const saveDisabled = updateMu.isPending || !isSignedIn || !isValid;
  const emailEditable = !updateMu.isPending;

  const emailPlaceholder = useMemo(() => {
    const saved = (lastSavedEmail ?? '').trim();
    if (trimmedEmail.length > 0) return '';
    return saved.length > 0 ? saved : i18n._(t`Введите email`);
  }, [i18n, lastSavedEmail, trimmedEmail.length]);

  const emailStatus = useMemo(() => {
    if (trimmedEmail.length === 0) return 'default' as const;
    return isValid ? ('success' as const) : ('error' as const);
  }, [isValid, trimmedEmail.length]);

  const emailErrorText = useMemo(
    () => (emailStatus === 'error' ? i18n._(t`Введите корректный email`) : undefined),
    [emailStatus, i18n],
  );

  const onPressSave = useCallback(() => {
    if (updateMu.isPending || !isSignedIn || !isValid) return;
    const next = trimmedEmail;
    setSaveErrorVisible(false);
    updateMu.mutate(
      { email: next.length > 0 ? next : null },
      {
        onSuccess: () => {
          setLastSavedEmail(next);
          savedModal.show();
        },
        onError: () => {
          setSaveErrorVisible(true);
        },
      },
    );
  }, [isSignedIn, isValid, savedModal, trimmedEmail, updateMu]);

  const viewProps: EditEmailViewProps = {
    title: i18n._(t`Изменить email-адрес`),
    onPressBack,
    emailLabel: i18n._(t`Email-адрес`),
    emailValue: email,
    emailPlaceholder,
    onChangeEmail: setEmail,
    emailEditable,
    emailStatus,
    emailErrorText,
    onPressSave,
    saveLabel: i18n._(t`Сохранить`),
    saveDisabled,
    saveLoading: updateMu.isPending,
  };

  return {
    viewProps,
    email,
    savedModal,
    savingVisible: updateMu.isPending,
    saveErrorVisible,
    setSaveErrorVisible,
    onRetrySave: onPressSave,
    texts: {
      savingTitle: i18n._(t`Сохранение...`),
      saveErrorTitle: i18n._(t`Не удалось сохранить`),
      saveErrorDescription: i18n._(t`Проверьте интернет-соединение и попробуйте ещё раз`),
      retryLabel: i18n._(t`Повторить`),
      confirmTitle: i18n._(t`Подтвердите свою почту!`),
      confirmPrefix: i18n._(t`На ваш электронный адрес `),
      confirmSuffix: i18n._(t` отправлена инструкция для подтверждения почты. Перейдите по указанной ссылке`),
      doneLabel: i18n._(t`Готово`),
    },
  };
}

