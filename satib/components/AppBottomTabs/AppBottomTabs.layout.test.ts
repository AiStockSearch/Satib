import { s } from '@/utils/scale';

import { computeFloatingCtaLeft } from './AppBottomTabs.layout';

describe('computeFloatingCtaLeft', () => {
  it('совпадает с формулой (ширина − кнопка − поля контейнера) / 2', () => {
    const w = 390;
    expect(computeFloatingCtaLeft(w)).toBe((w - s(44) - 40) / 2);
  });
});
