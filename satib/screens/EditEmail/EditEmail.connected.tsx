import React, { memo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useLingui } from '@lingui/react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { StatusModal } from '@/components/Modal/StatusModal';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { ModalState } from '@/components/Molecules/Modal/ModalState';
import type { AppStackParamList } from '@/navigation/types';

import { EditEmailView } from './EditEmail.screen';
import { useEditEmailFlow } from './useEditEmailFlow';
import { useEditEmailCustomText } from './useEditEmailCustomText';

export const EditEmailScreen = memo(function EditEmailScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { copy } = useEditEmailCustomText({ i18n });
  const flow = useEditEmailFlow({ navigation, copy });

  return (
    <>
      <EditEmailView {...flow.viewProps} />
      <StatusModal
        visible={flow.savedModal.visible}
        iconType='mail'
        title={flow.texts.confirmTitle}
        description={`${flow.texts.confirmPrefix}${flow.email.trim()}${flow.texts.confirmSuffix}`}
        buttonLabel={flow.texts.doneLabel}
        onClose={flow.savedModal.hide}
        testIDPrefix='confirm-email-modal'
      />
      <ModalWrapper
        visible={flow.savingVisible}
        onClose={() => {}}
        withCenter
        backgroundColor="transparent"
      >
        <ModalState kind="loading" title={flow.texts.savingTitle} testIDPrefix="edit-email-saving" />
      </ModalWrapper>
      <ModalWrapper
        visible={flow.saveErrorVisible}
        onClose={() => flow.setSaveErrorVisible(false)}
        withCenter
        backgroundColor="transparent"
      >
        <ModalState
          kind="error"
          title={flow.texts.saveErrorTitle}
          description={flow.texts.saveErrorDescription}
          retryLabel={flow.texts.retryLabel}
          onRetry={flow.onRetrySave}
          testIDPrefix="edit-email-save-error"
        />
      </ModalWrapper>
    </>
  );
});
