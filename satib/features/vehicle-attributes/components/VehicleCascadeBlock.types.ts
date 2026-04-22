import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';
import type { VehicleResolvedKeys } from '@/features/vehicle-attributes/domain/vehicleCascadeState';

export type VehicleCascadeCopy = {
  kindLabel: string;
  yearLabel: string;
  makeLabel: string;
  modelLabel: string;
  emptyList: string;
  retryLabel: string;
  kindAuto: string;
  kindTruck: string;
  kindMoto: string;
  kindBoat: string;
  modalKindTitle: string;
  modalYearTitle: string;
  modalMakeTitle: string;
  modalModelTitle: string;
};

export type VehicleCascadeBlockProps = {
  keys: VehicleResolvedKeys;
  kind: VehicleKind | null;
  yearValue: string;
  makeValue: string;
  modelValue: string;
  onSelectKind: (kind: VehicleKind) => void;
  onSelectYear: (year: string) => void;
  onSelectMake: (make: string) => void;
  onSelectModel: (model: string) => void;
  copy: VehicleCascadeCopy;
  closeLabel: string;
  submitLabel: string;
  searchPlaceholder: string;
};
