import React, { memo, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useColorScheme } from '@/components/useColorScheme';

import { DeleteAccountView } from './DeleteAccount.screen';

export const DeleteAccountScreen = memo(function DeleteAccountScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const title = i18n._(t`Удалить учётную запись`);
  const description = i18n._(t`Скоро будет форма`);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  return <DeleteAccountView screenBg={screenBg} title={title} description={description} onPressBack={onPressBack} />;
});

