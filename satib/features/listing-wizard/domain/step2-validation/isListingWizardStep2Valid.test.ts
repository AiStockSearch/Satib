import type { CategoryAttrDto } from '@/api/categories/categoriesApi';

import { isListingWizardStep2Valid } from './isListingWizardStep2Valid';

function attr(overrides: Partial<CategoryAttrDto> & Pick<CategoryAttrDto, 'type' | 'code'>): CategoryAttrDto {
  const base: any = {
    code: overrides.code,
    type: overrides.type,
    title: { ru: 'T' },
  };
  return { ...base, ...overrides } as CategoryAttrDto;
}

describe('isListingWizardStep2Valid', () => {
  it('returns true when schema is empty', () => {
    expect(isListingWizardStep2Valid({ schema: [], characteristics: {} })).toBe(true);
    expect(isListingWizardStep2Valid({ schema: null, characteristics: {} })).toBe(true);
  });

  it('ignores hidden/deprecated required attrs', () => {
    const schema: CategoryAttrDto[] = [
      attr({ code: 'a', type: 'select', is_required: true, hidden: true, options: [] }),
      attr({ code: 'b', type: 'text', is_required: true, deprecated: true }),
    ];
    expect(isListingWizardStep2Valid({ schema, characteristics: {} })).toBe(true);
  });

  it('validates required select as non-empty string', () => {
    const schema: CategoryAttrDto[] = [attr({ code: 'brand', type: 'select', is_required: true, options: [] })];
    expect(isListingWizardStep2Valid({ schema, characteristics: {} })).toBe(false);
    expect(isListingWizardStep2Valid({ schema, characteristics: { brand: '  ' } })).toBe(false);
    expect(isListingWizardStep2Valid({ schema, characteristics: { brand: 'apple' } })).toBe(true);
  });

  it('does not require optional fields even when other fields are filled', () => {
    const schema: CategoryAttrDto[] = [
      attr({ code: 'requiredBrand', type: 'select', is_required: true, options: [] }),
      attr({ code: 'optionalModel', type: 'text', is_required: false }),
    ];

    expect(
      isListingWizardStep2Valid({
        schema,
        characteristics: { requiredBrand: 'apple' },
      }),
    ).toBe(true);
  });

  it('validates required multiselect as non-empty array', () => {
    const schema: CategoryAttrDto[] = [attr({ code: 'colors', type: 'multiselect', is_required: true, options: [] })];
    expect(isListingWizardStep2Valid({ schema, characteristics: {} })).toBe(false);
    expect(isListingWizardStep2Valid({ schema, characteristics: { colors: [] } })).toBe(false);
    expect(isListingWizardStep2Valid({ schema, characteristics: { colors: ['black'] } })).toBe(true);
  });

  it('validates required bool by presence of boolean', () => {
    const schema: CategoryAttrDto[] = [attr({ code: 'used', type: 'bool', is_required: true })];
    expect(isListingWizardStep2Valid({ schema, characteristics: {} })).toBe(false);
    expect(isListingWizardStep2Valid({ schema, characteristics: { used: true } })).toBe(true);
    expect(isListingWizardStep2Valid({ schema, characteristics: { used: false } })).toBe(true);
  });

  it('validates text min/max length when provided', () => {
    const schema: CategoryAttrDto[] = [attr({ code: 't', type: 'text', is_required: true, min_length: 2, max_length: 4 })];
    expect(isListingWizardStep2Valid({ schema, characteristics: { t: 'a' } })).toBe(false);
    expect(isListingWizardStep2Valid({ schema, characteristics: { t: 'ab' } })).toBe(true);
    expect(isListingWizardStep2Valid({ schema, characteristics: { t: 'abcde' } })).toBe(false);
  });

  it('validates integer/decimal as finite number', () => {
    const schema: CategoryAttrDto[] = [
      attr({ code: 'year', type: 'integer', is_required: true, min: 1900, max: 2100 }),
      attr({ code: 'diag', type: 'decimal', is_required: true, min: 0, max: 99, precision: 2 }),
    ];
    expect(isListingWizardStep2Valid({ schema, characteristics: { year: 'nope', diag: '1.2' } })).toBe(false);
    expect(isListingWizardStep2Valid({ schema, characteristics: { year: '2020', diag: 'x' } })).toBe(false);
    expect(isListingWizardStep2Valid({ schema, characteristics: { year: '2020', diag: '1.2' } })).toBe(true);
  });
});

