import { resolveVisibleBlockKinds } from '@/screens/_shared/blockVisibilityPolicy';

type HomeKind =
  | 'subcategories'
  | 'accordion'
  | 'featured'
  | 'recommendations'
  | 'reels'
  | 'promoSlot';

type Flags = {
  accordionEnabled: boolean;
  featuredEnabled: boolean;
  reelsEnabled: boolean;
  promoSlotEnabled: boolean;
};

describe('resolveVisibleBlockKinds', () => {
  it('keeps always-visible kinds and filters disabled optional kinds', () => {
    const kinds: HomeKind[] = [
      'subcategories',
      'accordion',
      'featured',
      'recommendations',
      'reels',
      'promoSlot',
    ];

    const visible = resolveVisibleBlockKinds<HomeKind, Flags>(
      kinds,
      {
        accordionEnabled: false,
        featuredEnabled: true,
        reelsEnabled: false,
        promoSlotEnabled: false,
      },
      (kind, flags) => {
        if (kind === 'accordion') return flags.accordionEnabled;
        if (kind === 'featured') return flags.featuredEnabled;
        if (kind === 'reels') return flags.reelsEnabled;
        if (kind === 'promoSlot') return flags.promoSlotEnabled;
        return true;
      }
    );

    expect(visible).toEqual(['subcategories', 'featured', 'recommendations']);
  });
});
