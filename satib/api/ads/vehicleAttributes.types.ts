export type VehicleKind = 'AUTO' | 'TRUCK' | 'MOTORCYCLE' | 'BOAT';

export type VehicleYearItemDto = { value: number; label: string };
export type VehicleOptionItemDto = { value: string; label: string };

export type VehicleYearsResponseDto = { items: VehicleYearItemDto[] };
export type VehicleOptionsResponseDto = { items: VehicleOptionItemDto[] };
