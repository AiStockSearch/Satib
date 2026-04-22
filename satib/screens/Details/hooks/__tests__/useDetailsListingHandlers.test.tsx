import { renderHook } from '@testing-library/react-native';

import type { DetailsViewModel } from '../../Details.types';
import { useDetailsListingHandlers } from '../useDetailsListingHandlers';

function buildVm(overrides?: Partial<DetailsViewModel>): DetailsViewModel {
  return {
    id: 'ad-1',
    title: 'Listing title',
    priceText: '100',
    statusTags: [],
    locationTitle: 'Узбекистан, Ташкент, 5-й проезд Ниёзбек Йули, 29А',
    locationSubtitle: 'Ташкент',
    latitude: 41.323369,
    longitude: 69.290624,
    description: '',
    characteristics: [],
    seller: {
      id: 'seller-1',
      name: 'Seller',
      avatarUri: undefined,
      ratingText: '',
      reviewsText: '',
      reviewsUrl: undefined,
      lastSeenText: '',
      replySpeedText: '',
    },
    quickQuestions: [],
    listingMeta: { listingNumber: '1', publishedAt: '2026-01-01', views: 1 },
    similarItems: [],
    images: [],
    ...overrides,
  };
}

describe('useDetailsListingHandlers', () => {
  it('opens map preview with full address from locationTitle', () => {
    const onOpenMapPreview = jest.fn();
    const onShowAlert = jest.fn();
    const vm = buildVm();

    const { result } = renderHook(() =>
      useDetailsListingHandlers({
        itemId: vm.id,
        vm,
        sellerPhone: undefined,
        shareListing: () => undefined,
        toggleAllCharacteristics: () => undefined,
        existingChatId: null,
        copy: {
          phoneUnavailableTitle: 't',
          phoneUnavailableMessage: 'm',
          chatOpenErrorTitle: 't',
          chatOpenErrorMessage: 'm',
          chatMissingIdMessage: 'm',
          mapUnavailableTitle: 'map-title',
          mapUnavailableMessage: 'map-msg',
        },
        onGoBack: () => undefined,
        onOpenSimilarItem: () => undefined,
        onOpenChatDialog: () => undefined,
        onOpenMapPreview,
        onOpenSellerReviews: () => undefined,
        onOpenLeaveReview: () => undefined,
        onPressSeller: () => undefined,
        onShowAlert,
      })
    );

    result.current.onPressOpenMap();

    expect(onShowAlert).not.toHaveBeenCalled();
    expect(onOpenMapPreview).toHaveBeenCalledWith({
      lat: 41.323369,
      lng: 69.290624,
      address: vm.locationTitle,
      priceLabel: vm.priceText,
      itemId: vm.id,
      title: vm.title,
    });
  });

  it('shows unavailable alert when coordinates are invalid', () => {
    const onOpenMapPreview = jest.fn();
    const onShowAlert = jest.fn();
    const vm = buildVm({ latitude: 0, longitude: 0 });

    const { result } = renderHook(() =>
      useDetailsListingHandlers({
        itemId: vm.id,
        vm,
        sellerPhone: undefined,
        shareListing: () => undefined,
        toggleAllCharacteristics: () => undefined,
        existingChatId: null,
        copy: {
          phoneUnavailableTitle: 't',
          phoneUnavailableMessage: 'm',
          chatOpenErrorTitle: 't',
          chatOpenErrorMessage: 'm',
          chatMissingIdMessage: 'm',
          mapUnavailableTitle: 'map-title',
          mapUnavailableMessage: 'map-msg',
        },
        onGoBack: () => undefined,
        onOpenSimilarItem: () => undefined,
        onOpenChatDialog: () => undefined,
        onOpenMapPreview,
        onOpenSellerReviews: () => undefined,
        onOpenLeaveReview: () => undefined,
        onPressSeller: () => undefined,
        onShowAlert,
      })
    );

    result.current.onPressOpenMap();

    expect(onOpenMapPreview).not.toHaveBeenCalled();
    expect(onShowAlert).toHaveBeenCalledWith('map-title', 'map-msg');
  });
});

