import React, { memo, useCallback, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { reviewsApi } from '@/api/reviews';
import { useUserMeQuery } from '@/api/users';
import { useColorScheme } from '@/components/useColorScheme';
import type { ReviewReportPayload } from '@/components/Modal';
import type { AppStackParamList } from '@/navigation/types';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { ReviewsView } from './Reviews.screen';
import type { ReviewItemModel, ReviewsDistributionItem, ReviewsViewProps } from './Reviews.types';
import type { ReviewActionItem } from '@/components/Modal/ReviewActionsModal/ReviewActionsModal.types';
import type { ReviewPublicDto } from '@/api/reviews/reviews.types';
import { buildReviewReportReason } from './utils/buildReviewReportReason';
import { formatReviewsCountLabel } from './utils/formatReviewsCountLabel';
import {
  computeRatingDistributionFromReviews,
  formatAverageRatingFromProfile,
  formatAverageRatingFromReviews,
  mapReviewPublicToReviewItemModel,
} from './utils/mapReviewPublicToReviewItemModel';

const fallbackDistribution: ReviewsDistributionItem[] = [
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
  const queryClient = useQueryClient();
  const { visible: reviewActionsModalVisible, show: showReviewActionsModal, hide: hideReviewActionsModal } = useModalVisible();
  const { visible: reviewReportModalVisible, show: showReviewReportModal, hide: hideReviewReportModal } = useModalVisible();
  const { visible: reviewReplyModalVisible, show: showReviewReplyModal, hide: hideReviewReplyModal } = useModalVisible();
  const { visible: createReviewModalVisible, show: showCreateReviewModal, hide: hideCreateReviewModal } = useModalVisible();
  const [reviewReportReasonIds, setReviewReportReasonIds] = useState<string[]>([]);
  const [reviewReportComment, setReviewReportComment] = useState('');
  const [reviewReplyText, setReviewReplyText] = useState('');
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
  const [createReviewRating, setCreateReviewRating] = useState(5);
  const [createReviewComment, setCreateReviewComment] = useState('');

  const screenBg = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.03)' : 'rgb(242,243,245)';
  const reviewMode = route.params?.mode ?? 'my';
  const isSellerMode = reviewMode === 'seller';
  const sellerName = route.params?.sellerName ?? i18n._(t`Продавец`);
  const sellerIdFromRoute = (route.params?.sellerId ?? '').trim();
  const adIdFromRoute = (route.params?.adId ?? '').trim();
  const adTitleFromRoute = (route.params?.adTitle ?? '').trim();
  const showCreateReviewCta = isSellerMode && adIdFromRoute.length > 0;
  const createReviewSubtitle =
    adTitleFromRoute.length > 0 ? `${i18n._(t`Товар`)}: ${adTitleFromRoute}` : undefined;

  const { data: me, isSuccess: meSuccess } = useUserMeQuery({
    enabled: true,
  });

  const effectiveSellerId = useMemo(() => {
    if (isSellerMode) return sellerIdFromRoute;
    return (me?.id ?? '').trim();
  }, [isSellerMode, sellerIdFromRoute, me?.id]);

  const reviewsQueryEnabled = effectiveSellerId.length > 0 && (isSellerMode || meSuccess);

  const reviewsQuery = useQuery({
    queryKey: ['reviews', 'bySeller', effectiveSellerId] as const,
    queryFn: () => reviewsApi.listReviewsBySeller(effectiveSellerId, { limit: 100, sort: 'newest' }),
    enabled: reviewsQueryEnabled,
    retry: 1,
  });

  const hasLiveReviews =
    reviewsQuery.isSuccess && !reviewsQuery.isError && effectiveSellerId.length > 0 && Boolean(reviewsQuery.data);

  const anonymousLabel = i18n._(t`Покупатель`);

  const mappedReviews = useMemo(() => {
    if (!hasLiveReviews || !reviewsQuery.data) return null;
    return reviewsQuery.data.items.map((dto) => mapReviewPublicToReviewItemModel(dto, anonymousLabel));
  }, [hasLiveReviews, reviewsQuery.data, anonymousLabel]);

  const reviews = mappedReviews ?? reviewsMock;

  const distribution = useMemo(() => {
    if (!hasLiveReviews || !reviewsQuery.data) return fallbackDistribution;
    return computeRatingDistributionFromReviews(reviewsQuery.data.items);
  }, [hasLiveReviews, reviewsQuery.data]);

  const averageRatingText = useMemo(() => {
    if (!hasLiveReviews || !reviewsQuery.data) return '4.9';
    const items = reviewsQuery.data.items;
    if (items.length === 0) return '—';
    if (!isSellerMode) {
      const fromProfile = formatAverageRatingFromProfile(me?.averageRating ?? null);
      if (fromProfile) return fromProfile;
    }
    return formatAverageRatingFromReviews(items);
  }, [hasLiveReviews, reviewsQuery.data, isSellerMode, me?.averageRating]);

  const summaryReviewsCountLabel = useMemo(() => {
    const n = reviews.length;
    const hasMore = Boolean(hasLiveReviews && reviewsQuery.data?.meta.hasMore);
    return formatReviewsCountLabel(n, hasMore, {
      zero: i18n._(t`Нет отзывов`),
      one: i18n._(t`отзыв`),
      few: i18n._(t`отзыва`),
      many: i18n._(t`отзывов`),
    });
  }, [reviews.length, hasLiveReviews, reviewsQuery.data?.meta.hasMore, i18n]);

  const invalidateSellerReviews = useCallback(() => {
    if (effectiveSellerId.length > 0) {
      void queryClient.invalidateQueries({ queryKey: ['reviews', 'bySeller', effectiveSellerId] });
    }
  }, [queryClient, effectiveSellerId]);

  const replyMutation = useMutation({
    mutationFn: (args: { reviewId: string; text: string }) => reviewsApi.createSellerReply(args.reviewId, { text: args.text }),
    onSuccess: () => {
      hideReviewReplyModal();
      setReviewReplyText('');
      setSelectedReviewId(null);
      invalidateSellerReviews();
    },
    onError: () => {
      Alert.alert(i18n._(t`Ошибка`), i18n._(t`Не удалось отправить ответ.`));
    },
  });

  const reportMutation = useMutation({
    mutationFn: (args: { reviewId: string; reason: string }) => reviewsApi.reportReview(args.reviewId, { reason: args.reason }),
    onSuccess: () => {
      hideReviewReportModal();
      setReviewReportReasonIds([]);
      setReviewReportComment('');
      setSelectedReviewId(null);
      invalidateSellerReviews();
    },
    onError: () => {
      Alert.alert(i18n._(t`Ошибка`), i18n._(t`Не удалось отправить жалобу.`));
    },
  });

  const createReviewMutation = useMutation({
    mutationFn: (args: { adId: string; rating: number; comment: string }) =>
      reviewsApi.createReview({ adId: args.adId, rating: args.rating, comment: args.comment }),
    onSuccess: () => {
      hideCreateReviewModal();
      setCreateReviewComment('');
      setCreateReviewRating(5);
      invalidateSellerReviews();
      Alert.alert(i18n._(t`Готово`), i18n._(t`Отзыв отправлен.`));
    },
    onError: (err: unknown) => {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        Alert.alert(i18n._(t`Уже есть отзыв`), i18n._(t`Вы уже оставляли отзыв к этому объявлению.`));
        return;
      }
      Alert.alert(i18n._(t`Ошибка`), i18n._(t`Не удалось отправить отзыв.`));
    },
  });

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile' as never);
  }, [navigation]);

  const onPressReviewMore = useCallback(
    (reviewId: string) => {
      setSelectedReviewId(reviewId);
      showReviewActionsModal();
    },
    [showReviewActionsModal]
  );

  const onPressReviewReply = useCallback(
    (reviewId: string) => {
      setSelectedReviewId(reviewId);
      showReviewReplyModal();
    },
    [showReviewReplyModal]
  );

  const selectedReviewDto = useMemo<ReviewPublicDto | null>(() => {
    const id = selectedReviewId;
    if (!hasLiveReviews || !id) return null;
    return reviewsQuery.data.items.find((x) => x.id === id) ?? null;
  }, [hasLiveReviews, selectedReviewId, reviewsQuery.data]);

  const isMyBuyerReview = Boolean(selectedReviewDto && me?.id && selectedReviewDto.buyerId === me.id);
  const isMySellerContext = Boolean(selectedReviewDto && me?.id && selectedReviewDto.sellerId === me.id);
  const canDeleteMyReply = Boolean(selectedReviewDto && selectedReviewDto.reply?.seller?.id && me?.id && selectedReviewDto.reply.seller.id === me.id);

  const deleteReviewMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      await reviewsApi.deleteReview(reviewId);
    },
    onSuccess: async () => {
      hideReviewActionsModal();
      setSelectedReviewId(null);
      await queryClient.invalidateQueries({ queryKey: ['reviews', 'bySeller', effectiveSellerId] as const });
    },
    onError: () => {
      Alert.alert(i18n._(t`Ошибка`), i18n._(t`Не удалось удалить отзыв.`));
    },
  });

  const deleteReplyMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      await reviewsApi.deleteSellerReply(reviewId);
    },
    onSuccess: async () => {
      hideReviewActionsModal();
      setSelectedReviewId(null);
      await queryClient.invalidateQueries({ queryKey: ['reviews', 'bySeller', effectiveSellerId] as const });
    },
    onError: () => {
      Alert.alert(i18n._(t`Ошибка`), i18n._(t`Не удалось удалить комментарий.`));
    },
  });

  const reviewActions = useMemo<ReviewActionItem[]>(() => {
    const actions: ReviewActionItem[] = [];

    if (isMySellerContext && selectedReviewDto) {
      if (selectedReviewDto.reply) {
        if (canDeleteMyReply) actions.push({ id: 'delete-reply', label: i18n._(t`Удалить комментарий`), iconName: 'trash' });
      } else {
        actions.push({ id: 'reply', label: i18n._(t`Ответить`), iconName: 'square.and.pencil' });
      }
      actions.push({ id: 'close', label: i18n._(t`Закрыть`), iconName: 'xmark' });
      return actions;
    }

    if (isMyBuyerReview) {
      actions.push({ id: 'delete-review', label: i18n._(t`Удалить отзыв`), iconName: 'trash' });
      actions.push({ id: 'close', label: i18n._(t`Закрыть`), iconName: 'xmark' });
      return actions;
    }

    // fallback for non-owned reviews
    actions.push({ id: 'report', label: i18n._(t`Пожаловаться`), iconName: 'exclamationmark.shield' });
    actions.push({ id: 'close', label: i18n._(t`Закрыть`), iconName: 'xmark' });
    return actions;
  }, [i18n, isMySellerContext, isMyBuyerReview, selectedReviewDto, canDeleteMyReply]);

  const onSelectReviewAction = useCallback(
    (actionId: string) => {
      const id = selectedReviewId;
      if (actionId === 'close') {
        hideReviewActionsModal();
        return;
      }
      if (actionId === 'reply') {
        hideReviewActionsModal();
        showReviewReplyModal();
        return;
      }
      if (actionId === 'report') {
        hideReviewActionsModal();
        showReviewReportModal();
        return;
      }
      if (actionId === 'delete-review' && id && isMyBuyerReview) {
        Alert.alert(
          i18n._(t`Удалить отзыв?`),
          i18n._(t`Отзыв будет удалён без возможности восстановления.`),
          [
            { text: i18n._(t`Отмена`), style: 'cancel' },
            { text: i18n._(t`Удалить`), style: 'destructive', onPress: () => deleteReviewMutation.mutate(id) },
          ]
        );
        return;
      }
      if (actionId === 'delete-reply' && id && canDeleteMyReply) {
        Alert.alert(
          i18n._(t`Удалить комментарий?`),
          i18n._(t`Комментарий будет удалён без возможности восстановления.`),
          [
            { text: i18n._(t`Отмена`), style: 'cancel' },
            { text: i18n._(t`Удалить`), style: 'destructive', onPress: () => deleteReplyMutation.mutate(id) },
          ]
        );
        return;
      }
      hideReviewActionsModal();
    },
    [
      selectedReviewId,
      hideReviewActionsModal,
      showReviewReplyModal,
      showReviewReportModal,
      i18n,
      isMyBuyerReview,
      canDeleteMyReply,
      deleteReviewMutation,
      deleteReplyMutation,
    ]
  );

  const onToggleReviewReportReason = useCallback((reasonId: string) => {
    setReviewReportReasonIds((prev) => (prev.includes(reasonId) ? prev.filter((id) => id !== reasonId) : [...prev, reasonId]));
  }, []);

  const onSubmitReviewReport = useCallback(
    (payload: ReviewReportPayload) => {
      const id = selectedReviewId;
      if (hasLiveReviews && id) {
        reportMutation.mutate({ reviewId: id, reason: buildReviewReportReason(payload) });
        return;
      }
      hideReviewReportModal();
      setReviewReportReasonIds([]);
      setReviewReportComment('');
      setSelectedReviewId(null);
    },
    [hasLiveReviews, selectedReviewId, reportMutation, hideReviewReportModal]
  );

  const onCancelReviewReport = useCallback(() => {
    hideReviewReportModal();
  }, [hideReviewReportModal]);

  const onSubmitReviewReply = useCallback(() => {
    const id = selectedReviewId;
    const text = reviewReplyText.trim();
    if (hasLiveReviews && id && text.length > 0 && isMySellerContext) {
      replyMutation.mutate({ reviewId: id, text });
      return;
    }
    hideReviewReplyModal();
    setReviewReplyText('');
    setSelectedReviewId(null);
  }, [hasLiveReviews, selectedReviewId, reviewReplyText, isMySellerContext, replyMutation, hideReviewReplyModal]);

  const onPressCreateReview = useCallback(() => {
    showCreateReviewModal();
  }, [showCreateReviewModal]);

  const onCloseCreateReviewModal = useCallback(() => {
    hideCreateReviewModal();
    setCreateReviewComment('');
    setCreateReviewRating(5);
  }, [hideCreateReviewModal]);

  const onSubmitCreateReview = useCallback(() => {
    const text = createReviewComment.trim();
    if (adIdFromRoute.length === 0 || text.length === 0 || createReviewRating < 1) return;
    createReviewMutation.mutate({
      adId: adIdFromRoute,
      rating: createReviewRating,
      comment: text,
    });
  }, [adIdFromRoute, createReviewComment, createReviewRating, createReviewMutation]);

  const viewProps = useMemo<ReviewsViewProps>(
    () => ({
      screenBg,
      title: isSellerMode ? i18n._(t`Отзывы продавца`) : i18n._(t`Мои отзывы`),
      averageRatingText,
      summarySubtitle: isSellerMode
        ? i18n._(t`Рейтинг продавца ${sellerName}`)
        : i18n._(t`У вас много хороших отзывов`),
      summaryReviewsCountLabel,
      summaryHint: isSellerMode
        ? i18n._(t`Ознакомьтесь с отзывами перед покупкой`)
        : i18n._(t`Хотите улучшить свой рейтинг?`),
      distribution,
      reviews,
      onPressBack,
      onPressReviewMore,
      onPressReviewReply,
      canReplyToReviews: isMySellerContext,
      reviewActionsModalVisible,
      reviewActions,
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
      reviewReportSubmitting: reportMutation.isPending,
      reviewReplyModalVisible,
      reviewReplyText,
      reviewReplySubmitting: replyMutation.isPending,
      onCloseReviewReplyModal: hideReviewReplyModal,
      onChangeReviewReplyText: setReviewReplyText,
      onSubmitReviewReply,
      showCreateReviewCta,
      createReviewCtaLabel: i18n._(t`Оставить отзыв`),
      onPressCreateReview,
      createReviewModalVisible,
      createReviewSubtitle,
      createReviewRating,
      createReviewComment,
      createReviewSubmitting: createReviewMutation.isPending,
      onCloseCreateReviewModal,
      onChangeCreateReviewRating: setCreateReviewRating,
      onChangeCreateReviewComment: setCreateReviewComment,
      onSubmitCreateReview,
    }),
    [
      screenBg,
      i18n,
      isSellerMode,
      averageRatingText,
      sellerName,
      summaryReviewsCountLabel,
      distribution,
      reviews,
      onPressBack,
      onPressReviewMore,
      onPressReviewReply,
      reviewActionsModalVisible,
      reviewActions,
      hideReviewActionsModal,
      onSelectReviewAction,
      reviewReportModalVisible,
      reviewReportReasonIds,
      reviewReportComment,
      hideReviewReportModal,
      onToggleReviewReportReason,
      onSubmitReviewReport,
      onCancelReviewReport,
      reportMutation.isPending,
      reviewReplyModalVisible,
      reviewReplyText,
      replyMutation.isPending,
      hideReviewReplyModal,
      onSubmitReviewReply,
      showCreateReviewCta,
      i18n,
      onPressCreateReview,
      createReviewModalVisible,
      createReviewSubtitle,
      createReviewRating,
      createReviewComment,
      createReviewMutation.isPending,
      onCloseCreateReviewModal,
      onSubmitCreateReview,
    ]
  );

  return <ReviewsView {...viewProps} />;
});
