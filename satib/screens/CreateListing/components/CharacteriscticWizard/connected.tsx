import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform } from 'react-native';
import { vs } from '@/utils/scale';
import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';
import type { AppRestyleTheme } from '@/theme';
import { createCharacteristicWizardLogic } from '@/screens/CreateListing/domain';
import { isNumericStringAttributeKey } from '@/screens/CreateListing/domain/normalizeListingAttributesForAdsApi';

import {
  VehicleCascadeBlock,
  useVehicleCascadeSearchableModal,
  type VehicleCascadeModalSlot,
} from '@/features/vehicle-attributes';
import type { ListingWizardCharacteristicValue } from '@/features/listing-wizard';

import { createCharacteristicWizardStyles } from './styles';
import { CharacteristicWizardView } from './screen';
import type { CharacteristicWizardProps, CharacteristicWizardVehicleCascadeProps } from './types';

/** Модалка каскада монтируется только при `vehicleCascade`, чтобы не вызывать React Query без провайдера. */
const CharacteristicWizardVehicleListModal = memo(function CharacteristicWizardVehicleListModal({
  vehicleCascade,
  vehicleModalSlot,
  characteristics,
  onClose,
}: {
  vehicleCascade: CharacteristicWizardVehicleCascadeProps;
  vehicleModalSlot: VehicleCascadeModalSlot | null;
  characteristics: Record<string, ListingWizardCharacteristicValue>;
  onClose: () => void;
}) {
  const { keys } = vehicleCascade;
  const vehicleListModal = useVehicleCascadeSearchableModal({
    slot: vehicleModalSlot,
    kind: vehicleCascade.kind,
    yearValue: asVehicleAttrString(characteristics[keys.yearKey]),
    makeValue: asVehicleAttrString(characteristics[keys.makeKey]),
    modelValue: asVehicleAttrString(characteristics[keys.modelKey]),
    copy: vehicleCascade.copy,
    closeLabel: vehicleCascade.closeLabel,
    submitLabel: vehicleCascade.submitLabel,
    searchPlaceholder: vehicleCascade.searchPlaceholder,
    onClose,
    onSelectKind: (k) => {
      vehicleCascade.onKindSelect(k);
    },
    onSelectYear: (v) => {
      vehicleCascade.onYearSelect(v);
    },
    onSelectMake: (v) => {
      vehicleCascade.onMakeSelect(v);
    },
    onSelectModel: (v) => {
      vehicleCascade.onModelSelect(v);
    },
  });
  return <SearchableListModalConnected {...vehicleListModal} />;
});

function asVehicleAttrString(value: unknown): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
}

function validateInlineNumericInput(
  attr: CategoryAttrDto,
  raw: string,
  invalidNumberMessage: string,
): string | null {
  if (attr.type !== 'integer' && attr.type !== 'decimal') return null;
  if (isNumericStringAttributeKey(attr.code)) return null;
  const v = raw.trim();
  if (!v) return null;
  if (attr.type === 'integer' && !/^-?\d+$/.test(v)) return invalidNumberMessage;
  if (attr.type === 'decimal' && !/^-?\d+([.,]\d+)?$/.test(v)) return invalidNumberMessage;
  return null;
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

  const [inlineNumericErrors, setInlineNumericErrors] = useState<Record<string, string>>({});

  const [vehicleModalSlot, setVehicleModalSlot] = useState<VehicleCascadeModalSlot | null>(null);

  useEffect(() => {
    if (!vehicleCascade) setVehicleModalSlot(null);
  }, [vehicleCascade]);

  const closeActive = useCallback(() => {
    Keyboard.dismiss();
    setActiveAttrCode(null);
  }, []);

  const viewRows = useMemo(() => {
    const base = logic.getRows();
    return base.map((row) => {
      const numErr = inlineNumericErrors[row.code];
      if (!numErr) return row;
      return { ...row, status: 'error' as const, errorText: numErr };
    });
  }, [inlineNumericErrors, logic]);

  const onPressRow = useCallback((code: string) => setActiveAttrCode(code), []);

  const onChangeInlineText = useCallback(
    (code: string, value: string) => {
      const attr = logic.getSchema().find((a) => a.code === code) ?? null;
      if (!attr) {
        onChangeCharacteristic(code, value);
        return;
      }
      const numErr = validateInlineNumericInput(attr, value, copy.invalidNumberErrorText);
      if (numErr) {
        setInlineNumericErrors((prev) => ({ ...prev, [code]: numErr }));
        return;
      }
      setInlineNumericErrors((prev) => {
        if (!(code in prev)) return prev;
        const next = { ...prev };
        delete next[code];
        return next;
      });
      onChangeCharacteristic(code, value);
    },
    [copy.invalidNumberErrorText, logic, onChangeCharacteristic],
  );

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

  const listHeader = useMemo(() => {
    if (!vehicleCascade) return undefined;
    const { keys } = vehicleCascade;
    return (
      <VehicleCascadeBlock
        kind={vehicleCascade.kind}
        yearValue={asVehicleAttrString(characteristics[keys.yearKey])}
        makeValue={asVehicleAttrString(characteristics[keys.makeKey])}
        modelValue={asVehicleAttrString(characteristics[keys.modelKey])}
        onOpenKind={() => setVehicleModalSlot('kind')}
        onOpenYear={() => setVehicleModalSlot('year')}
        onOpenMake={() => setVehicleModalSlot('make')}
        onOpenModel={() => setVehicleModalSlot('model')}
        copy={vehicleCascade.copy}
      />
    );
  }, [characteristics, vehicleCascade]);

  const closeVehiclePicker = useCallback(() => setVehicleModalSlot(null), []);

  return (
    <>
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex:1}} keyboardVerticalOffset={Platform.OS === 'ios' ? vs(8) : 0}>

      <CharacteristicWizardView
        loading={loading}
        errorText={errorText}
        copy={copy}
        styles={styles}
        listHeader={listHeader}
        rows={viewRows}
        onPressRow={onPressRow}
        onChangeInlineText={onChangeInlineText}
        isSearchableListVisible={isSearchableListVisible}
        modalItems={modalItems}
        selectedIds={selectedIds}
        modalMode={activeAttr?.type === 'multiselect' ? 'multi' : 'single'}
        onCloseActive={closeActive}
        onSubmitSelection={handleSubmitSelection}
        onRetry={onRetry}
      />
    </KeyboardAvoidingView>

      {vehicleCascade ? (
        <CharacteristicWizardVehicleListModal
          vehicleCascade={vehicleCascade}
          vehicleModalSlot={vehicleModalSlot}
          characteristics={characteristics}
          onClose={closeVehiclePicker}
        />
      ) : null}
    </>
  );
});

// Backward-compatible export while typoed symbol is still referenced.
export const CharacteriscticWizard = CharacteristicWizard;
