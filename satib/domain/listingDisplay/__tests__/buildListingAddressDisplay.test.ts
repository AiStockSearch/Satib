import { buildListingAddressDisplay } from '@/domain/listingDisplay';

describe('buildListingAddressDisplay', () => {
  it('prefers normalized address over all other fields', () => {
    const output = buildListingAddressDisplay({
      addressRaw: '  Ташкент   ,   Юнусабад  ',
      address: 'Ташкент, Чиланзар',
      city: 'Ташкент',
      region: 'Алмазар',
    });

    expect(output).toEqual({
      text: 'Ташкент, Чиланзар',
      isFallback: false,
      partsUsed: ['address'],
    });
  });

  it('falls back to normalized addressRaw when address is empty', () => {
    const output = buildListingAddressDisplay({
      address: '   ',
      addressRaw: '  Ташкент   ,   Юнусабад ',
      city: 'Ташкент',
      region: 'Алмазар',
    });

    expect(output).toEqual({
      text: 'Ташкент, Юнусабад',
      isFallback: false,
      partsUsed: ['addressRaw'],
    });
  });

  it('normalizes comma spacing in address punctuation', () => {
    const output = buildListingAddressDisplay({
      addressRaw: ' Самарканд  ,Регистан ',
    });

    expect(output).toEqual({
      text: 'Самарканд, Регистан',
      isFallback: false,
      partsUsed: ['addressRaw'],
    });
  });

  it.each([
    [{ city: 'Ташкент', region: 'Алмазар' }, 'Ташкент'],
    [{ city: 'Ташкент', region: '' }, 'Ташкент'],
    [{ city: '', region: 'Алмазар' }, 'Алмазар'],
    [{ city: '  Наманган ', region: '  Узбекистан   ' }, 'Наманган'],
  ] as const)('builds city/region fallback for %o', (input, expectedText) => {
    const output = buildListingAddressDisplay(input);

    expect(output).toEqual({
      text: expectedText,
      isFallback: true,
      partsUsed: ['cityRegion'],
    });
  });

  it('uses locationLine when explicit address fields are missing', () => {
    const output = buildListingAddressDisplay({
      addressRaw: '',
      address: '',
      locationLine: '  Москва, Тверской район  ',
      city: 'Москва',
      region: 'KARAKALPAKSTAN',
    });

    expect(output).toEqual({
      text: 'Москва, Тверской район',
      isFallback: false,
      partsUsed: ['locationLine'],
    });
  });

  it('returns hard fallback when all address parts are missing', () => {
    const output = buildListingAddressDisplay({
      addressRaw: null,
      address: undefined,
      city: '   ',
      region: '',
    });

    expect(output).toEqual({
      text: 'Адрес не указан',
      isFallback: true,
      partsUsed: ['fallback'],
    });
  });
});
