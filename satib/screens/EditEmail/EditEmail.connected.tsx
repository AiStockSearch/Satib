import React, { memo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useLingui } from '@lingui/react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { CenteredErrorModal, CenteredLoadingModal } from '@/components/Modal';
import { StatusModal } from '@/components/Modal/StatusModal';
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
      <CenteredLoadingModal
        visible={flow.savingVisible}
        title={flow.texts.savingTitle}
        testIDPrefix="edit-email-saving"
      />
      <CenteredErrorModal
        visible={flow.saveErrorVisible}
        onClose={() => flow.setSaveErrorVisible(false)}
        title={flow.texts.saveErrorTitle}
        description={flow.texts.saveErrorDescription}
        retryLabel={flow.texts.retryLabel}
        onRetry={flow.onRetrySave}
        testIDPrefix="edit-email-save-error"
      />
    </>
  );
});
