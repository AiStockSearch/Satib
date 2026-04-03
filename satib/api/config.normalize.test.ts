import { normalizeSatibApiLocale, normalizeSatibApiMarket } from '@/api/config';

describe('normalizeSatibApiLocale', () => {
  it('приводит к нижнему регистру и отрезает регион', () => {
    expect(normalizeSatibApiLocale('RU')).toBe('ru');
    expect(normalizeSatibApiLocale('en-US')).toBe('en');
  });

  it('fallback ru', () => {
    expect(normalizeSatibApiLocale('')).toBe('ru');
    expect(normalizeSatibApiLocale(undefined)).toBe('ru');
  });
});

describe('normalizeSatibApiMarket', () => {
  it('нижний регистр', () => {
    expect(normalizeSatibApiMarket('UZ')).toBe('uz');
    expect(normalizeSatibApiMarket('KZ')).toBe('kz');
  });
});
