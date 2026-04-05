import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import axios from 'axios';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { Alert, Linking } from 'react-native';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import { navigateToNestedChatDialog } from '@/navigation/navigateToNestedChatDialog';
import { chatsApi } from '@/api/chats';
import { getHttpErrorDto, joinHttpErrorMessage } from '@/api/http/httpError';

import type { DetailsViewModel } from '../Details.types';

type ShareListing = (args: { title: string; url: string }) => void | Promise<void>;

type Params = {
  navigation: NativeStackNavigationProp<AppStackParamList, 'Details'>;
  itemId: string;
  vm: DetailsViewModel;
  sellerPhone: string | undefined;
  shareListing: ShareListing;
  toggleAllCharacteristics: () => void;
  /** Уже есть чат по объявлению — «Написать» открывает диалог без createChat. */
  existingChatId?: string | null;
};

export function useDetailsListingHandlers({
  navigation,
  itemId,
  vm,
  sellerPhone,
  shareListing,
  toggleAllCharacteristics,
  existingChatId = null,
}: Params) {
  const { i18n } = useLingui();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  }, [navigation]);

  const onPressShare = useCallback(() => {
    void shareListing({
      title: vm.title,
      url: `https://satib.uz/listing/${vm.id}`,
    });
  }, [shareListing, vm.id, vm.title]);

  const onPressCall = useCallback(() => {
    const phone = (sellerPhone ?? '').trim();
    if (!phone) {
      Alert.alert(
        i18n._(t`Телефон недоступен`),
        i18n._(t`В ответе бэкенда нет номера телефона продавца.`)
      );
      return;
    }
    void Linking.openURL(`tel:${phone}`);
  }, [i18n, sellerPhone]);

  const chatDialogTitle = (vm.title ?? '').trim() || vm.seller.name;

  const onPressChat = useCallback(() => {
    const existing = (existingChatId ?? '').trim();
    if (existing) {
      navigateToNestedChatDialog(navigation, {
        chatId: existing,
        title: chatDialogTitle,
        listingId: itemId,
      });
      return;
    }
    void chatsApi
      .createChat(itemId)
      .then((resp) => {
        const chatId = String(resp.chatId ?? resp.id ?? '').trim();
        if (!chatId) {
          Alert.alert(
            i18n._(t`Ошибка`),
            i18n._(t`Не удалось открыть чат. Попробуйте ещё раз.`)
          );
          return;
        }
        navigateToNestedChatDialog(navigation, {
          chatId,
          title: chatDialogTitle,
          listingId: itemId,
        });
      })
      .catch((err: unknown) => {
        let message = i18n._(t`Не удалось открыть чат. Попробуйте ещё раз.`);
        if (axios.isAxiosError(err)) {
          const fromDto = joinHttpErrorMessage(getHttpErrorDto(err)?.message);
          if (fromDto) message = fromDto;
        }
        Alert.alert(i18n._(t`Ошибка`), message);
      });
  }, [chatDialogTitle, existingChatId, i18n, itemId, navigation]);

  const onPressOpenMap = useCallback(() => {
    const hasCoords =
      Number.isFinite(vm.latitude) &&
      Number.isFinite(vm.longitude) &&
      !(vm.latitude === 0 && vm.longitude === 0);
    if (!hasCoords) {
      Alert.alert(
        i18n._(t`Карта недоступна`),
        i18n._(t`Для объявления не указано расположение на карте.`)
      );
      return;
    }
    const initialAddress = [vm.locationTitle, vm.locationSubtitle].filter(Boolean).join(', ');
    navigation.navigate(APP_ROUTER.Home, {
      screen: APP_ROUTER.CategoryFiltersMapPicker,
      params: {
        source: 'yandex',
        initialLat: vm.latitude,
        initialLng: vm.longitude,
        initialAddress: initialAddress.length > 0 ? initialAddress : undefined,
        browseOnly: true,
        browseReturnItemId: vm.id,
        browseReturnTitle: vm.title,
        hideCoordinateFields: true,
      },
    });
  }, [i18n, navigation, vm.id, vm.latitude, vm.longitude, vm.locationSubtitle, vm.locationTitle, vm.title]);

  const onPressSeller = useCallback(() => {
    Alert.alert(
      i18n._(t`Профиль продавца`),
      i18n._(t`Переход на страницу продавца будет подключен отдельным экраном.`)
    );
  }, [i18n]);

  const onPressSellerReviews = useCallback(() => {
    navigation.navigate(APP_ROUTER.Profile, {
      screen: APP_ROUTER.Reviews,
      params: {
        mode: 'seller',
        sellerId: vm.seller.id,
        sellerName: vm.seller.name,
        adId: itemId,
        adTitle: vm.title,
      },
    } as never);
  }, [itemId, navigation, vm.seller.id, vm.seller.name, vm.title]);

  const onPressLeaveReview = useCallback(() => {
    navigation.navigate(APP_ROUTER.Profile, {
      screen: APP_ROUTER.Reviews,
      params: {
        mode: 'seller',
        sellerId: vm.seller.id,
        sellerName: vm.seller.name,
        adId: itemId,
        adTitle: vm.title,
        openCreateReview: true,
      },
    } as never);
  }, [itemId, navigation, vm.seller.id, vm.seller.name, vm.title]);

  const onPressSimilarItem = useCallback(
    (id: string) => {
      navigation.push(APP_ROUTER.Details, { itemId: id });
    },
    [navigation]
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
