import React, { memo, useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useColorScheme } from '@/components/useColorScheme';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { AppStackParamList } from '@/navigation/types';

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
  const route = useRoute<RouteProp<AppStackParamList, 'Reviews'>>();
  const { visible: reviewActionsModalVisible, show: showReviewActionsModal, hide: hideReviewActionsModal } = useModalVisible();
  const { visible: reviewReportModalVisible, show: showReviewReportModal, hide: hideReviewReportModal } = useModalVisible();
  const { visible: reviewReplyModalVisible, show: showReviewReplyModal, hide: hideReviewReplyModal } = useModalVisible();
  const [reviewReportReasonIds, setReviewReportReasonIds] = React.useState<string[]>([]);
  const [reviewReportComment, setReviewReportComment] = React.useState('');
  const [reviewReplyText, setReviewReplyText] = React.useState('');

  const screenBg = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.03)' : 'rgb(242,243,245)';
  const reviewMode = route.params?.mode ?? 'my';
  const isSellerMode = reviewMode === 'seller';
  const sellerName = route.params?.sellerName ?? i18n._(t`Продавец`);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile' as never);
  }, [navigation]);

  const onPressReviewMore = useCallback((reviewId: string) => {
    void reviewId;
    showReviewActionsModal();
  }, [showReviewActionsModal]);

  const onPressReviewReply = useCallback((reviewId: string) => {
    void reviewId;
    if (isSellerMode) return;
    showReviewReplyModal();
  }, [isSellerMode, showReviewReplyModal]);

  const onSelectReviewAction = useCallback((actionId: string) => {
    if (actionId !== 'report') {
      hideReviewActionsModal();
      return;
    }
    hideReviewActionsModal();
    showReviewReportModal();
  }, [hideReviewActionsModal, showReviewReportModal]);

  const onToggleReviewReportReason = useCallback((reasonId: string) => {
    setReviewReportReasonIds((prev) => (
      prev.includes(reasonId) ? prev.filter((id) => id !== reasonId) : [...prev, reasonId]
    ));
  }, []);

  const onSubmitReviewReport = useCallback(() => {
    hideReviewReportModal();
    setReviewReportReasonIds([]);
    setReviewReportComment('');
  }, [hideReviewReportModal]);

  const onCancelReviewReport = useCallback(() => {
    hideReviewReportModal();
  }, [hideReviewReportModal]);

  const onSubmitReviewReply = useCallback(() => {
    hideReviewReplyModal();
    setReviewReplyText('');
  }, [hideReviewReplyModal]);

  const viewProps = useMemo<ReviewsViewProps>(
    () => ({
      screenBg,
      title: isSellerMode ? i18n._(t`Отзывы продавца`) : i18n._(t`Мои отзывы`),
      averageRatingText: '4.9',
      summarySubtitle: isSellerMode
        ? i18n._(t`Рейтинг продавца ${sellerName}`)
        : i18n._(t`У вас много хороших отзывов`),
      summaryHint: isSellerMode
        ? i18n._(t`Ознакомьтесь с отзывами перед покупкой`)
        : i18n._(t`Хотите улучшить свой рейтинг?`),
      distribution,
      reviews: reviewsMock,
      onPressBack,
      onPressReviewMore,
      onPressReviewReply,
      canReplyToReviews: !isSellerMode,
      reviewActionsModalVisible,
      onCloseReviewActionsModal: hideReviewActionsModal,
      onSelectReviewAction,
      reviewReportModalVisible,
      reviewReportReasonIds,
      reviewReportComment,
      onCloseReviewReportModal: hideReviewReportModal,
      onToggleReviewReportReason,
      onChangeReviewReportComment: setReviewReportComment,
      onSubmitReviewReport,
      onCancelReviewReport,
      reviewReplyModalVisible,
      reviewReplyText,
      onCloseReviewReplyModal: hideReviewReplyModal,
      onChangeReviewReplyText: setReviewReplyText,
      onSubmitReviewReply,
    }),
    [
      screenBg,
      i18n,
      isSellerMode,
      onPressBack,
      onPressReviewMore,
      onPressReviewReply,
      sellerName,
      reviewActionsModalVisible,
      hideReviewActionsModal,
      onSelectReviewAction,
      reviewReportModalVisible,
      reviewReportReasonIds,
      reviewReportComment,
      hideReviewReportModal,
      onToggleReviewReportReason,
      onSubmitReviewReport,
      onCancelReviewReport,
      reviewReplyModalVisible,
      reviewReplyText,
      hideReviewReplyModal,
      onSubmitReviewReply,
    ]
  );

  return <ReviewsView {...viewProps} />;
});

