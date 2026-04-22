import { useCallback, useMemo } from 'react';

import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';

import type { VehicleCascadeCopy } from '../components/VehicleCascadeBlock.types';

import { useVehicleAttributesQueries } from './useVehicleAttributesQueries';

export type VehicleCascadeModalSlot = 'kind' | 'year' | 'make' | 'model';

const KIND_DEFS: { id: VehicleKind; labelKey: keyof VehicleCascadeCopy }[] = [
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

export type UseVehicleCascadeSearchableModalArgs = {
  slot: VehicleCascadeModalSlot | null;
  kind: VehicleKind | null;
  yearValue: string;
  makeValue: string;
  modelValue: string;
  copy: VehicleCascadeCopy;
  closeLabel: string;
  submitLabel: string;
  searchPlaceholder: string;
  onClose: () => void;
  onSelectKind: (k: VehicleKind) => void;
  onSelectYear: (y: string) => void;
  onSelectMake: (m: string) => void;
  onSelectModel: (m: string) => void;
};

export function useVehicleCascadeSearchableModal(args: UseVehicleCascadeSearchableModalArgs) {
  const {
    slot,
    kind,
    yearValue,
    makeValue,
    modelValue,
    copy,
    closeLabel,
    submitLabel,
    searchPlaceholder,
    onClose,
    onSelectKind,
    onSelectYear,
    onSelectMake,
    onSelectModel,
  } = args;

  const yearNum = useMemo(() => parseYearNumber(yearValue), [yearValue]);

  const { yearsQuery, makesQuery, modelsQuery } = useVehicleAttributesQueries({
    kind,
    year: yearNum,
    makeName: makeValue,
  });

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

  const onRetry = useCallback(() => {
    if (slot === 'year') void yearsQuery.refetch();
    if (slot === 'make') void makesQuery.refetch();
    if (slot === 'model') void modelsQuery.refetch();
  }, [makesQuery, modelsQuery, slot, yearsQuery]);

  const onSubmitSelection = useCallback(
    (payload: SearchSubmitPayload) => {
      const id = payload.selectedIds[0];
      if (!id) {
        onClose();
        return;
      }
      if (slot === 'kind') onSelectKind(id as VehicleKind);
      else if (slot === 'year') onSelectYear(id);
      else if (slot === 'make') onSelectMake(id);
      else if (slot === 'model') onSelectModel(id);
      onClose();
    },
    [onClose, onSelectKind, onSelectMake, onSelectModel, onSelectYear, slot],
  );

  return {
    visible: slot != null,
    onClose,
    mode: 'single' as const,
    singleSelectionAllowDeselect: true,
    searchEnabled: modalItems.length > 10,
    title: modalTitle,
    closeLabel,
    submitLabel,
    searchPlaceholder,
    items: modalItems,
    selectedIds: modalSelectedIds,
    loading: modalLoading,
    errorText: modalError ? copy.emptyList : null,
    retryLabel: copy.retryLabel,
    onRetry: modalError ? onRetry : undefined,
    onSubmitSelection,
    optionTestIDPrefix: 'vehicle-cascade-pick' as const,
  };
}
