import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { ReviewItemModel, ReviewsDistributionItem, ReviewsViewProps } from './Reviews.types';
import { ReviewsView } from './Reviews.screen';

const noop = () => undefined;
const noopId = (_id: string) => undefined;

const distribution: ReviewsDistributionItem[] = [
  { stars: 5, percent: 73 },
  { stars: 4, percent: 16 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 4 },
  { stars: 1, percent: 4 },
];

const reviews: ReviewItemModel[] = [
  {
    id: 'r1',
    authorName: 'Сергей Е.',
    dateText: '24 мая 2024',
    productText: 'Samsung Galaxy S24 12/256',
    rating: 5,
    text: 'Заказывал телефон у данного продавца и остался очень доволен покупкой.',
  },
];

function buildProps(overrides: Partial<ReviewsViewProps> = {}): ReviewsViewProps {
  return {
    screenBg: '#F2F3F5',
    title: 'Мои отзывы',
    averageRatingText: '4.9',
    summarySubtitle: 'У вас много хороших отзывов',
    summaryReviewsCountLabel: '1 отзыв',
    summaryHint: 'Хотите улучшить свой рейтинг?',
    distribution,
    reviews,
    onPressBack: noop,
    onPressReviewMore: noopId,
    onPressReviewReply: noopId,
    reviewActionsModalVisible: false,
    onCloseReviewActionsModal: noop,
    onSelectReviewAction: noopId,
    reviewReportModalVisible: false,
    reviewReportReasonIds: [],
    reviewReportComment: '',
    onCloseReviewReportModal: noop,
    onToggleReviewReportReason: noopId,
    onChangeReviewReportComment: noop,
    onSubmitReviewReport: noop,
    onCancelReviewReport: noop,
    reviewReplyModalVisible: false,
    reviewReplyText: '',
    onCloseReviewReplyModal: noop,
    onChangeReviewReplyText: noop,
    onSubmitReviewReply: noop,
    ...overrides,
  };
}

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ReviewsView {...buildProps()} />
      </View>
    </WithProviders>
  ),
  ReviewActionsModalOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ReviewsView {...buildProps({ reviewActionsModalVisible: true })} />
      </View>
    </WithProviders>
  ),
  ReviewReportModalOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ReviewsView
          {...buildProps({
            reviewReportModalVisible: true,
            reviewReportReasonIds: ['spam'],
            reviewReportComment: 'Отзыв выглядит как реклама.',
          })}
        />
      </View>
    </WithProviders>
  ),
  ReviewReplyModalOpen: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ReviewsView
          {...buildProps({
            reviewReplyModalVisible: true,
            reviewReplyText: 'Спасибо за отзыв!',
          })}
        />
      </View>
    </WithProviders>
  ),
};
