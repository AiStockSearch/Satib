/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Alert } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import type { ScreenOverlayCopy, ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { ListingDetailsAskExistingChatPreview, ListingDetailsUiCopy } from '@/components/Organisms/ListingDetailsContent';
import type { DetailsListingChromeCopy, DetailsViewModel } from './Details.types';
import { DetailsView } from './Details.screen';

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

const overlayCopy: ScreenOverlayCopy = {
  emptyTitle: 'Ничего не найдено',
  emptySubtitle: 'Попробуйте обновить страницу или вернуться назад.',
  initialLoadingTitle: 'Загрузка...',
  initialLoadingSubtitle: 'Получаем данные объявления',
  errorTitle: 'Не удалось загрузить',
  errorSubtitle: 'Проверьте интернет и попробуйте снова.',
  emptyActionTestID: 'details-empty-retry',
  errorActionTestID: 'details-error-retry',
};

const listingChrome: DetailsListingChromeCopy = {
  shareAccessibilityLabel: 'Поделиться',
  addFavoriteAccessibilityLabel: 'Добавить в избранное',
  removeFavoriteAccessibilityLabel: 'Удалить из избранного',
  questionTitle: 'Спросить продавца',
  existingChatSectionTitle: 'Переписка с продавцом',
  openExistingChatLabel: 'Открыть чат',
  similarTitle: 'Похожие объявления',
};

const listingDetailsUiCopy: ListingDetailsUiCopy = {
  editSectionLabel: 'Редактировать',
  mainCallLabel: 'Позвонить',
  mainChatLabel: 'Написать',
  locationSectionTitle: 'Местоположение',
  locationAddressPlaceholder: 'Адрес не указан',
  locationHintNoAddressButCoords: 'Адрес не указан, но есть координаты',
  locationHintDefault: 'Откройте карту, чтобы посмотреть точку',
  locationOpenMap: 'Открыть карту',
  locationMapUnavailable: 'Карта недоступна',
  descriptionSectionTitle: 'Описание',
  descriptionEmpty: 'Описание отсутствует',
  descriptionExpand: 'Показать полностью',
  descriptionCollapse: 'Свернуть',
  descriptionImagePreviewCloseLabel: 'Закрыть',
  descriptionImageOpenPreviewA11yLabel: 'Открыть изображение из описания',
  characteristicsSectionTitle: 'Характеристики',
  characteristicsShowAll: 'Показать все',
  characteristicsCollapse: 'Свернуть',
  sellerSectionTitle: 'Продавец',
  sellerRatingMissing: 'Рейтинг не указан',
  sellerReviewsDefault: 'Отзывы',
  sellerLastSeenMissing: 'Был(а) давно',
  sellerReplyMissing: 'Отвечает не быстро',
  heroNoMedia: 'Нет фото',
  askInputPlaceholder: 'Задайте вопрос продавцу…',
  askLeaveReviewLabel: 'Оставить отзыв',
  askExistingChatEmptyPreview: 'История переписки пока пуста',
  askChatYouShortLabel: 'Вы',
  askChatSellerShortLabel: 'Продавец',
  askChatBuyerShortLabel: 'Покупатель',
  askChatOutgoingReadStatus: 'Прочитано',
  askChatOutgoingSentStatus: 'Отправлено',
  askChatIncomingUnreadStatus: 'Не прочитано',
  askChatIncomingReadStatus: 'Прочитано',
  similarEmptyMessage: 'Похожих объявлений пока нет',
};

function mkVm(params: Partial<DetailsViewModel> = {}): DetailsViewModel {
  return {
    id: params.id ?? 'ad-1',
    title: params.title ?? 'Продам велосипед',
    priceText: params.priceText ?? '1 200 000 сум',
    statusTags: params.statusTags ?? ['Срочноe'],
    locationTitle: params.locationTitle ?? 'Ташкент',
    locationSubtitle: params.locationSubtitle ?? 'Чиланзар',
    latitude: params.latitude ?? 41.3111,
    longitude: params.longitude ?? 69.2797,
    description:
      params.description ??
      'Надёжный велосипед, в хорошем состоянии. Подходит для города. Возможен торг при осмотре.',
    characteristics:
      params.characteristics ??
      [
        { id: 'c1', label: 'Состояние', value: 'Б/у' },
        { id: 'c2', label: 'Размер', value: 'M' },
        { id: 'c3', label: 'Цвет', value: 'Чёрный' },
      ],
    seller:
      params.seller ??
      {
        id: 'seller-1',
        name: 'Алишер',
        ratingText: '4.8',
        reviewsText: '32 отзыва',
        reviewsUrl: 'satib://seller/seller-1/reviews',
        lastSeenText: 'Был(а) 2 часа назад',
        replySpeedText: 'Отвечает быстро',
        avatarUri: { uri: 'https://picsum.photos/64' },
      },
    quickQuestions: params.quickQuestions ?? ['Есть доставка?', 'Возможен торг?', 'Состояние?'],
    listingMeta:
      params.listingMeta ??
      {
        listingNumber: '№ 4334',
        publishedAt: '25.03.2026',
        views: 128,
      },
    similarItems:
      params.similarItems ??
      [
        {
          id: 'sim-1',
          title: 'Велосипед горный',
          priceText: '950 000 сум',
          locationText: 'Ташкент',
          imageUri: 'https://picsum.photos/200',
          isFavorite: false,
        },
        {
          id: 'sim-2',
          title: 'Велосипед шоссейный',
          priceText: '2 700 000 сум',
          locationText: 'Ташкент',
          imageUri: 'https://picsum.photos/201',
          isFavorite: false,
        },
      ],
    images: params.images ?? [{ id: 'img-1', source: { uri: 'fixture://image-1' } }],
  };
}

function BaseDetails(params: {
  vm?: DetailsViewModel;
  isFavorite?: boolean;
  overlayMode?: ScreenOverlayMode;
  overlayCopyOverride?: ScreenOverlayCopy;
  locationAddressLine?: string;
  hasListingCoordinates?: boolean;
  existingChatPreview?: ListingDetailsAskExistingChatPreview | null;
  descriptionImagePreviewUri?: string | null;
}) {
  const vm = params.vm ?? mkVm();
  return (
    <DetailsView
      isFavorite={params.isFavorite ?? false}
      vm={vm}
      listingChrome={listingChrome}
      listingDetailsUiCopy={listingDetailsUiCopy}
      listingMetaLine={'№ 4334 • 25.03.2026 • 128 просмотров'}
      detailsOverlayMode={params.overlayMode ?? 'none'}
      detailsOverlayCopy={params.overlayCopyOverride ?? overlayCopy}
      onDetailsOverlayRetry={() => Alert.alert('Details fixture', 'Retry')}
      locationAddressLine={params.locationAddressLine ?? 'Ташкент, Чиланзар, ул. Примерная 12'}
      hasListingCoordinates={params.hasListingCoordinates ?? true}
      activeImageIndex={0}
      isDescriptionExpanded
      isAllCharacteristicsExpanded={false}
      onPressBack={() => Alert.alert('Details fixture', 'Back')}
      onPressShare={() => Alert.alert('Details fixture', 'Share')}
      onPressFavorite={() => Alert.alert('Details fixture', 'Favorite')}
      onPressCall={() => Alert.alert('Details fixture', 'Call')}
      onPressChat={() => Alert.alert('Details fixture', 'Chat')}
      onPressOpenMap={() => Alert.alert('Details fixture', 'Open map')}
      onPressSeller={() => Alert.alert('Details fixture', 'Seller')}
      onPressSellerReviews={() => Alert.alert('Details fixture', 'Seller reviews')}
      onToggleDescription={() => Alert.alert('Details fixture', 'Toggle description')}
      descriptionImagePreviewUri={params.descriptionImagePreviewUri ?? null}
      onCloseDescriptionImagePreview={() => Alert.alert('Details fixture', 'Close image preview')}
      onPressDescriptionImage={(uri) => Alert.alert('Details fixture', `Open description image: ${uri}`)}
      onPressAllCharacteristics={() => Alert.alert('Details fixture', 'All characteristics')}
      onPressLeaveReview={() => Alert.alert('Details fixture', 'Leave review')}
      onPressSimilarItem={(id) => Alert.alert('Details fixture', `Open similar: ${id}`)}
      onToggleSimilarFavorite={(id) => Alert.alert('Details fixture', `Toggle similar favorite: ${id}`)}
      onSubmitQuestion={(message) => Alert.alert('Details fixture', `Ask: ${message}`)}
      onActiveImageChange={(i) => Alert.alert('Details fixture', `Active image: ${i}`)}
      existingChatPreview={params.existingChatPreview ?? null}
      onPressOpenExistingChat={() => Alert.alert('Details fixture', 'Open existing chat')}
    />
  );
}

export default {
  Default: () => (
    <WithProviders>
      <BaseDetails />
    </WithProviders>
  ),

  InitialLoading: () => (
    <WithProviders>
      <BaseDetails overlayMode="initialLoading" />
    </WithProviders>
  ),

  Error: () => (
    <WithProviders>
      <BaseDetails overlayMode="error" />
    </WithProviders>
  ),

  Empty: () => (
    <WithProviders>
      <BaseDetails
        overlayMode="empty"
        vm={mkVm({
          statusTags: [],
          characteristics: [],
          similarItems: [],
          images: [],
          description: '',
        })}
        locationAddressLine=""
        hasListingCoordinates={false}
      />
    </WithProviders>
  ),

  LongText: () => (
    <WithProviders>
      <BaseDetails
        vm={mkVm({
          title:
            'Очень длинный заголовок объявления, который должен переноситься на несколько строк и не ломать хедер и секции',
          description:
            'Очень длинное описание. '.repeat(40).trim() +
            '\n\nИ ещё один абзац, чтобы проверить переносы и сворачивание.',
          seller: {
            id: 'seller-2',
            name: 'Очень-длинное-имя-продавца-на-несколько-слов',
            ratingText: '4.9',
            reviewsText: '102 отзыва',
            lastSeenText: 'Был(а) только что',
            replySpeedText: 'Отвечает быстро',
          },
        })}
      />
    </WithProviders>
  ),

  ManyCharacteristics_40: () => (
    <WithProviders>
      <BaseDetails
        vm={mkVm({
          characteristics: Array.from({ length: 40 }).map((_, idx) => ({
            id: `c-${idx + 1}`,
            label: `Характеристика ${idx + 1}`,
            value: idx % 3 === 0 ? 'Очень длинное значение характеристики' : `Значение ${idx + 1}`,
          })),
        })}
      />
    </WithProviders>
  ),

  ManyImages_12: () => (
    <WithProviders>
      <BaseDetails
        vm={mkVm({
          images: Array.from({ length: 12 }).map((_, idx) => ({
            id: `img-${idx + 1}`,
            source: { uri: `fixture://image-${idx + 1}` },
          })),
        })}
      />
    </WithProviders>
  ),

  SimilarMany_20: () => (
    <WithProviders>
      <BaseDetails
        vm={mkVm({
          similarItems: Array.from({ length: 20 }).map((_, idx) => ({
            id: `sim-${idx + 1}`,
            title: `Похожее объявление #${idx + 1}`,
            priceText: `${900_000 + idx * 50_000} сум`,
            locationText: 'Ташкент',
            imageUri: `https://picsum.photos/200?seed=sim-${idx + 1}`,
            isFavorite: false,
          })),
        })}
      />
    </WithProviders>
  ),

  ExistingChatPreview: () => (
    <WithProviders>
      <BaseDetails
        existingChatPreview={{
          chatId: 'chat-1',
          viewerIsSeller: false,
          isLoading: false,
          lines: [
            {
              id: 'l1',
              text: 'Здравствуйте! Актуально?',
              timeText: '10:12',
              isMine: true,
              outgoingReadByPeer: true,
              incomingUnreadForMe: false,
            },
            {
              id: 'l2',
              text: 'Да, актуально.',
              timeText: '10:14',
              isMine: false,
              outgoingReadByPeer: false,
              incomingUnreadForMe: true,
            },
          ],
        }}
      />
    </WithProviders>
  ),

  DescriptionImagePreviewOpened: () => (
    <WithProviders>
      <BaseDetails descriptionImagePreviewUri="fixture://description-image-preview" />
    </WithProviders>
  ),

  NoCoordinates: () => (
    <WithProviders>
      <BaseDetails hasListingCoordinates={false} locationAddressLine="" />
    </WithProviders>
  ),
};

