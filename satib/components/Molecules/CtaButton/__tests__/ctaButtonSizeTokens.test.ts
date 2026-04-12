import { ms, s, vs } from '@/utils/scale';

import { getCtaButtonSizeTokens } from '../ctaButtonSizeTokens';

describe('getCtaButtonSizeTokens', () => {
  it.each([
    ['s', vs(34), s(16), ms(5), s(8), s(20)] as const,
    ['m', vs(40), s(20), ms(8), s(10), s(20)] as const,
    ['l', vs(48), s(20), ms(12), s(10), s(20)] as const,
    ['xl', vs(75), s(10), ms(14), s(10), s(34)] as const,
  ])('maps size %s to scaled layout tokens', (size, height, paddingHorizontal, borderRadius, contentGap, sideSlot) => {
    const t = getCtaButtonSizeTokens(size);
    expect(t.height).toBe(height);
    expect(t.paddingHorizontal).toBe(paddingHorizontal);
    expect(t.borderRadius).toBe(borderRadius);
    expect(t.contentGap).toBe(contentGap);
    expect(t.sideSlot).toBe(sideSlot);
    expect(t.labelVariant).toBe('button');
    expect(t.labelWeight).toBe('semibold');
    expect(t.spinnerSize).toBe('small');
  });
});
