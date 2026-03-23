import React, { memo, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ActionModal } from '@/components/Modal/ActionModal';
import { useColorScheme } from '@/components/useColorScheme';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { DeleteAccountView } from './DeleteAccount.screen';

export const DeleteAccountScreen = memo(function DeleteAccountScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const title = i18n._(t`Удалить учётную запись`);
  const description = i18n._(t`Вы можете удалить аккаунт безвозвратно`);
  const deleteButtonLabel = i18n._(t`Удалить аккаунт`);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  return (
    <>
      <DeleteAccountView
        screenBg={screenBg}
        title={title}
        description={description}
        deleteButtonLabel={deleteButtonLabel}
        onPressDeleteAccount={show}
        onPressBack={onPressBack}
      />
      <ActionModal
        visible={visible}
        title={i18n._(t`Удалить аккаунт?`)}
        description={i18n._(t`После удаления все ваши данные, объявления и сообщения будут безвозвратно удалены`)}
        primaryLabel={i18n._(t`Удалить навсегда`)}
        secondaryLabel={i18n._(t`Отмена`)}
        onPrimaryPress={hide}
        onSecondaryPress={hide}
        testIDPrefix='delete-account-modal'
      />
    </>
  );
});

