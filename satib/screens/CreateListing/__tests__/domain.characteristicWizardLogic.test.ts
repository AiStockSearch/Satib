import type { CategoryAttrDto } from '@/api/categories/categoriesApi';

import { createCharacteristicWizardLogic } from '../domain/characteristicWizardLogic';

describe('characteristicWizardLogic', () => {
  const schema = [
    {
      code: 'brand',
      type: 'select',
      title: { ru: 'Марка' },
      is_required: true,
      options: [{ value: 'toyota', translations: { ru: 'Toyota' } }],
      order: 1,
    },
    {
      code: 'used',
      type: 'bool',
      title: { ru: 'Б/У' },
      is_required: true,
      order: 2,
    },
    {
      code: 'description',
      type: 'text',
      title: { ru: 'Описание' },
      order: 3,
    },
  ] as CategoryAttrDto[];

  const copy = {
    yesLabel: 'Да',
    noLabel: 'Нет',
    requiredFieldErrorText: 'Обязательное поле',
  };

  it('builds rows and marks required errors', () => {
    const logic = createCharacteristicWizardLogic({
      schema,
      characteristics: {
        brand: '',
        used: true,
      },
      lang: 'ru',
      copy,
    });

    const rows = logic.getRows();
    expect(rows[0]).toMatchObject({
      code: 'brand',
      label: 'Марка *',
      status: 'error',
      errorText: 'Обязательное поле',
    });
    expect(rows[1]).toMatchObject({
      code: 'used',
      valueText: 'Да',
      status: 'default',
    });
  });

  it('normalizes selection payload by attribute type', () => {
    const logic = createCharacteristicWizardLogic({
      schema,
      characteristics: {},
      lang: 'ru',
      copy,
    });

    const boolAttr = logic.getActiveAttr('used');
    const selectAttr = logic.getActiveAttr('brand');

    expect(logic.normalizeSelection(boolAttr, { selectedIds: ['true'], query: '' })).toBe(true);
    expect(logic.normalizeSelection(boolAttr, { selectedIds: ['false'], query: '' })).toBe(false);
    expect(logic.normalizeSelection(selectAttr, { selectedIds: ['toyota'], query: '' })).toBe('toyota');
  });

  it('returns modal visibility state based on attribute type', () => {
    const logic = createCharacteristicWizardLogic({
      schema,
      characteristics: {},
      lang: 'ru',
      copy,
    });

    const boolAttr = logic.getActiveAttr('used');
    const textAttr = logic.getActiveAttr('description');

    const boolState = logic.getModalState(boolAttr, logic.getModalItems(boolAttr));
    const textState = logic.getModalState(textAttr, logic.getModalItems(textAttr));

    expect(boolState).toEqual({ isSearchableListVisible: true, isTextModalVisible: false });
    expect(textState).toEqual({ isSearchableListVisible: false, isTextModalVisible: false });
  });

  it('marks text and free-text select rows for inline editing', () => {
    const logic = createCharacteristicWizardLogic({
      schema,
      characteristics: { description: '', brand: 'x' },
      lang: 'ru',
      copy,
    });
    const rows = logic.getRows();
    const descRow = rows.find((r) => r.code === 'description');
    const brandRow = rows.find((r) => r.code === 'brand');
    expect(descRow?.inlineEdit).toBe('text');
    expect(descRow?.placeholder).toBe('Описание');
    expect(brandRow?.inlineEdit).toBeUndefined();
  });

  it('marks integer without options for inline numeric editing', () => {
    const engineSchema = [
      {
        code: 'engine_volume',
        type: 'decimal',
        title: { ru: 'Объём, л' },
        order: 1,
      },
    ] as CategoryAttrDto[];

    const logic = createCharacteristicWizardLogic({
      schema: engineSchema,
      characteristics: {},
      lang: 'ru',
      copy,
    });
    const row = logic.getRows()[0];
    expect(row?.code).toBe('engine_volume');
    expect(row?.inlineEdit).toBe('decimal');
  });

  it('does not open empty modal for malformed multiselect without options', () => {
    const malformedSchema = [
      {
        code: 'features',
        type: 'multiselect',
        title: { ru: 'Фичи' },
        options: undefined,
      },
    ] as any as CategoryAttrDto[];

    const logic = createCharacteristicWizardLogic({
      schema: malformedSchema,
      characteristics: {},
      lang: 'ru',
      copy,
    });

    const attr = logic.getActiveAttr('features');
    const modalItems = logic.getModalItems(attr);
    const state = logic.getModalState(attr, modalItems);

    expect(modalItems).toEqual([]);
    expect(state).toEqual({ isSearchableListVisible: false, isTextModalVisible: false });
  });
});
