import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import { memo } from 'react';

import { CenteredErrorModal, CenteredLoadingModal } from '@/components/Modal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { AuthFlagSelectModal } from '@/components/Molecules/AuthFlagSelectModal';

import { RequisitesLocationModal } from '@/components/Modal';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppStackParamList } from '@/navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { EditContactsView } from './EditContacts.screen';
import { useEditContactsCustomText } from './hooks/useEditContactsCustomText';
import { useEditContactsFlow } from './useEditContactsFlow';

export const EditContactsScreen = memo(function EditContactsScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const screenBg = colorsConstants.mainColor.background;
  const copy = useEditContactsCustomText(i18n);
  const flow = useEditContactsFlow({ copy, navigation, screenBg });

  return (
    <>
      <EditContactsView {...flow.viewProps} />
      {/* <RequisitesLocationModal
        visible={flow.locationModal.visible}
        onClose={flow.locationModal.hide}
        title={flow.texts.locationTitle}
        searchPlaceholder={flow.texts.locationSearchPlaceholder}
        currentValue={flow.currentLocation}
        onSelectValue={flow.onSelectLocation}
        testIDPrefix="edit-contacts-location-modal"
      /> */}
      <AuthFlagSelectModal
        visible={flow.phoneFlagVisible}
        selectedId={flow.viewProps.phoneCountry.id}
        onClose={() => flow.setPhoneFlagVisible(false)}
        onSelect={flow.onSelectPhoneCountry}
        testIDPrefix="edit-contacts-phone-country"
      />
      <StatusModal
        visible={flow.savedVisible}
        title={flow.texts.savedTitle}
        description={flow.texts.savedDescription}
        buttonLabel={flow.texts.doneLabel}
        onClose={flow.onCloseSaved}
        testIDPrefix="edit-contacts-saved-modal"
      />
      <CenteredLoadingModal
        visible={flow.savingVisible}
        title={flow.texts.savingTitle}
        testIDPrefix="edit-contacts-saving"
      />
      <CenteredErrorModal
        visible={flow.saveErrorVisible}
        onClose={() => flow.setSaveErrorVisible(false)}
        title={flow.texts.saveErrorTitle}
        description={flow.texts.saveErrorDescription}
        retryLabel={flow.texts.retryLabel}
        onRetry={flow.onRetrySave}
        testIDPrefix="edit-contacts-save-error"
      />
    </>
  );
});
