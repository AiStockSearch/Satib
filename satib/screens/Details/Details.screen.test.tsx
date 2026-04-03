import React from 'react';

import { DetailsView } from './Details.screen';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('@/wrapper/AppHeader', () => {
  const React = require('react');
  const { View, Pressable } = require('react-native');
  return {
    AppHeader: ({
      rightActions = [],
    }: {
      rightActions?: Array<{ key: string; testID?: string; onPress: () => void }>;
    }) => (
      <View>
        {rightActions.map((a: { key: string; testID?: string; onPress: () => void }) => (
          <Pressable key={a.key} testID={a.testID} onPress={a.onPress} accessibilityLabel={a.key} />
        ))}
      </View>
    ),
  };
});

jest.mock('@/components/Organisms/LegalFooter', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LegalFooter: () => <View testID='legal-footer-mock' />,
  };
});

import type { DetailsViewModel } from './Details.types';

const overlayCopy = {
  emptyTitle: 'e',
  emptySubtitle: 'es',
  initialLoadingTitle: 'l',
  initialLoadingSubtitle: 'ls',
};

const listingChrome = {
  shareAccessibilityLabel: 'Share',
  addFavoriteAccessibilityLabel: 'Add to favorites',
  removeFavoriteAccessibilityLabel: 'Remove from favorites',
  questionTitle: 'Ask seller',
  similarTitle: 'Similar listings',
};

const minimalVm: DetailsViewModel = {
  id: 't1',
  title: 'Test',
  priceText: '0',
  statusTags: [],
  locationTitle: 'Loc',
  locationSubtitle: 'Sub',
  latitude: 0,
  longitude: 0,
  description: 'd',
  characteristics: [],
  seller: {
    id: 's1',
    avatarUri: undefined,
    name: 'Seller',
    ratingText: '5',
    reviewsText: '1',
    reviewsUrl: 'https://example.com',
    lastSeenText: 'x',
    replySpeedText: 'y',
  },
  quickQuestions: [],
  listingMeta: { listingNumber: '1', publishedAt: new Date().toISOString(), views: 1 },
  similarItems: [],
  images: [{ id: 'i1', uri: 'https://example.com/x.png' }],
};

function renderDetails(ui: React.ReactElement) {
  return renderWithRestyle(ui);
}

describe('DetailsView', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    // `ListingDetailsHeroSection` probes image URLs via fetch(HEAD/GET).
    // In Jest we block unexpected network, so provide a local stub.
    globalThis.fetch = jest.fn().mockResolvedValue(({
      ok: true,
      status: 200,
      headers: { get: () => 'image/png' },
    } as unknown as Response)) as unknown as typeof fetch;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('renders without theme context error', () => {
    const { getByTestId } = renderDetails(
      <DetailsView
        isFavorite={false}
        vm={minimalVm}
        listingChrome={listingChrome}
        detailsOverlayMode='none'
        detailsOverlayCopy={overlayCopy}
        onDetailsOverlayRetry={() => undefined}
        locationAddressLine='Loc'
        hasListingCoordinates
        activeImageIndex={0}
        isDescriptionExpanded={false}
        isAllCharacteristicsExpanded={false}
        onPressBack={() => undefined}
        onPressShare={() => undefined}
        onPressFavorite={() => undefined}
        onPressCall={() => undefined}
        onPressChat={() => undefined}
        onPressOpenMap={() => undefined}
        onPressSeller={() => undefined}
        onPressSellerReviews={() => undefined}
        onToggleDescription={() => undefined}
        onPressAllCharacteristics={() => undefined}
        onPressReport={() => undefined}
        onPressSimilarItem={() => undefined}
        onSubmitQuestion={() => undefined}
        onActiveImageChange={() => undefined}
      />
    );
    expect(getByTestId('details-share-button')).toBeTruthy();
  });
});
