import {
  buildListingPriceModeLabel,
  buildListingPriceTone,
  buildListingPriceToneColorToken,
} from '@/domain/listingDisplay';

describe('buildListingPriceTone', () => {
  it('prioritizes highlight over mode-specific tones', () => {
    expect(buildListingPriceTone({ kind: 'free', isHighlighted: true })).toBe('highlight');
  });

  it.each([
    [{ kind: 'free', isHighlighted: false }, 'free'],
    [{ kind: 'exchange', isHighlighted: false }, 'exchange'],
    [{ kind: 'negotiable', isHighlighted: false }, 'negotiable'],
    [{ kind: 'fixed', isHighlighted: false }, 'default'],
    [{ kind: 'missing', isHighlighted: false }, 'default'],
  ] as const)('maps %o to %s', (input, expected) => {
    expect(buildListingPriceTone(input)).toBe(expected);
  });
});

describe('buildListingPriceModeLabel', () => {
  it.each([
    ['free', 'Бесплатно'],
    ['exchange', 'Обмен'],
    ['negotiable', 'Договорная'],
    ['fixed', null],
    ['missing', null],
  ] as const)('maps %s to %s', (kind, expected) => {
    expect(buildListingPriceModeLabel(kind)).toBe(expected);
  });
});

describe('buildListingPriceToneColorToken', () => {
  it.each([
    ['highlight', 'promotionStatusCaution'],
    ['free', 'figmaSystemSuccess'],
    ['exchange', 'advertisementHeaderTitle'],
    ['negotiable', 'foregroundSubdued'],
    ['default', 'foregroundRegular'],
  ] as const)('maps %s to %s', (tone, expected) => {
    expect(buildListingPriceToneColorToken(tone)).toBe(expected);
  });
});

