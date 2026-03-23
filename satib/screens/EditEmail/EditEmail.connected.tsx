import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { StatusModal } from '@/components/Modal/StatusModal';
import { useColorScheme } from '@/components/useColorScheme';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { EditEmailView } from './EditEmail.screen';

export const EditEmailScreen = memo(function EditEmailScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const title = i18n._(t`Изменить email-адрес`);
  const emailLabel = i18n._(t`Email-адрес`);
  const saveLabel = i18n._(t`Сохранить`);

  const [email, setEmail] = useState<string>('viktoriia.kravchenko@gmail.com');
  const normalizedEmailValue = useMemo(() => email, [email]);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const onPressSave = useCallback(() => {
    show();
  }, [show]);

  return (
    <>
      <EditEmailView
        screenBg={screenBg}
        title={title}
        onPressBack={onPressBack}
        emailLabel={emailLabel}
        emailValue={normalizedEmailValue}
        onChangeEmail={setEmail}
        onPressSave={onPressSave}
        saveLabel={saveLabel}
      />
      <StatusModal
        visible={visible}
        iconType='mail'
        title={i18n._(t`Подтвердите свою почту!`)}
        description={`${i18n._(t`На ваш электронный адрес `)}${normalizedEmailValue}${i18n._(t` отправлена инструкция для подтверждения почты. Перейдите по указанной ссылке`)}`}
        buttonLabel={i18n._(t`Готово`)}
        onClose={hide}
        accentColor='#6EC684'
        testIDPrefix='confirm-email-modal'
      />
    </>
  );
});

