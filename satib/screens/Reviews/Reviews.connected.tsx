import React, { memo, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useColorScheme } from '@/components/useColorScheme';

import { ReviewsView } from './Reviews.screen';
import type { ReviewItemModel, ReviewsDistributionItem, ReviewsViewProps } from './Reviews.types';

const distribution: ReviewsDistributionItem[] = [
  { stars: 5, percent: 73 },
  { stars: 4, percent: 16 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 4 },
  { stars: 1, percent: 4 },
];

const reviewsMock: ReviewItemModel[] = [
  {
    id: 'r1',
    authorName: 'Сергей Е.',
    dateText: '24 мая 2024',
    productText: 'Samsung Galaxy S24 12/256',
    rating: 5,
    text: 'Заказывал телефон у данного продавца и остался очень доволен покупкой. Связались быстро, отправили в тот же день.',
  },
  {
    id: 'r2',
    authorName: 'Александр',
    dateText: '24 мая 2024',
    productText: 'Samsung Galaxy A52',
    rating: 5,
    text: 'Телефон, который соответствует описанию. Отличный дизайн и аккуратная упаковка.',
    reply: {
      authorName: 'Виктор Андреев',
      dateText: '24 мая 2024',
      text: 'Спасибо большое за отзыв! Очень рады, что вы полностью довольны.',
    },
  },
  {
    id: 'r3',
    authorName: 'Владимир',
    dateText: '24 мая 2024',
    productText: 'iPhone 13 128GB',
    rating: 5,
    text: 'Отличный продавец. Всё прошло быстро и без проблем, полностью соответствует описанию.',
  },
];

export const ReviewsScreen = memo(function ReviewsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile' as never);
  }, [navigation]);

  const viewProps = useMemo<ReviewsViewProps>(
    () => ({
      screenBg,
      title: i18n._(t`Мои отзывы`),
      averageRatingText: '4.9',
      summarySubtitle: i18n._(t`У вас много хороших отзывов`),
      summaryHint: i18n._(t`Хотите улучшить свой рейтинг?`),
      distribution,
      reviews: reviewsMock,
      onPressBack,
    }),
    [screenBg, i18n, onPressBack]
  );

  return <ReviewsView {...viewProps} />;
});

