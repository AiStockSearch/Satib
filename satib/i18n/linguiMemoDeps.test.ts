import type { I18n } from '@lingui/core';

import { linguiMemoDeps } from './linguiMemoDeps';

describe('linguiMemoDeps', () => {
  it('returns the same i18n reference and current locale for memo deps', () => {
    const i18n = { locale: 'ru' } as unknown as I18n;
    expect(linguiMemoDeps(i18n)).toEqual([i18n, 'ru']);
  });
});
