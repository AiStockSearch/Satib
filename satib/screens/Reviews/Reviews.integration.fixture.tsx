/* eslint-disable lingui/no-unlocalized-strings */
/**
 * React Cosmos — экран «Отзывы» (`ReviewsView`).
 * Сценарии: Default, SellerWithReplyAndLoggedActions, WithHubTabs, OutgoingTabYouLabel,
 * InitialLoadingOverlay, EmptyOverlay, RefreshingOverlay, ListPullToRefresh,
 * LongListForScroll, LoadingMoreFooter, WithCreateReviewCta, IncomingWithSellerReply,
 * BuyerViewNoReplyCta, ReviewActionsModalOpen, ReviewReportModalOpen, ReviewReportModalSubmitting,
 * ReviewReplyModalOpen, ReviewReplyModalSubmitting, CreateReviewModalOpen, CreateReviewModalSubmitting.
 * Бесконечный скролл и React Query — в проде (`Reviews.connected`).
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { ReviewItemModel, ReviewsDistributionItem, ReviewsMyTabId, ReviewsViewProps } from './Reviews.types';
import { ReviewsView } from './Reviews.screen';

const LOG_PREFIX = '[Cosmos:Reviews]';

function log(action: string, detail?: string) {
  // eslint-disable-next-line no-console
  console.log(detail ? `${LOG_PREFIX} ${action} → ${detail}` : `${LOG_PREFIX} ${action}`);
}

const noop = () => undefined;
const noopId = (_id: string) => undefined;
const noopTab = (_tab: ReviewsMyTabId) => undefined;

const distribution: ReviewsDistributionItem[] = [
  { stars: 5, percent: 73 },
  { stars: 4, percent: 16 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 4 },
  { stars: 1, percent: 4 },
];

const reviewsShort: ReviewItemModel[] = [
  {
    id: 'r1',
    authorName: 'Сергей Е.',
    dateText: '24.05.2024',
    productText: 'Samsung Galaxy S24 12/256',
    rating: 5,
    text: 'Заказывал телефон у данного продавца и остался очень доволен покупкой.',
    listKind: 'incoming',
  },
];

const reviewsWithSellerReply: ReviewItemModel[] = [
  {
    id: 'r-reply',
    authorName: 'Мария К.',
    dateText: '02.06.2024',
    productText: 'Чехол силиконовый',
    rating: 4,
    text: 'Доставка быстрая, качество норм.',
    listKind: 'incoming',
    reply: {
      authorName: 'Продавец',
      dateText: '03.06.2024',
      text: 'Спасибо за отзыв! Рады, что всё подошло.',
    },
  },
];

const emptyOverlayCopy = {
  emptyTitle: 'Пусто',
  emptySubtitle: 'Нет данных',
  initialLoadingTitle: 'Загрузка…',
  initialLoadingSubtitle: 'Подождите',
};

function buildProps(overrides: Partial<ReviewsViewProps> = {}): ReviewsViewProps {
  return {
    title: 'Мои отзывы',
    averageRatingText: '4.9',
    summarySubtitle: 'Отзывы покупателей о вас',
    summaryReviewsCountLabel: '1 отзыв',
    summaryHint: 'Отвечайте на отзывы',
    distribution,
    reviews: reviewsShort,
    onPressBack: noop,
    onPressReviewMore: noopId,
    onPressReviewReply: noopId,
    productLinePrefix: 'Товар',
    replyCtaLabel: 'Ответить',
    overlayMode: 'none',
    overlayCopy: emptyOverlayCopy,
    onEndReached: noop,
    onRefresh: noop,
    listRefreshing: false,
    listLoadingMore: false,
    showMyTabs: false,
    myActiveTab: 'incoming',
    onChangeMyTab: noopTab,
    incomingTabLabel: 'Обо мне',
    outgoingTabLabel: 'Мои оценки',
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
    reportReasons: [
      { id: 'offensive', label: 'Оскорбления' },
      { id: 'spam', label: 'Спам' },
    ],
    reviewsFeedbackModal: null,
    onCloseReviewsFeedbackModal: noop,
    reviewsDeleteConfirmVisible: false,
    reviewsDeleteConfirmCopy: null,
    onConfirmReviewsDelete: noop,
    onCloseReviewsDeleteConfirm: noop,
    reviewsDeleteConfirmLoading: false,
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

const styles = StyleSheet.create({
  root: { flex: 1 },
});

function makeReviewItems(count: number): ReviewItemModel[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `r-long-${i}`,
    authorName: `Покупатель ${i + 1}`,
    dateText: '01.06.2024',
    productText: `Товар #${i + 1}`,
    rating: (i % 5) + 1,
    text: `Текст отзыва ${i + 1}. Прокрутка для проверки списка.`,
    listKind: 'incoming',
  }));
}

export default {
  Default: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView {...buildProps()} />
      </View>
    </WithProviders>
  ),

  SellerWithReplyAndLoggedActions: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            title: 'Мои отзывы (продавец)',
            canReplyToReviews: true,
            onPressBack: () => log('onPressBack'),
            onPressReviewMore: (id) => log('onPressReviewMore', id),
            onPressReviewReply: (id) => log('onPressReviewReply', id),
          })}
        />
      </View>
    </WithProviders>
  ),

  WithHubTabs: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            showMyTabs: true,
            myActiveTab: 'incoming',
            onChangeMyTab: (t) => log('onChangeMyTab', t),
          })}
        />
      </View>
    </WithProviders>
  ),

  OutgoingTabYouLabel: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            showMyTabs: true,
            myActiveTab: 'outgoing',
            summarySubtitle: 'Оценки продавцам',
            reviews: [
              {
                id: 'o1',
                authorName: 'Вы',
                dateText: '10.06.2024',
                productText: 'Наушники',
                rating: 5,
                text: 'Всё супер',
                listKind: 'outgoing',
              },
            ],
          })}
        />
      </View>
    </WithProviders>
  ),

  InitialLoadingOverlay: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView {...buildProps({ overlayMode: 'initialLoading', reviews: [] })} />
      </View>
    </WithProviders>
  ),

  EmptyOverlay: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            overlayMode: 'empty',
            reviews: [],
            overlayCopy: {
              ...emptyOverlayCopy,
              emptyTitle: 'Пока нет отзывов',
              emptySubtitle: 'Они появятся здесь',
            },
            onOverlayRetry: () => log('onOverlayRetry'),
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Как при pull-to-refresh при непустом списке (`buildReviewsOverlayMode` → refreshing). */
  RefreshingOverlay: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            overlayMode: 'refreshing',
            reviews: reviewsShort,
            onRefresh: () => log('onRefresh'),
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Только индикатор RefreshControl без полноэкранного overlay. */
  ListPullToRefresh: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            listRefreshing: true,
            reviews: reviewsShort,
            onRefresh: () => log('onRefresh'),
          })}
        />
      </View>
    </WithProviders>
  ),

  LongListForScroll: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            title: 'Много отзывов',
            summaryReviewsCountLabel: '24+ отзыва',
            reviews: makeReviewItems(24),
            canReplyToReviews: true,
            onPressReviewMore: (id) => log('onPressReviewMore', id),
            onEndReached: () => log('onEndReached'),
          })}
        />
      </View>
    </WithProviders>
  ),

  LoadingMoreFooter: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView {...buildProps({ listLoadingMore: true, reviews: reviewsShort })} />
      </View>
    </WithProviders>
  ),

  WithCreateReviewCta: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            title: 'Отзывы продавца',
            showCreateReviewCta: true,
            createReviewCtaLabel: 'Оставить отзыв',
            onPressCreateReview: () => log('onPressCreateReview'),
          })}
        />
      </View>
    </WithProviders>
  ),

  IncomingWithSellerReply: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            title: 'Мои отзывы',
            canReplyToReviews: true,
            reviews: reviewsWithSellerReply,
            onPressReviewMore: (id) => log('onPressReviewMore', id),
          })}
        />
      </View>
    </WithProviders>
  ),

  /** Покупатель / «чужой» список — без кнопки ответа продавца. */
  BuyerViewNoReplyCta: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            title: 'Отзывы о продавце',
            canReplyToReviews: false,
            reviews: reviewsWithSellerReply,
            onPressReviewMore: (id) => log('onPressReviewMore', id),
          })}
        />
      </View>
    </WithProviders>
  ),

  ReviewActionsModalOpen: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView {...buildProps({ reviewActionsModalVisible: true })} />
      </View>
    </WithProviders>
  ),

  ReviewReportModalOpen: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            reviewReportModalVisible: true,
            reviewReportReasonIds: ['spam'],
            reviewReportComment: 'Реклама.',
          })}
        />
      </View>
    </WithProviders>
  ),

  ReviewReportModalSubmitting: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            reviewReportModalVisible: true,
            reviewReportReasonIds: ['offensive'],
            reviewReportComment: '',
            reviewReportSubmitting: true,
          })}
        />
      </View>
    </WithProviders>
  ),

  ReviewReplyModalOpen: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            reviewReplyModalVisible: true,
            reviewReplyText: 'Спасибо за отзыв!',
          })}
        />
      </View>
    </WithProviders>
  ),

  ReviewReplyModalSubmitting: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            reviewReplyModalVisible: true,
            reviewReplyText: 'Благодарим за покупку.',
            reviewReplySubmitting: true,
          })}
        />
      </View>
    </WithProviders>
  ),

  CreateReviewModalOpen: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            showCreateReviewCta: true,
            createReviewModalVisible: true,
            createReviewSubtitle: 'Товар: Samsung Galaxy S24',
            createReviewRating: 5,
            createReviewComment: 'Отлично!',
            onPressCreateReview: () => log('onPressCreateReview'),
            onCloseCreateReviewModal: () => log('onCloseCreateReviewModal'),
            onChangeCreateReviewRating: (n) => log('onChangeCreateReviewRating', String(n)),
            onChangeCreateReviewComment: (t) => log('onChangeCreateReviewComment', t.slice(0, 24)),
            onSubmitCreateReview: () => log('onSubmitCreateReview'),
          })}
        />
      </View>
    </WithProviders>
  ),

  CreateReviewModalSubmitting: () => (
    <WithProviders>
      <View style={styles.root}>
        <ReviewsView
          {...buildProps({
            showCreateReviewCta: true,
            createReviewModalVisible: true,
            createReviewSubtitle: 'Товар: Чехол',
            createReviewRating: 4,
            createReviewComment: 'Хорошо.',
            createReviewSubmitting: true,
            onPressCreateReview: () => log('onPressCreateReview'),
            onCloseCreateReviewModal: () => log('onCloseCreateReviewModal'),
            onChangeCreateReviewRating: (n) => log('onChangeCreateReviewRating', String(n)),
            onChangeCreateReviewComment: (t) => log('onChangeCreateReviewComment', t.slice(0, 24)),
            onSubmitCreateReview: () => log('onSubmitCreateReview'),
          })}
        />
      </View>
    </WithProviders>
  ),
};
