import { buildHomeSearchParamsFromCategoryFiltersApply } from '@/screens/CategoryFilters/utils/buildHomeSearchParamsFromCategoryFiltersApply';

describe('buildHomeSearchParamsFromCategoryFiltersApply', () => {
  it('includes dynamic attributes in searchFiltersSummary', () => {
    const params = buildHomeSearchParamsFromCategoryFiltersApply({
      selectedCategory: 'Электроника',
      selectedCategoryId: 'electronics',
      selectedLocation: 'Ташкент',
      minPrice: '',
      maxPrice: '',
      condition: 'any',
      selectedDiagonals: [],
      selectedManufacturers: [],
      selectedModels: [],
      ratingFrom: '0',
      ratingTo: '10',
      exchangeEnabled: false,
      mapSource: 'list',
      mapLat: '',
      mapLng: '',
      mapAddress: '',
      dynamicAttributes: { brand: 'Samsung', model: 'A54' },
    });

    expect(params.searchFiltersSummary).toContain('Brand: Samsung');
    expect(params.searchFiltersSummary).toContain('Model: A54');
    expect(params.searchDynamicAttributes).toEqual({ brand: 'Samsung', model: 'A54' });
  });
});
