import { useCallback } from 'react';
import axios from 'axios';
import { Linking } from 'react-native';

import { SATIB_LISTING_WEB_BASE_URL } from '@/constants/links';
import { chatsApi } from '@/api/chats';
import { getHttpErrorDto, joinHttpErrorMessage } from '@/api/http/httpError';
import { uiLogInfo, uiLogWarn } from '@/core/logger';

import type { DetailsViewModel } from '../Details.types';

type ShareListing = (args: { title: string; url: string }) => void | Promise<void>;

type Params = {
  itemId: string;
  vm: DetailsViewModel;
  sellerPhone: string | undefined;
  shareListing: ShareListing;
  toggleAllCharacteristics: () => void;
  /** Уже есть чат по объявлению — «Написать» открывает диалог без createChat. */
  existingChatId?: string | null;
  copy: {
    phoneUnavailableTitle: string;
    phoneUnavailableMessage: string;
    chatOpenErrorTitle: string;
    chatOpenErrorMessage: string;
    chatMissingIdMessage: string;
    mapUnavailableTitle: string;
    mapUnavailableMessage: string;
  };
  onGoBack: () => void;
  onOpenSimilarItem: (id: string) => void;
  onOpenChatDialog: (args: { chatId: string; title: string; listingId: string }) => void;
  onOpenMapPreview: (args: {
    lat: number;
    lng: number;
    address: string;
    priceLabel?: string;
    itemId: string;
    title: string;
  }) => void;
  onOpenSellerReviews: (args: { sellerId: string; sellerName: string; adId: string; adTitle: string }) => void;
  onOpenLeaveReview: (args: { sellerId: string; sellerName: string; adId: string; adTitle: string }) => void;
  onPressSeller: () => void;
  onShowAlert: (title: string, message: string) => void;
};

export function useDetailsListingHandlers({
  itemId,
  vm,
  sellerPhone,
  shareListing,
  toggleAllCharacteristics,
  existingChatId = null,
  copy,
  onGoBack,
  onOpenSimilarItem,
  onOpenChatDialog,
  onOpenMapPreview,
  onOpenSellerReviews,
  onOpenLeaveReview,
  onPressSeller,
  onShowAlert,
}: Params) {
  const onPressBack = useCallback(() => {
    onGoBack();
  }, [onGoBack]);

  const onPressShare = useCallback(() => {
    void shareListing({
      title: vm.title,
      url: `${SATIB_LISTING_WEB_BASE_URL}/${vm.id}`,
    });
  }, [shareListing, vm.id, vm.title]);

  const onPressCall = useCallback(() => {
    const phone = (sellerPhone ?? '').trim();
    if (!phone) {
      onShowAlert(copy.phoneUnavailableTitle, copy.phoneUnavailableMessage);
      return;
    }
    const dialUrl = `tel:${phone}`;
    void Linking.canOpenURL(dialUrl)
      .then((supported) => {
        if (!supported) {
          onShowAlert(copy.phoneUnavailableTitle, copy.phoneUnavailableMessage);
          return;
        }
        return Linking.openURL(dialUrl);
      })
      .catch(() => {
        onShowAlert(copy.phoneUnavailableTitle, phone ?? '');
      });
  }, [copy.phoneUnavailableMessage, copy.phoneUnavailableTitle, onShowAlert, sellerPhone]);

  const chatDialogTitle = (vm.title ?? '').trim() || vm.seller.name;

  const onPressChat = useCallback(() => {
    const existing = (existingChatId ?? '').trim();
    if (existing) {
      onOpenChatDialog({ chatId: existing, title: chatDialogTitle, listingId: itemId });
      return;
    }
    void chatsApi
      .createChat(itemId)
      .then((resp) => {
        const chatId = String(resp.chatId ?? resp.id ?? '').trim();
        if (!chatId) {
          onShowAlert(copy.chatOpenErrorTitle, copy.chatMissingIdMessage);
          return;
        }
        onOpenChatDialog({ chatId, title: chatDialogTitle, listingId: itemId });
      })
      .catch((err: unknown) => {
        let message = copy.chatOpenErrorMessage;
        if (axios.isAxiosError(err)) {
          const fromDto = joinHttpErrorMessage(getHttpErrorDto(err)?.message);
          if (fromDto) message = fromDto;
        }
        onShowAlert(copy.chatOpenErrorTitle, message);
      });
  }, [
    chatDialogTitle,
    copy.chatMissingIdMessage,
    copy.chatOpenErrorMessage,
    copy.chatOpenErrorTitle,
    existingChatId,
    itemId,
    onOpenChatDialog,
    onShowAlert,
  ]);

  const onPressOpenMap = useCallback(() => {
    uiLogInfo('details.open_map.tap', {
      itemId: vm.id,
      hasLat: Number.isFinite(vm.latitude),
      hasLng: Number.isFinite(vm.longitude),
    });
    const hasCoords =
      Number.isFinite(vm.latitude) &&
      Number.isFinite(vm.longitude) &&
      !(vm.latitude === 0 && vm.longitude === 0);
    if (!hasCoords) {
      uiLogWarn('details.open_map.blocked_missing_coordinates', {
        itemId: vm.id,
        latitude: vm.latitude,
        longitude: vm.longitude,
      });
      onShowAlert(copy.mapUnavailableTitle, copy.mapUnavailableMessage);
      return;
    }
    const titleAddress = String(vm.locationTitle ?? '').trim();
    const subtitleAddress = String(vm.locationSubtitle ?? '').trim();
    const displayAddress =
      titleAddress.length > 0
        ? titleAddress
        : subtitleAddress.length > 0
          ? subtitleAddress
          : '';
    onOpenMapPreview({
      lat: vm.latitude,
      lng: vm.longitude,
      address: displayAddress,
      priceLabel: String(vm.priceText ?? '').trim() || undefined,
      itemId: vm.id,
      title: vm.title,
    });
    uiLogInfo('details.open_map.navigate', {
      itemId: vm.id,
      addressLength: displayAddress.length,
      hasPriceLabel: Boolean(String(vm.priceText ?? '').trim()),
    });
  }, [
    copy.mapUnavailableMessage,
    copy.mapUnavailableTitle,
    onOpenMapPreview,
    onShowAlert,
    vm.id,
    vm.latitude,
    vm.locationSubtitle,
    vm.locationTitle,
    vm.longitude,
    vm.title,
  ]);

  const onPressSellerReviews = useCallback(() => {
    onOpenSellerReviews({
      sellerId: vm.seller.id,
      sellerName: vm.seller.name,
      adId: itemId,
      adTitle: vm.title,
    });
  }, [itemId, onOpenSellerReviews, vm.seller.id, vm.seller.name, vm.title]);

  const onPressLeaveReview = useCallback(() => {
    onOpenLeaveReview({
      sellerId: vm.seller.id,
      sellerName: vm.seller.name,
      adId: itemId,
      adTitle: vm.title,
    });
  }, [itemId, onOpenLeaveReview, vm.seller.id, vm.seller.name, vm.title]);

  const onPressSimilarItem = useCallback(
    (id: string) => {
      onOpenSimilarItem(id);
    },
    [onOpenSimilarItem]
  );

  return {
    onPressBack,
    onPressShare,
    onPressCall,
    onPressChat,
    onPressOpenMap,
    onPressSeller,
    onPressSellerReviews,
    onPressAllCharacteristics: toggleAllCharacteristics,
    onPressLeaveReview,
    onPressSimilarItem,
  };
}
