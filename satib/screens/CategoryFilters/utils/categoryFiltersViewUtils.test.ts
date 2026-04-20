import {
  buildCategoryFiltersApplyPayload,
  buildSelectedLabelsSummary,
  formatCategoryPathLabel,
  resolveCategoryFilterApplyLabel,
  resolveCategoryFiltersSearchRegionSlugForApi,
} from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';

describe('categoryFiltersViewUtils', () => {
  it('formatCategoryPathLabel joins segment titles', () => {
    expect(
      formatCategoryPathLabel([
        { id: 'a', title: 'Электроника' },
        { id: 'b', title: 'Телефоны' },
      ]),
    ).toBe('Электроника › Телефоны');
  });

  it('resolveCategoryFilterApplyLabel prefers path over legacy', () => {
    expect(
      resolveCategoryFilterApplyLabel(
        [{ id: 'a', title: 'A' }],
        'Старая строка',
      ),
    ).toBe('A');
    expect(resolveCategoryFilterApplyLabel([], '  Транспорт  ')).toBe('Транспорт');
    expect(resolveCategoryFilterApplyLabel([], '')).toBe('');
  });

  it('builds selected labels summary with stable option order', () => {
    const summary = buildSelectedLabelsSummary(
      [
        { id: 'intel', label: 'Intel' },
        { id: 'amd', label: 'AMD' },
        { id: 'sun', label: 'Sun Microsystems' },
      ],
      ['amd', 'intel'],
      'placeholder'
    );
    expect(summary).toBe('Intel, AMD');
  });

  it('returns placeholder when there is no selected ids', () => {
    expect(buildSelectedLabelsSummary([{ id: 'intel', label: 'Intel' }], [], 'Выберите')).toBe(
      'Выберите'
    );
  });

  it('resolveCategoryFiltersSearchRegionSlugForApi prefers API tree slug over label', () => {
    expect(
      resolveCategoryFiltersSearchRegionSlugForApi({
        selectedCategory: 'X',
        selectedLocation: 'Узбекистан, Алмалык',
        locationCountryId: 'uz',
        locationDistrictId: 'x',
        locationSearchRegionSlug: 'almalyk',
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
      }),
    ).toBe('almalyk');
  });

  it('builds apply payload with numeric guards and map fallback address', () => {
    const payload = buildCategoryFiltersApplyPayload({
      selectedCategory: 'Моноблоки',
      selectedLocation: 'Ташкент',
      minPrice: '100',
      maxPrice: 'NaN',
      condition: 'any',
      selectedDiagonals: ['21.5"'],
      selectedManufacturers: ['intel'],
      selectedModels: ['core-i5'],
      ratingFrom: '0',
      ratingTo: '10',
      exchangeEnabled: false,
      mapSource: 'webview',
      mapLat: '55.7558',
      mapLng: '37.6173',
      mapAddress: '',
      dynamicAttributes: { brand: 'Samsung', model: 'A54' },
    });

    expect(payload.diagonal).toEqual(['21.5"']);
    expect(payload.price).toEqual({ min: 100, max: null });
    expect(payload.mapPoint).toEqual({
      lat: 55.7558,
      lng: 37.6173,
      address: 'Ташкент',
    });
    expect(payload.regionSlug).toBe('tashkent');
    expect(payload.dynamicAttributes).toEqual({ brand: 'Samsung', model: 'A54' });
  });
});
