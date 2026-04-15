import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard } from 'react-native';

import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';
import type { AppRestyleTheme } from '@/theme';
import { createCharacteristicWizardLogic } from '@/screens/CreateListing/domain';

import { createCharacteristicWizardStyles } from './styles';
import { CharacteristicWizardView } from './screen';
import type { CharacteristicWizardProps } from './types';

export const CharacteristicWizard = memo(function CharacteristicWizard({
  schema,
  loading,
  errorText,
  characteristics,
  onChangeCharacteristic,
  onRetry,
  copy,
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

  const activeAttrNeedsTextModal = logic.needsTextModal(activeAttr);

  useEffect(() => {
    if (!activeAttr || !activeAttrNeedsTextModal) return;
    const v = characteristics[activeAttr.code];
    setTextModalDraft(typeof v === 'string' ? v : '');
  }, [activeAttr, activeAttrNeedsTextModal, characteristics]);

  const closeActive = useCallback(() => {
    Keyboard.dismiss();
    setActiveAttrCode(null);
  }, []);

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
    onChangeCharacteristic(activeAttr.code, textModalDraft.trim());
    closeActive();
  }, [activeAttr, closeActive, onChangeCharacteristic, textModalDraft]);

  const inputLabel = useMemo(() => logic.resolveInputLabel(activeAttr), [activeAttr, logic]);

  return (
    <CharacteristicWizardView
      loading={loading}
      errorText={errorText}
      copy={copy}
      styles={styles}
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
      onChangeInputValue={setTextModalDraft}
      onApplyInputValue={handleTextApply}
      inputKeyboardType={
        activeAttr?.type === 'integer' || activeAttr?.type === 'decimal' ? 'numeric' : 'default'
      }
    />
  );
});

// Backward-compatible export while typoed symbol is still referenced.
export const CharacteriscticWizard = CharacteristicWizard;

