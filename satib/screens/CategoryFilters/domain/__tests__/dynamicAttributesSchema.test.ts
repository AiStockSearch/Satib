import { normalizeDynamicFieldSchema } from '../dynamicAttributesSchema';

describe('normalizeDynamicFieldSchema', () => {
  it('normalizes select field and keeps stable key', () => {
    const out = normalizeDynamicFieldSchema({
      key: 'rooms',
      type: 'select',
      label: 'Комнат',
      options: [{ id: '1', label: '1' }],
    });

    expect(out).toEqual({
      key: 'rooms',
      type: 'select',
      label: 'Комнат',
      options: [{ id: '1', label: '1' }],
    });
  });
});
