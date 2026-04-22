import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard } from 'react-native';

import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';
import type { AppRestyleTheme } from '@/theme';
import { createCharacteristicWizardLogic } from '@/screens/CreateListing/domain';
import { isNumericStringAttributeKey } from '@/screens/CreateListing/domain/normalizeListingAttributesForAdsApi';

import { VehicleCascadeBlock } from '@/features/vehicle-attributes';

import { createCharacteristicWizardStyles } from './styles';
import { CharacteristicWizardView } from './screen';
import type { CharacteristicWizardProps } from './types';

function asVehicleAttrString(value: unknown): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
}

export const CharacteristicWizard = memo(function CharacteristicWizard({
  schema,
  loading,
  errorText,
  characteristics,
  onChangeCharacteristic,
  onRetry,
  copy,
  vehicleCascade,
}: CharacteristicWizardProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createCharacteristicWizardStyles(theme.colors), [theme.colors]);
  const lang = i18n.locale ?? 'ru';

  const logic = useMemo(
    () =>
      createCharacteristicWizardLogic({
        schema,
        characteristics,
        lang,
        copy,
      }),
    [characteristics, copy, lang, schema],
  );

  const [activeAttrCode, setActiveAttrCode] = useState<string | null>(null);
  const activeAttr = useMemo(() => logic.getActiveAttr(activeAttrCode), [activeAttrCode, logic]);

  const [textModalDraft, setTextModalDraft] = useState('');
  const [inputErrorText, setInputErrorText] = useState<string | null>(null);

  const activeAttrNeedsTextModal = logic.needsTextModal(activeAttr);

  useEffect(() => {
    if (!activeAttr || !activeAttrNeedsTextModal) return;
    const v = characteristics[activeAttr.code];
    setTextModalDraft(typeof v === 'string' ? v : '');
    setInputErrorText(null);
  }, [activeAttr, activeAttrNeedsTextModal, characteristics]);

  const closeActive = useCallback(() => {
    Keyboard.dismiss();
    setActiveAttrCode(null);
    setInputErrorText(null);
  }, []);

  const shouldValidateAsNumber = useMemo(() => {
    if (!activeAttr) return false;
    if (activeAttr.type !== 'integer' && activeAttr.type !== 'decimal') return false;
    return !isNumericStringAttributeKey(activeAttr.code);
  }, [activeAttr]);

  const isValidNumericText = useCallback(
    (input: string) => {
      const value = input.trim();
      if (!value) return false;
      if (!shouldValidateAsNumber) return true;
      if (activeAttr?.type === 'integer') return /^-?\d+$/.test(value);
      if (activeAttr?.type === 'decimal') return /^-?\d+([.,]\d+)?$/.test(value);
      return true;
    },
    [activeAttr?.type, shouldValidateAsNumber],
  );

  const viewRows = useMemo(() => logic.getRows(), [logic]);

  const onPressRow = useCallback((code: string) => setActiveAttrCode(code), []);

  const modalItems = useMemo<SearchItem[]>(() => {
    return logic.getModalItems(activeAttr);
  }, [activeAttr, logic]);

  const selectedIds = useMemo(() => {
    return logic.getSelectedIds(activeAttr);
  }, [activeAttr, logic]);

  const handleSubmitSelection = useCallback(
    (payload: SearchSubmitPayload) => {
      if (!activeAttr) return;
      const value = logic.normalizeSelection(activeAttr, payload);
      if (value === null) return;
      onChangeCharacteristic(activeAttr.code, value);
      closeActive();
    },
    [activeAttr, closeActive, logic, onChangeCharacteristic],
  );

  const modalState = useMemo(() => logic.getModalState(activeAttr, modalItems), [activeAttr, logic, modalItems]);
  const isSearchableListVisible = modalState.isSearchableListVisible;
  const isTextModalVisible = modalState.isTextModalVisible;

  const handleTextApply = useCallback(() => {
    if (!activeAttr) return;
    const nextValue = textModalDraft.trim();
    if (!nextValue) {
      setInputErrorText(copy.requiredFieldErrorText);
      return;
    }
    if (!isValidNumericText(nextValue)) {
      setInputErrorText(copy.invalidNumberErrorText);
      return;
    }
    setInputErrorText(null);
    onChangeCharacteristic(activeAttr.code, nextValue);
    closeActive();
  }, [
    activeAttr,
    closeActive,
    copy.invalidNumberErrorText,
    copy.requiredFieldErrorText,
    isValidNumericText,
    onChangeCharacteristic,
    textModalDraft,
  ]);

  const inputLabel = useMemo(() => logic.resolveInputLabel(activeAttr), [activeAttr, logic]);
  const handleInputValueChange = useCallback((text: string) => {
    setTextModalDraft(text);
    if (inputErrorText) setInputErrorText(null);
  }, [inputErrorText]);

  const listHeader = useMemo(() => {
    if (!vehicleCascade) return undefined;
    const { keys } = vehicleCascade;
    return (
      <VehicleCascadeBlock
        keys={keys}
        kind={vehicleCascade.kind}
        yearValue={asVehicleAttrString(characteristics[keys.yearKey])}
        makeValue={asVehicleAttrString(characteristics[keys.makeKey])}
        modelValue={asVehicleAttrString(characteristics[keys.modelKey])}
        onSelectKind={vehicleCascade.onKindSelect}
        onSelectYear={vehicleCascade.onYearSelect}
        onSelectMake={vehicleCascade.onMakeSelect}
        onSelectModel={vehicleCascade.onModelSelect}
        copy={vehicleCascade.copy}
        closeLabel={vehicleCascade.closeLabel}
        submitLabel={vehicleCascade.submitLabel}
        searchPlaceholder={vehicleCascade.searchPlaceholder}
      />
    );
  }, [characteristics, vehicleCascade]);

  return (
    <CharacteristicWizardView
      loading={loading}
      errorText={errorText}
      copy={copy}
      styles={styles}
      listHeader={listHeader}
      rows={viewRows}
      onPressRow={onPressRow}
      isSearchableListVisible={isSearchableListVisible}
      isTextModalVisible={isTextModalVisible}
      modalItems={modalItems}
      selectedIds={selectedIds}
      modalMode={activeAttr?.type === 'multiselect' ? 'multi' : 'single'}
      onCloseActive={closeActive}
      onSubmitSelection={handleSubmitSelection}
      onRetry={onRetry}
      inputTitle={copy.inputValueTitle}
      inputLabel={inputLabel}
      inputPlaceholder={inputLabel}
      inputValue={textModalDraft}
      onChangeInputValue={handleInputValueChange}
      onApplyInputValue={handleTextApply}
      inputKeyboardType={
        activeAttr?.type === 'integer' || activeAttr?.type === 'decimal' ? 'numeric' : 'default'
      }
      inputStatus={inputErrorText ? 'error' : 'default'}
      inputErrorText={inputErrorText ?? undefined}
    />
  );
});

// Backward-compatible export while typoed symbol is still referenced.
export const CharacteriscticWizard = CharacteristicWizard;

