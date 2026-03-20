import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useColorScheme } from '@/components/useColorScheme';

import { EditEmailView } from './EditEmail.screen';

export const EditEmailScreen = memo(function EditEmailScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();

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
    // TODO: подключить backend/сохранение email.
  }, []);

  return (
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
  );
});

