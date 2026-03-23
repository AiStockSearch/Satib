import type { SearchFilterPayload } from '@/utils/searchFilters';

type Option = { id: string; label: string };

export function buildSelectedLabelsSummary(
  options: Option[],
  selectedIds: string[],
  placeholder: string
): string {
  if (selectedIds.length === 0) return placeholder;
  const selectedSet = new Set(selectedIds);
  const labels = options.filter((x) => selectedSet.has(x.id)).map((x) => x.label);
  return labels.length > 0 ? labels.join(', ') : placeholder;
}

function toNullableFiniteNumber(value: string): number | null {
  if (value.trim() === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export type ApplyPayloadInput = {
  selectedCategory: string;
  selectedLocation: string;
  minPrice: string;
  maxPrice: string;
  condition: SearchFilterPayload['condition'];
  selectedDiagonals: string[];
  selectedManufacturers: string[];
  selectedModels: string[];
  ratingFrom: string;
  ratingTo: string;
  exchangeEnabled: boolean;
  mapSource: SearchFilterPayload['mapSource'];
  mapLat: string;
  mapLng: string;
  mapAddress: string;
};

export function buildCategoryFiltersApplyPayload(input: ApplyPayloadInput): SearchFilterPayload {
  return {
    category: input.selectedCategory,
    location: input.selectedLocation,
    price: {
      min: toNullableFiniteNumber(input.minPrice),
      max: toNullableFiniteNumber(input.maxPrice),
    },
    condition: input.condition,
    diagonal: input.selectedDiagonals,
    processorManufacturers: input.selectedManufacturers,
    processorModels: input.selectedModels,
    rating: {
      from: Number(input.ratingFrom),
      to: Number(input.ratingTo),
    },
    exchangeEnabled: input.exchangeEnabled,
    mapSource: input.mapSource,
    mapPoint:
      input.mapLat.trim() && input.mapLng.trim()
        ? {
            lat: Number(input.mapLat),
            lng: Number(input.mapLng),
            address: input.mapAddress.trim() || input.selectedLocation,
          }
        : null,
  };
}
