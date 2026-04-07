import type { I18n } from '@lingui/core';

import type { ListingWizardCategorySegment } from '@/features/listing-wizard';
import type { SearchFilterPayload } from '@/utils/searchFilters';
import { buildCategoryFiltersVm } from '@/screens/CategoryFilters/utils/categoryFiltersVm';
import { DIAGONAL_OPTIONS } from '@/screens/CategoryFilters/CategoryFilters.constants';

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

/** Подпись выбранной категории в фильтрах (локальное дерево). */
export function formatCategoryPathLabel(path: ListingWizardCategorySegment[]): string {
  return path
    .map((s) => s.title || s.id)
    .filter((x) => x.length > 0)
    .join(' › ');
}

/** Строка категории для SearchFilterPayload: путь из дерева или legacy-подпись до первого выбора в дереве. */
export function resolveCategoryFilterApplyLabel(
  path: ListingWizardCategorySegment[],
  legacyDisplay: string
): string {
  if (path.length > 0) return formatCategoryPathLabel(path);
  return legacyDisplay.trim();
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

/** Baseline совпадает с дефолтами CategoryFilters (пустой список savedQueries). */
export function buildDefaultCategoryFiltersPayload(i18n: I18n): SearchFilterPayload {
  const vm = buildCategoryFiltersVm(i18n);
  return buildCategoryFiltersApplyPayload({
    selectedCategory: vm.selectedCategory,
    selectedLocation: vm.selectedLocation,
    minPrice: '',
    maxPrice: '',
    condition: 'any',
    selectedDiagonals: DIAGONAL_OPTIONS[0] ? [DIAGONAL_OPTIONS[0]] : [],
    selectedManufacturers: ['cyrix'],
    selectedModels: [],
    ratingFrom: '0',
    ratingTo: '10',
    exchangeEnabled: false,
    mapSource: 'list',
    mapLat: '',
    mapLng: '',
    mapAddress: '',
  });
}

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
