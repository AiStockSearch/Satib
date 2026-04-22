import { memo, useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal/SearchableListModal.connected';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';
import { FilterSelectField } from '@/components/Molecules/FilterSelectField/FilterSelectField';
import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';

import { useVehicleAttributesQueries } from '../hooks/useVehicleAttributesQueries';

import type { VehicleCascadeBlockProps } from './VehicleCascadeBlock.types';

type ModalSlot = 'kind' | 'year' | 'make' | 'model' | null;

const KIND_DEFS: { id: VehicleKind; labelKey: keyof VehicleCascadeBlockProps['copy'] }[] = [
  { id: 'AUTO', labelKey: 'kindAuto' },
  { id: 'TRUCK', labelKey: 'kindTruck' },
  { id: 'MOTORCYCLE', labelKey: 'kindMoto' },
  { id: 'BOAT', labelKey: 'kindBoat' },
];

function parseYearNumber(year: string): number | undefined {
  const t = year.trim();
  if (!t) return undefined;
  const n = Number.parseInt(t, 10);
  return Number.isFinite(n) ? n : undefined;
}

export const VehicleCascadeBlock = memo(function VehicleCascadeBlock(props: VehicleCascadeBlockProps) {
  const {
    kind,
    yearValue,
    makeValue,
    modelValue,
    onSelectKind,
    onSelectYear,
    onSelectMake,
    onSelectModel,
    copy,
    closeLabel,
    submitLabel,
    searchPlaceholder,
  } = props;

  const [slot, setSlot] = useState<ModalSlot>(null);

  const yearNum = useMemo(() => parseYearNumber(yearValue), [yearValue]);

  const { yearsQuery, makesQuery, modelsQuery } = useVehicleAttributesQueries({
    kind,
    year: yearNum,
    makeName: makeValue,
  });

  const closeModal = useCallback(() => setSlot(null), []);

  const kindDisplay = useMemo(() => {
    if (!kind) return '';
    const row = KIND_DEFS.find((x) => x.id === kind);
    return row ? copy[row.labelKey] : kind;
  }, [copy, kind]);

  const yearDisplay = yearValue.trim();
  const makeDisplay = makeValue.trim();
  const modelDisplay = modelValue.trim();

  const kindModalItems: SearchItem[] = useMemo(
    () => KIND_DEFS.map((x) => ({ id: x.id, label: copy[x.labelKey] })),
    [copy],
  );

  const yearModalItems: SearchItem[] = useMemo(
    () => (yearsQuery.data?.items ?? []).map((y) => ({ id: String(y.value), label: y.label })),
    [yearsQuery.data?.items],
  );

  const makeModalItems: SearchItem[] = useMemo(
    () => (makesQuery.data?.items ?? []).map((m) => ({ id: m.value, label: m.label })),
    [makesQuery.data?.items],
  );

  const modelModalItems: SearchItem[] = useMemo(
    () => (modelsQuery.data?.items ?? []).map((m) => ({ id: m.value, label: m.label })),
    [modelsQuery.data?.items],
  );

  const modalTitle =
    slot === 'kind'
      ? copy.modalKindTitle
      : slot === 'year'
        ? copy.modalYearTitle
        : slot === 'make'
          ? copy.modalMakeTitle
          : slot === 'model'
            ? copy.modalModelTitle
            : '';

  const modalItems: SearchItem[] =
    slot === 'kind'
      ? kindModalItems
      : slot === 'year'
        ? yearModalItems
        : slot === 'make'
          ? makeModalItems
          : slot === 'model'
            ? modelModalItems
            : [];

  const modalLoading =
    slot === 'year'
      ? yearsQuery.isLoading
      : slot === 'make'
        ? makesQuery.isLoading
        : slot === 'model'
          ? modelsQuery.isLoading
          : false;

  const modalError =
    slot === 'year'
      ? yearsQuery.isError
      : slot === 'make'
        ? makesQuery.isError
        : slot === 'model'
          ? modelsQuery.isError
          : false;

  const modalSelectedIds: string[] =
    slot === 'kind'
      ? kind
        ? [kind]
        : []
      : slot === 'year'
        ? yearDisplay
          ? [yearDisplay]
          : []
        : slot === 'make'
          ? makeDisplay
            ? [makeValue]
            : []
          : slot === 'model'
            ? modelDisplay
              ? [modelValue]
              : []
            : [];

  const onSubmitModal = useCallback(
    (payload: SearchSubmitPayload) => {
      const id = payload.selectedIds[0];
      if (!id) {
        closeModal();
        return;
      }
      if (slot === 'kind') onSelectKind(id as VehicleKind);
      else if (slot === 'year') onSelectYear(id);
      else if (slot === 'make') onSelectMake(id);
      else if (slot === 'model') onSelectModel(id);
      closeModal();
    },
    [closeModal, onSelectKind, onSelectMake, onSelectModel, onSelectYear, slot],
  );

  const onRetry = useCallback(() => {
    if (slot === 'year') void yearsQuery.refetch();
    if (slot === 'make') void makesQuery.refetch();
    if (slot === 'model') void modelsQuery.refetch();
  }, [makesQuery, modelsQuery, slot, yearsQuery]);

  return (
    <>
      <View style={styles.block} testID='vehicle-cascade-root'>
        <FilterSelectField
          label={copy.kindLabel}
          value={kindDisplay}
          testID='vehicle-cascade-kind'
          onPress={() => setSlot('kind')}
        />
        <FilterSelectField
          label={copy.yearLabel}
          value={yearDisplay}
          testID='vehicle-cascade-year'
          disabled={!kind}
          onPress={() => {
            if (kind) setSlot('year');
          }}
        />
        <FilterSelectField
          label={copy.makeLabel}
          value={makeDisplay}
          testID='vehicle-cascade-make'
          disabled={!kind || !yearDisplay}
          onPress={() => {
            if (kind && yearDisplay) setSlot('make');
          }}
        />
        <FilterSelectField
          label={copy.modelLabel}
          value={modelDisplay}
          testID='vehicle-cascade-model'
          disabled={!kind || !yearDisplay || !makeDisplay}
          onPress={() => {
            if (kind && yearDisplay && makeDisplay) setSlot('model');
          }}
        />
      </View>

      <SearchableListModalConnected
        visible={slot != null}
        onClose={closeModal}
        mode='single'
        singleSelectionAllowDeselect
        searchEnabled={modalItems.length > 10}
        title={modalTitle}
        closeLabel={closeLabel}
        submitLabel={submitLabel}
        searchPlaceholder={searchPlaceholder}
        items={modalItems}
        selectedIds={modalSelectedIds}
        loading={modalLoading}
        errorText={modalError ? copy.emptyList : null}
        retryLabel={copy.retryLabel}
        onRetry={modalError ? onRetry : undefined}
        onSubmitSelection={onSubmitModal}
        optionTestIDPrefix='vehicle-cascade-pick'
      />
    </>
  );
});

const styles = StyleSheet.create({
  block: { gap: 2 },
});
