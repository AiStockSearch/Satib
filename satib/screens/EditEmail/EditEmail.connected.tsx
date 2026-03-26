import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useUpdateMeMutation, useUserMeQuery } from '@/api/users';
import { useColorScheme } from '@/components/useColorScheme';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { useAuth } from '@/navigation/auth/AuthContext';

import { StatusModal } from '@/components/Modal/StatusModal';

import { EditEmailView } from './EditEmail.screen';

export const EditEmailScreen = memo(function EditEmailScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();
  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const updateMu = useUpdateMeMutation();

  const [email, setEmail] = useState('');
  const hydratedUserId = useRef<string | null>(null);

  useEffect(() => {
    const me = meQuery.data;
    if (!me?.id) return;
    if (hydratedUserId.current === me.id) return;
    hydratedUserId.current = me.id;
    setEmail(me.email ?? '');
  }, [meQuery.data]);

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const title = i18n._(t`Изменить email-адрес`);
  const emailLabel = i18n._(t`Email-адрес`);
  const saveLabel = i18n._(t`Сохранить`);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const onPressSave = useCallback(() => {
    if (updateMu.isPending || !isSignedIn) return;
    const next = email.trim();
    updateMu.mutate(
      { email: next.length > 0 ? next : null },
      {
        onSuccess: () => {
          show();
        },
      }
    );
  }, [email, isSignedIn, show, updateMu]);

  return (
    <>
      <EditEmailView
        screenBg={screenBg}
        title={title}
        onPressBack={onPressBack}
        emailLabel={emailLabel}
        emailValue={email}
        onChangeEmail={setEmail}
        onPressSave={onPressSave}
        saveLabel={saveLabel}
      />
      <StatusModal
        visible={visible}
        iconType='mail'
        title={i18n._(t`Подтвердите свою почту!`)}
        description={`${i18n._(t`На ваш электронный адрес `)}${email.trim()}${i18n._(t` отправлена инструкция для подтверждения почты. Перейдите по указанной ссылке`)}`}
        buttonLabel={i18n._(t`Готово`)}
        onClose={hide}
        accentColor='#6EC684'
        testIDPrefix='confirm-email-modal'
      />
    </>
  );
});
