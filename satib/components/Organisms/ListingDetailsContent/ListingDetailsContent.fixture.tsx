import React, { useState } from 'react';

import { ListingDetailsContent } from './ListingDetailsContent';
import type { ListingDetailsUiCopy } from './ListingDetailsContent.types';

const fixtureListingDetailsUiCopy: ListingDetailsUiCopy = {
  mainCallLabel: 'Позвонить',
  mainChatLabel: 'Написать',
  locationSectionTitle: 'Расположение',
  locationAddressPlaceholder: 'Адрес не указан',
  locationHintNoAddressButCoords:
    'Точка на карте соответствует объявлению. Откройте карту ниже, чтобы посмотреть расположение.',
  locationHintDefault:
    'На карте отмечено место объявления. Нажмите «Показать на карте», чтобы приблизить и посмотреть точку.',
  locationOpenMap: 'Показать на карте',
  locationMapUnavailable: 'Карта недоступна',
  descriptionSectionTitle: 'Описание',
  descriptionEmpty: 'Описание не указано.',
  descriptionExpand: 'Читать полностью',
  descriptionCollapse: 'Свернуть',
  descriptionImagePreviewCloseLabel: 'Закрыть',
  descriptionImageOpenPreviewA11yLabel: 'Открыть изображение во весь экран',
  characteristicsSectionTitle: 'Характеристики',
  characteristicsShowAll: 'Все характеристики',
  characteristicsCollapse: 'Свернуть характеристики',
  sellerSectionTitle: 'Продавец',
  sellerRatingMissing: 'Рейтинг отсутствует',
  sellerReviewsDefault: 'Отзывы о продавце',
  sellerLastSeenMissing: 'Активность не указана',
  sellerReplyMissing: 'Скорость ответа не указана',
  heroNoMedia: 'Медиафайлы отсутствуют',
  askInputPlaceholder: 'Здравствуйте!',
  askReportLabel: 'Пожаловаться',
  similarEmptyMessage:
    'Похожих объявлений пока нет — блок заполняется, когда бэкенд отдаёт список в ответе карточки.',
};

export default {
  Default: () => {
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
    const [isAllCharacteristicsExpanded, setIsAllCharacteristicsExpanded] = useState(false);

    return (
      <ListingDetailsContent
        listingDetailsUiCopy={fixtureListingDetailsUiCopy}
        statusTags={['Срочно', 'Торг']}
        title='iPhone 15 Pro Max 256GB'
        priceText='12 500 000 сум'
        locationAddressLine='Ташкент, Юнусабад'
        hasListingCoordinates
        onPressCall={() => undefined}
        onPressChat={() => undefined}
        onPressOpenMap={() => undefined}
        description='Отличное состояние, полный комплект. Возможен торг при встрече.'
        isDescriptionExpanded={isDescriptionExpanded}
        onToggleDescription={() => setIsDescriptionExpanded((v) => !v)}
        onPressDescriptionImage={() => undefined}
        characteristics={[
          { id: 'c1', label: 'Состояние', value: 'Б/у' },
          { id: 'c2', label: 'Память', value: '256 GB' },
          { id: 'c3', label: 'Цвет', value: 'Титан' },
          { id: 'c4', label: 'Гарантия', value: 'Нет' },
        ]}
        isAllCharacteristicsExpanded={isAllCharacteristicsExpanded}
        onPressAllCharacteristics={() => setIsAllCharacteristicsExpanded((v) => !v)}
        seller={{
          id: 'seller-1',
          avatarUri: { uri: 'https://picsum.photos/seed/seller/80/80' },
          name: 'Алишер',
          ratingText: '4.8',
          reviewsText: '123 отзыва',
          lastSeenText: 'В сети 2 часа назад',
          replySpeedText: 'Отвечает быстро',
        }}
        onPressSeller={() => undefined}
        onPressSellerReviews={() => undefined}
        questionTitle='Задать вопрос'
        quickQuestions={['Актуально?', 'Можно скидку?', 'Где посмотреть?']}
        onSubmitQuestion={() => undefined}
        listingMetaLine='№ 123456 • Сегодня • 321 просмотра'
        onPressReport={() => undefined}
        similarTitle='Похожие объявления'
        similarItems={[
          {
            id: 's1',
            title: 'iPhone 14 Pro 128GB',
            priceText: '9 500 000 сум',
            locationText: 'Ташкент',
            imageUri: 'https://picsum.photos/seed/s1/200/200',
          },
          {
            id: 's2',
            title: 'iPhone 15 128GB',
            priceText: '10 700 000 сум',
            locationText: 'Самарканд',
            imageUri: 'https://picsum.photos/seed/s2/200/200',
          },
        ]}
        onPressSimilarItem={() => undefined}
        images={[
          { id: 'img1', uri: 'https://picsum.photos/seed/listing1/800/600' },
          { id: 'img2', uri: 'https://picsum.photos/seed/listing2/800/600' },
          { id: 'img3', uri: 'https://picsum.photos/seed/listing3/800/600' },
        ]}
        activeImageIndex={activeImageIndex}
        onActiveImageChange={setActiveImageIndex}
      />
    );
  },
};

