import { resolveEffectiveDynamicSchema } from '../resolveEffectiveDynamicSchema';

describe('resolveEffectiveDynamicSchema', () => {
  it('uses fallback fields when backend schema is empty', () => {
    const out = resolveEffectiveDynamicSchema({
      leafCategoryId: 'real-estate',
      backendFields: [],
    });

    expect(out.some((field) => field.key === 'rooms')).toBe(true);
  });

  it('uses fallback by category title when leaf id is uuid-like', () => {
    const out = resolveEffectiveDynamicSchema({
      leafCategoryId: 'cb2eaf39-1f0d-4fcb-a5ea-863652e1dd99',
      categoryPathTitles: ['Недвижимость'],
      backendFields: [],
    });

    expect(out.some((field) => field.key === 'rooms')).toBe(true);
  });
});
