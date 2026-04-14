import { buildListingPriceTone } from '@/domain/listingDisplay';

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

