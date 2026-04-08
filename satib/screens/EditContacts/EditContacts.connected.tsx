import React, { memo } from 'react';
import { useTheme } from '@shopify/restyle';
import { useNavigation } from '@react-navigation/native';
import { useLingui } from '@lingui/react';

import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { StatusModal } from '@/components/Modal/StatusModal';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { ModalState } from '@/components/Molecules/Modal/ModalState';
import { AuthFlagSelectModal } from '@/components/Molecules/AuthFlagSelectModal';

import { EditContactsView } from './EditContacts.screen';
import { useEditContactsFlow } from './useEditContactsFlow';
import { RequisitesLocationModal } from '../RequisitesSettings/RequisitesLocationModal';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AppStackParamList } from '@/navigation/types';
import { useEditContactsCustomText } from './hooks/useEditContactsCustomText';

export const EditContactsScreen = memo(function EditContactsScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const screenBg = colors.settingsScreenCanvas;
  const copy = useEditContactsCustomText(i18n);
  const flow = useEditContactsFlow({ copy, navigation, screenBg });

  return (
    <>
      <EditContactsView {...flow.viewProps} />
      <RequisitesLocationModal
        visible={flow.locationModal.visible}
        onClose={flow.locationModal.hide}
        title={flow.texts.locationTitle}
        searchPlaceholder={flow.texts.locationSearchPlaceholder}
        currentValue={flow.currentLocation}
        onSelectValue={flow.onSelectLocation}
        testIDPrefix="edit-contacts-location-modal"
      />
      <AuthFlagSelectModal
        visible={flow.phoneFlagVisible}
        selectedId={flow.viewProps.phoneCountryId}
        onClose={() => flow.setPhoneFlagVisible(false)}
        onSelect={flow.onSelectPhoneCountry}
        testIDPrefix="edit-contacts-phone-country"
      />
      <StatusModal
        visible={flow.savedVisible}
        title={flow.texts.savedTitle}
        description={flow.texts.savedDescription}
        buttonLabel={flow.texts.doneLabel}
        onClose={() => flow.setSavedVisible(false)}
        testIDPrefix="edit-contacts-saved-modal"
      />
      <ModalWrapper
        visible={flow.savingVisible}
        onClose={() => {}}
        withCenter
        backgroundColor="transparent"
      >
        <ModalState kind="loading" title={flow.texts.savingTitle} testIDPrefix="edit-contacts-saving" />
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
          testIDPrefix="edit-contacts-save-error"
        />
      </ModalWrapper>
    </>
  );
});
