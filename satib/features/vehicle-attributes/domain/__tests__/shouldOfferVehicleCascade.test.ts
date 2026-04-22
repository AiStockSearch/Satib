import type { DynamicFieldSchema } from '@/screens/CategoryFilters/domain/dynamicAttributesSchema';

import {
  resolveVehicleFieldKeysFromDynamicSchema,
  shouldOfferVehicleCascadeFromDynamicSchema,
} from '../shouldOfferVehicleCascade';

describe('shouldOfferVehicleCascadeFromDynamicSchema', () => {
  it('returns true for year + brand + model', () => {
    const schema: DynamicFieldSchema[] = [
      { key: 'year', type: 'text', label: 'Год' },
      { key: 'brand', type: 'select', label: 'Марка', options: [] },
      { key: 'model', type: 'text', label: 'Модель' },
    ];
    expect(shouldOfferVehicleCascadeFromDynamicSchema(schema)).toBe(true);
    expect(resolveVehicleFieldKeysFromDynamicSchema(schema)).toEqual({
      yearKey: 'year',
      makeKey: 'brand',
      modelKey: 'model',
    });
  });

  it('returns true for year + make + model', () => {
    const schema: DynamicFieldSchema[] = [
      { key: 'year', type: 'text', label: 'Год' },
      { key: 'make', type: 'text', label: 'Марка' },
      { key: 'model', type: 'text', label: 'Модель' },
    ];
    expect(shouldOfferVehicleCascadeFromDynamicSchema(schema)).toBe(true);
    expect(resolveVehicleFieldKeysFromDynamicSchema(schema)?.makeKey).toBe('make');
  });

  it('returns false without model', () => {
    const schema: DynamicFieldSchema[] = [
      { key: 'year', type: 'text', label: 'Год' },
      { key: 'brand', type: 'select', label: 'Марка', options: [] },
    ];
    expect(shouldOfferVehicleCascadeFromDynamicSchema(schema)).toBe(false);
  });
});
