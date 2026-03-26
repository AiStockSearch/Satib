import React, { memo } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useLingui } from '@lingui/react';

import { StatusModal } from '@/components/Modal/StatusModal';

import { t } from '@lingui/macro';

import { RequisitesSettingsView } from './RequisitesSettings.screen';
import { RequisitesLocationModal } from './RequisitesLocationModal';
import { AuthFlagSelectModal, type AuthCountryOption } from '@/components/Molecules/AuthFlagSelectModal';
import { useRequisitesSettingsFlow } from './useRequisitesSettingsFlow';
import type { AppStackParamList } from '@/navigation/types';

export const RequisitesSettingsScreen = memo(function RequisitesSettingsScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const flow = useRequisitesSettingsFlow({ i18n, navigation });

  return (
    <>
      <RequisitesSettingsView {...flow.viewProps} />
      <RequisitesLocationModal
        visible={flow.modals.location.visible}
        onClose={flow.modals.location.hide}
        title={i18n._(t`Местоположение`)}
        searchPlaceholder={i18n._(t`Выберите или введите адрес в поиск`)}
        currentValue={flow.form.region}
        onSelectValue={flow.handlers.onSelectLocation}
        testIDPrefix='requisites-location-modal'
      />
      <AuthFlagSelectModal
        visible={flow.modals.phoneFlag.visible}
        selectedId={flow.viewProps.phoneCountryId}
        onClose={flow.modals.phoneFlag.onClose}
        onSelect={(next: AuthCountryOption) => {
          flow.modals.phoneFlag.onSelect(next);
        }}
        testIDPrefix='requisites-phone-country'
      />
      <StatusModal
        visible={flow.modals.saved.visible}
        title={i18n._(t`Реквизиты обновлены`)}
        description={i18n._(t`Изменения сохранены и применены к вашему профилю`)}
        detailsText={flow.handlers.requisitesPreviewText || undefined}
        buttonLabel={i18n._(t`Готово`)}
        secondaryButtonLabel={i18n._(t`Поделиться реквизитами`)}
        onSecondaryPress={() => {
          void flow.handlers.shareRequisites?.();
        }}
        onClose={flow.modals.saved.hide}
        testIDPrefix='requisites-saved-modal'
      />
      <StatusModal
        visible={flow.modals.forbidden.visible}
        title={i18n._(t`Недостаточно прав`)}
        description={i18n._(t`Реквизиты доступны для бизнес-аккаунтов`)}
        buttonLabel={i18n._(t`Понятно`)}
        onClose={flow.modals.forbidden.hide}
        testIDPrefix='requisites-forbidden-modal'
      />
      <StatusModal
        visible={flow.modals.saveError.visible}
        title={i18n._(t`Не удалось сохранить`)}
        description={flow.handlers.saveErrorMessage || i18n._(t`Попробуйте снова через несколько секунд`)}
        buttonLabel={i18n._(t`Понятно`)}
        onClose={flow.modals.saveError.hide}
        testIDPrefix='requisites-save-error-modal'
      />
    </>
  );
});
