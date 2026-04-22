import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';

export const vehicleYearsQueryKey = (kind: VehicleKind) => ['ads', 'vehicle-years', kind] as const;

export const vehicleMakesQueryKey = (kind: VehicleKind, year?: number) =>
  ['ads', 'vehicle-makes', kind, year ?? 'any'] as const;

export const vehicleModelsQueryKey = (kind: VehicleKind, makeName: string, year?: number) =>
  ['ads', 'vehicle-models', kind, makeName, year ?? 'any'] as const;
