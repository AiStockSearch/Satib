import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { memo, useCallback, useMemo, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal';
import { normalizeSatibApiMarket } from '@/api/config';
import { useMarket } from '@/core/react/contexts/MarketContext';
import {
  clearUserAdLocationPreference,
  listCitySearchItemsForRegion,
  listCountrySearchItemsForApiMarket,
  listRegionSearchItemsForCountry,
  readUserAdLocationPreference,
  resolveMenuLocationLabels,
  USER_LOCATION_PREFERENCE_SCHEMA_V1,
  writeUserAdLocationPreference,
  type UserLocationPreferenceV1,
} from '@/features/userAdLocationPreference';
import type { MenuStackParamList } from '@/navigation/types';
import type { AppRestyleTheme } from '@/theme/restyleTheme';

import { MenuLocationView } from './MenuLocation.screen';

type Props = NativeStackScreenProps<MenuStackParamList, 'MenuLocation'>;

type WizardStep = 'country' | 'region' | 'city';

export const MenuLocationScreen = memo(function MenuLocationScreen({ navigation }: Props) {
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme<AppRestyleTheme>();
  const { market } = useMarket();
  const apiMarket = useMemo(() => normalizeSatibApiMarket(market), [market]);

  const [savedPref, setSavedPref] = useState(() => readUserAdLocationPreference());

  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState<WizardStep>('country');
  const [draftCountryId, setDraftCountryId] = useState<string | null>(null);
  const [draftRegionId, setDraftRegionId] = useState<string | null>(null);

  const headerTitle = i18n._(t`Местоположение`);
  const introDescription = i18n._(
    t`Выберите страну, регион и город — объявления на экране категорий будут фильтроваться по городу (локально на устройстве).`
  );

  const description = useMemo(() => {
    if (!savedPref) return introDescription;
    return `${savedPref.cityLabel}\n${savedPref.regionLabel}\n${savedPref.countryLabel}`;
  }, [introDescription, savedPref]);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
  }, [navigation]);

  const resetWizardDraft = useCallback(() => {
    setWizardStep('country');
    setDraftCountryId(null);
    setDraftRegionId(null);
  }, []);

  const openWizard = useCallback(() => {
    resetWizardDraft();
    setWizardOpen(true);
  }, [resetWizardDraft]);

  const dismissWizardModal = useCallback(() => {
    setWizardOpen(false);
  }, []);

  const wizardTitle = useMemo(() => {
    if (wizardStep === 'country') return i18n._(t`Выберите страну`);
    if (wizardStep === 'region') return i18n._(t`Выберите регион`);
    return i18n._(t`Выберите город`);
  }, [i18n, wizardStep]);

  const wizardItems = useMemo((): SearchItem[] => {
    if (wizardStep === 'country') return listCountrySearchItemsForApiMarket(apiMarket);
    if (wizardStep === 'region' && draftCountryId) return listRegionSearchItemsForCountry(draftCountryId);
    if (wizardStep === 'city' && draftRegionId) return listCitySearchItemsForRegion(draftRegionId);
    return [];
  }, [apiMarket, draftCountryId, draftRegionId, wizardStep]);

  const reopenWizardForNextStep = useCallback(() => {
    requestAnimationFrame(() => {
      setWizardOpen(true);
    });
  }, []);

  const onSubmitWizard = useCallback(
    (payload: SearchSubmitPayload) => {
      const id = payload.selectedIds[0];
      if (!id) return;

      if (wizardStep === 'country') {
        setDraftCountryId(id);
        setWizardStep('region');
        reopenWizardForNextStep();
        return;
      }

      if (wizardStep === 'region') {
        setDraftRegionId(id);
        setWizardStep('city');
        reopenWizardForNextStep();
        return;
      }

      if (!draftCountryId || !draftRegionId) return;
      const labels = resolveMenuLocationLabels({ countryId: draftCountryId, regionId: draftRegionId, cityId: id });
      if (!labels) return;

      const next: UserLocationPreferenceV1 = {
        schemaVersion: USER_LOCATION_PREFERENCE_SCHEMA_V1,
        marketAtSave: apiMarket,
        countryId: draftCountryId,
        regionId: draftRegionId,
        cityId: id,
        ...labels,
      };
      writeUserAdLocationPreference(next);
      setSavedPref(next);
      dismissWizardModal();
      resetWizardDraft();
    },
    [apiMarket, dismissWizardModal, draftCountryId, draftRegionId, reopenWizardForNextStep, resetWizardDraft, wizardStep]
  );

  const onPressClear = useCallback(() => {
    clearUserAdLocationPreference();
    setSavedPref(null);
  }, []);

  return (
    <>
      <MenuLocationView
        screenBg={colors.settingsScreenCanvas}
        headerTitle={headerTitle}
        description={description}
        bottomInset={insets.bottom}
        onPressBack={onPressBack}
        changeLocationLabel={i18n._(t`Изменить местоположение`)}
        clearLocationLabel={i18n._(t`Сбросить`)}
        hasSavedLocation={Boolean(savedPref)}
        onPressChangeLocation={openWizard}
        onPressClearLocation={onPressClear}
      />

      <SearchableListModal
        key={`menu-location-wizard-${wizardStep}-${draftCountryId ?? ''}-${draftRegionId ?? ''}`}
        visible={wizardOpen}
        onClose={dismissWizardModal}
        title={wizardTitle}
        searchEnabled
        searchPlaceholder={i18n._(t`Поиск...`)}
        submitLabel={i18n._(t`Применить`)}
        mode='multi'
        items={wizardItems}
        selectedIds={[]}
        optionTestIDPrefix='menu-location-wizard-option'
        closeButtonTestID='menu-location-wizard-close'
        submitButtonTestID='menu-location-wizard-submit'
        onSubmitSelection={onSubmitWizard}
      />
    </>
  );
});
