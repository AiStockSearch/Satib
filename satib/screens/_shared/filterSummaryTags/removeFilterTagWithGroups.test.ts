import { removeFilterTagWithGroups } from './removeFilterTagWithGroups';

describe('removeFilterTagWithGroups', () => {
  it('resets both minPrice and maxPrice when removing price:min', () => {
    const prev = {
      minPrice: '100',
      maxPrice: '1000',
      selectedLocation: 'Dushanbe',
      selectedManufacturers: ['Apple'],
    };

    const next = removeFilterTagWithGroups(prev, 'price:min');

    expect(next).toEqual({
      minPrice: '',
      maxPrice: '',
      selectedLocation: 'Dushanbe',
      selectedManufacturers: ['Apple'],
    });
    expect(next).not.toBe(prev);
  });

  it('resets location group fields when removing location', () => {
    const prev = {
      selectedLocation: 'Tashkent',
      locationCountryId: 'uz',
      locationDistrictId: 'tk',
      minPrice: '500',
    };

    const next = removeFilterTagWithGroups(prev, 'location');

    expect(next).toEqual({
      selectedLocation: '',
      locationCountryId: '',
      locationDistrictId: '',
      minPrice: '500',
    });
  });

  it('resets both brand/model arrays when removing brand', () => {
    const prev = {
      selectedManufacturers: ['Samsung'],
      selectedModels: ['A54'],
      selectedLocation: 'Khujand',
    };

    const next = removeFilterTagWithGroups(prev, 'brand');

    expect(next).toEqual({
      selectedManufacturers: [],
      selectedModels: [],
      selectedLocation: 'Khujand',
    });
  });

  it('resets grouped arrays when removing model as well', () => {
    const prev = {
      selectedManufacturers: ['Apple'],
      selectedModels: ['iPhone 15'],
      maxPrice: '2000',
    };

    const next = removeFilterTagWithGroups(prev, 'model');

    expect(next).toEqual({
      selectedManufacturers: [],
      selectedModels: [],
      maxPrice: '2000',
    });
  });

  it('resets a direct scalar field to empty string when no group mapping exists', () => {
    const prev = {
      minPrice: '123',
      selectedModels: ['X'],
    };

    const next = removeFilterTagWithGroups(prev, 'minPrice');

    expect(next).toEqual({
      minPrice: '',
      selectedModels: ['X'],
    });
  });

  it('keeps untouched fields and unknown tags unchanged', () => {
    const prev = {
      minPrice: '10',
      selectedManufacturers: ['A'],
      untouched: 'value',
    };

    const next = removeFilterTagWithGroups(prev, 'unknownTag');

    expect(next).toEqual(prev);
    expect(next).not.toBe(prev);
  });

  it('does not reset prototype-chain keys', () => {
    const proto = { minPrice: 'from-prototype' };
    const prev = Object.create(proto) as { minPrice?: string; selectedModels: string[] };
    prev.selectedModels = ['X'];

    const next = removeFilterTagWithGroups(prev, 'minPrice');

    expect(Object.prototype.hasOwnProperty.call(next, 'minPrice')).toBe(false);
    expect(next.selectedModels).toEqual(['X']);
  });

  it('skips missing fields inside reset groups', () => {
    const prev = {
      selectedLocation: 'Bokhtar',
      untouched: 'stay',
    };

    const next = removeFilterTagWithGroups(prev, 'location');

    expect(next).toEqual({
      selectedLocation: '',
      untouched: 'stay',
    });
  });

  it('preserves unsupported scalar/object fields for direct tags', () => {
    const prev = {
      count: 42,
      enabled: true,
      metadata: { x: 1 },
      selectedManufacturers: ['A'],
    };

    const countNext = removeFilterTagWithGroups(prev, 'count');
    const enabledNext = removeFilterTagWithGroups(prev, 'enabled');
    const metadataNext = removeFilterTagWithGroups(prev, 'metadata');

    expect(countNext.count).toBe(42);
    expect(enabledNext.enabled).toBe(true);
    expect(metadataNext.metadata).toEqual({ x: 1 });
    expect(metadataNext.selectedManufacturers).toEqual(['A']);
  });
});
