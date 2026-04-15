import type { CategoryAttrDto } from '@/api/categories/categoriesApi';

import {
  getCharacteristicOptions,
  hasCharacteristicOptions,
  isMissingRequiredCharacteristicValue,
  normalizeCharacteristicsSchema,
  pickCharacteristicTranslation,
  resolveCharacteristicValueText,
} from '../domain/characteristicPresentation';

describe('characteristicPresentation', () => {
  it('normalizes schema by filtering hidden/deprecated and sorting by order', () => {
    const schema = [
      { code: 'b', type: 'text', title: { ru: 'B' }, order: 2 },
      { code: 'hidden', type: 'text', title: { ru: 'H' }, hidden: true, order: 0 },
      { code: 'a', type: 'text', title: { ru: 'A' }, order: 1 },
      { code: 'deprecated', type: 'text', title: { ru: 'D' }, deprecated: true, order: 3 },
    ] as CategoryAttrDto[];

    const normalized = normalizeCharacteristicsSchema(schema);
    expect(normalized.map((x) => x.code)).toEqual(['a', 'b']);
  });

  it('returns translated label with locale fallback', () => {
    expect(pickCharacteristicTranslation({ uz: 'Salom', ru: 'Привет' }, 'uz')).toBe('Salom');
    expect(pickCharacteristicTranslation({ ru: 'Привет' }, 'en')).toBe('Привет');
  });

  it('detects options for select and runtime integer+options', () => {
    const selectAttr = {
      code: 'brand',
      type: 'select',
      title: { ru: 'Марка' },
      options: [{ value: 'toyota', translations: { ru: 'Toyota' } }],
    } as CategoryAttrDto;

    const integerWithOptions = {
      code: 'rooms',
      type: 'integer',
      title: { ru: 'Комнаты' },
      options: [{ value: '1', translations: { ru: '1 комната' } }],
    } as any as CategoryAttrDto;

    expect(getCharacteristicOptions(selectAttr).length).toBe(1);
    expect(hasCharacteristicOptions(selectAttr)).toBe(true);

    expect(getCharacteristicOptions(integerWithOptions).length).toBe(1);
    expect(hasCharacteristicOptions(integerWithOptions)).toBe(true);
  });

  it('does not crash when select attribute has missing options at runtime', () => {
    const brokenSelect = {
      code: 'brand',
      type: 'select',
      title: { ru: 'Марка' },
      options: undefined,
    } as any as CategoryAttrDto;

    expect(getCharacteristicOptions(brokenSelect)).toEqual([]);
    expect(hasCharacteristicOptions(brokenSelect)).toBe(false);
  });

  it('keeps runtime options without translations using value fallback', () => {
    const integerWithValueOnlyOptions = {
      code: 'rooms',
      type: 'integer',
      title: { ru: 'Комнаты' },
      options: [{ value: '1' }],
    } as any as CategoryAttrDto;

    expect(getCharacteristicOptions(integerWithValueOnlyOptions)).toEqual([{ value: '1', translations: {} }]);
    expect(
      resolveCharacteristicValueText({
        attr: integerWithValueOnlyOptions,
        value: '1',
        lang: 'ru',
        yesLabel: 'Да',
        noLabel: 'Нет',
      }),
    ).toBe('1');
  });

  it('maps option values to translated text, including integer+options runtime case', () => {
    const selectAttr = {
      code: 'brand',
      type: 'select',
      title: { ru: 'Марка' },
      options: [{ value: 'toyota', translations: { ru: 'Toyota' } }],
    } as CategoryAttrDto;

    const integerWithOptions = {
      code: 'rooms',
      type: 'integer',
      title: { ru: 'Комнаты' },
      options: [{ value: '2', translations: { ru: '2 комнаты' } }],
    } as any as CategoryAttrDto;

    expect(
      resolveCharacteristicValueText({
        attr: selectAttr,
        value: 'toyota',
        lang: 'ru',
        yesLabel: 'Да',
        noLabel: 'Нет',
      }),
    ).toBe('Toyota');

    expect(
      resolveCharacteristicValueText({
        attr: integerWithOptions,
        value: '2',
        lang: 'ru',
        yesLabel: 'Да',
        noLabel: 'Нет',
      }),
    ).toBe('2 комнаты');
  });

  it('checks missing required values by type', () => {
    const requiredText = { code: 'brand', type: 'text', title: { ru: 'Марка' }, is_required: true } as CategoryAttrDto;
    const requiredMulti = {
      code: 'features',
      type: 'multiselect',
      title: { ru: 'Фичи' },
      is_required: true,
      options: [{ value: 'nfc', translations: { ru: 'NFC' } }],
    } as CategoryAttrDto;
    const requiredBool = { code: 'used', type: 'bool', title: { ru: 'Б/у' }, is_required: true } as CategoryAttrDto;

    expect(isMissingRequiredCharacteristicValue(requiredText, '')).toBe(true);
    expect(isMissingRequiredCharacteristicValue(requiredText, 'Toyota')).toBe(false);

    expect(isMissingRequiredCharacteristicValue(requiredMulti, [])).toBe(true);
    expect(isMissingRequiredCharacteristicValue(requiredMulti, ['nfc'])).toBe(false);

    expect(isMissingRequiredCharacteristicValue(requiredBool, undefined)).toBe(true);
    expect(isMissingRequiredCharacteristicValue(requiredBool, true)).toBe(false);
  });
});
