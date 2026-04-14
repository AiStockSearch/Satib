import { buildListingAddressDisplay } from '@/domain/listingDisplay';

describe('buildListingAddressDisplay', () => {
  it('prefers normalized addressRaw over all other fields', () => {
    const output = buildListingAddressDisplay({
      addressRaw: '  Ташкент   ,   Юнусабад  ',
      address: 'Ташкент, Чиланзар',
      city: 'Ташкент',
      region: 'Алмазар',
    });

    expect(output).toEqual({
      text: 'Ташкент, Юнусабад',
      isFallback: false,
      partsUsed: ['addressRaw'],
    });
  });

  it('falls back to normalized address when addressRaw is empty', () => {
    const output = buildListingAddressDisplay({
      addressRaw: '   ',
      address: '  Ташкент   ,   Чиланзар ',
      city: 'Ташкент',
      region: 'Алмазар',
    });

    expect(output).toEqual({
      text: 'Ташкент, Чиланзар',
      isFallback: false,
      partsUsed: ['address'],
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
    [{ city: 'Ташкент', region: 'Алмазар' }, 'Ташкент, Алмазар'],
    [{ city: 'Ташкент', region: '' }, 'Ташкент'],
    [{ city: '', region: 'Алмазар' }, 'Алмазар'],
    [{ city: '  Наманган ', region: '  Узбекистан   ' }, 'Наманган, Узбекистан'],
  ] as const)('builds city+region fallback for %o', (input, expectedText) => {
    const output = buildListingAddressDisplay(input);

    expect(output).toEqual({
      text: expectedText,
      isFallback: true,
      partsUsed: ['cityRegion'],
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
