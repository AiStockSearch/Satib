import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';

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
  kind: VehicleKind | null;
  yearValue: string;
  makeValue: string;
  modelValue: string;
  onOpenKind: () => void;
  onOpenYear: () => void;
  onOpenMake: () => void;
  onOpenModel: () => void;
  copy: VehicleCascadeCopy;
};
