import React from 'react';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { DetailsView } from '../Details.screen';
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

import type { DetailsViewModel } from '../Details.types';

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
  existingChatSectionTitle: 'Chat with seller',
  openExistingChatLabel: 'Open chat',
  similarTitle: 'Similar listings',
};

const listingDetailsUiCopy = {
  editSectionLabel: 'Edit',
  mainCallLabel: 'Call',
  mainChatLabel: 'Message',
  locationSectionTitle: 'Location',
  locationAddressPlaceholder: 'No address',
  locationHintNoAddressButCoords: 'Hint coords',
  locationHintDefault: 'Hint default',
  locationOpenMap: 'Open map',
  locationMapUnavailable: 'Map unavailable',
  descriptionSectionTitle: 'Description',
  descriptionEmpty: 'No description.',
  descriptionExpand: 'Read more',
  descriptionCollapse: 'Collapse',
  descriptionImagePreviewCloseLabel: 'Close',
  descriptionImageOpenPreviewA11yLabel: 'Open image fullscreen',
  characteristicsSectionTitle: 'Specs',
  characteristicsShowAll: 'All specs',
  characteristicsCollapse: 'Collapse specs',
  sellerSectionTitle: 'Seller',
  sellerRatingMissing: 'No rating',
  sellerReviewsDefault: 'Seller reviews',
  sellerLastSeenMissing: 'Activity unknown',
  sellerReplyMissing: 'Reply speed unknown',
  heroNoMedia: 'No media',
  askInputPlaceholder: 'Hi!',
  askExistingChatEmptyPreview: 'No messages yet',
  askChatYouShortLabel: 'You',
  askChatSellerShortLabel: 'Seller',
  askChatBuyerShortLabel: 'Buyer',
  askChatOutgoingReadStatus: 'Read',
  askChatOutgoingSentStatus: 'Sent',
  askChatIncomingUnreadStatus: 'Unread',
  askChatIncomingReadStatus: 'Read',
  askLeaveReviewLabel: 'Leave review',
  similarEmptyMessage: 'No similar listings.',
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
  return renderWithRestyle(<LinguiProvider>{ui}</LinguiProvider>);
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
        listingDetailsUiCopy={listingDetailsUiCopy}
        listingMetaLine='No. 1 • today • 1 view'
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
        descriptionImagePreviewUri={null}
        onCloseDescriptionImagePreview={() => undefined}
        onPressDescriptionImage={() => undefined}
        onPressAllCharacteristics={() => undefined}
        onPressLeaveReview={() => undefined}
        onPressSimilarItem={() => undefined}
        onSubmitQuestion={() => undefined}
        onActiveImageChange={() => undefined}
        existingChatPreview={null}
        onPressOpenExistingChat={() => undefined}
      />
    );
    expect(getByTestId('details-share-button')).toBeTruthy();
  });

  it('shows hero page indicator when listing has multiple images', () => {
    const vmWithManyImages: DetailsViewModel = {
      ...minimalVm,
      images: [
        { id: 'i1', uri: 'https://example.com/1.png' },
        { id: 'i2', uri: 'https://example.com/2.png' },
      ],
    };

    const { getByTestId } = renderDetails(
      <DetailsView
        isFavorite={false}
        vm={vmWithManyImages}
        listingChrome={listingChrome}
        listingDetailsUiCopy={listingDetailsUiCopy}
        listingMetaLine='No. 1 • today • 1 view'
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
        descriptionImagePreviewUri={null}
        onCloseDescriptionImagePreview={() => undefined}
        onPressDescriptionImage={() => undefined}
        onPressAllCharacteristics={() => undefined}
        onPressLeaveReview={() => undefined}
        onPressSimilarItem={() => undefined}
        onSubmitQuestion={() => undefined}
        onActiveImageChange={() => undefined}
        existingChatPreview={null}
        onPressOpenExistingChat={() => undefined}
      />
    );

    expect(getByTestId('listing-hero-dots')).toBeTruthy();
    expect(getByTestId('listing-hero-dot-0')).toBeTruthy();
    expect(getByTestId('listing-hero-dot-1')).toBeTruthy();
  });
});

