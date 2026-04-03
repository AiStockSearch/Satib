import { useCallback, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import axios from 'axios';
import { useMutation, type QueryClient } from '@tanstack/react-query';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { I18n } from '@lingui/core';
import { t } from '@lingui/macro';

import { reviewsApi } from '@/api/reviews';
import { useUserMeQuery } from '@/api/users';
import type { CreateReviewReportBody, ReviewPublicDto } from '@/api/reviews/reviews.types';
import type { ReviewReportPayload } from '@/components/Modal';
import type { ReviewActionItem } from '@/components/Modal/ReviewActionsModal/ReviewActionsModal.types';
import type { AppStackParamList } from '@/navigation/types';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { flattenReviewPages, useIncomingReviewsInfinite, useOutgoingReviewsInfinite } from '../data/useReviewsInfiniteQueries';
import { buildReviewsOverlayMode } from './buildReviewsOverlayMode';
import type { ReviewItemModel, ReviewsMyTabId, ReviewsViewProps } from '../Reviews.types';
import { buildReviewReportRequestBody } from '../utils/buildReviewReportReason';
import { classifyReviewsListQueryError } from '../utils/classifyReviewsListQueryError';
import { canSellerReplyToReviewsList } from '../utils/canSellerReplyToReviewsList';
import { formatReviewsCountLabel } from '../utils/formatReviewsCountLabel';
import {
  computeRatingDistributionFromReviews,
  formatAverageRatingFromProfile,
  formatAverageRatingFromReviews,
  mapBuyerWrittenReviewToItemModel,
  mapReviewPublicToReviewItemModel,
} from '../utils/mapReviewPublicToReviewItemModel';

export type UseReviewsHubFlowArgs = {
  i18n: I18n;
  navigation: NativeStackNavigationProp<AppStackParamList>;
  route: RouteProp<AppStackParamList, 'Reviews'>;
  queryClient: QueryClient;
};

export function useReviewsHubFlow({
  i18n,
  navigation,
  route,
  queryClient,
}: UseReviewsHubFlowArgs): ReviewsViewProps {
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
  const [myTab, setMyTab] = useState<ReviewsMyTabId>('incoming');

  const reviewMode = route.params?.mode ?? 'my';
  const isSellerMode = reviewMode === 'seller';
  const sellerName = route.params?.sellerName ?? i18n._(t`Продавец`);
  const sellerIdFromRoute = (route.params?.sellerId ?? '').trim();
  const adIdFromRoute = (route.params?.adId ?? '').trim();
  const adTitleFromRoute = (route.params?.adTitle ?? '').trim();
  const showCreateReviewCta = isSellerMode && adIdFromRoute.length > 0;
  const createReviewSubtitle =
    adTitleFromRoute.length > 0 ? `${i18n._(t`Товар`)}: ${adTitleFromRoute}` : undefined;

  const { data: me, isSuccess: meSuccess } = useUserMeQuery({ enabled: true });
  const meId = (me?.id ?? '').trim();

  const incomingSellerId = useMemo(() => {
    if (isSellerMode) return sellerIdFromRoute;
    return meId;
  }, [isSellerMode, sellerIdFromRoute, meId]);

  const incomingEnabled =
    isSellerMode ? sellerIdFromRoute.length > 0 : myTab === 'incoming' && meSuccess && meId.length > 0;
  const outgoingEnabled = !isSellerMode && myTab === 'outgoing' && meSuccess && meId.length > 0;

  const incomingQuery = useIncomingReviewsInfinite(incomingSellerId, incomingEnabled);
  const outgoingQuery = useOutgoingReviewsInfinite(meId, outgoingEnabled);

  const incomingFlat = useMemo(() => flattenReviewPages(incomingQuery.data?.pages), [incomingQuery.data?.pages]);
  const outgoingFlat = useMemo(() => flattenReviewPages(outgoingQuery.data?.pages), [outgoingQuery.data?.pages]);

  const activeQuery = isSellerMode || myTab === 'incoming' ? incomingQuery : outgoingQuery;
  const activeFlat = isSellerMode || myTab === 'incoming' ? incomingFlat : outgoingFlat;

  const awaitingMe = !isSellerMode && !meSuccess;
  const invalidSellerRoute = isSellerMode && sellerIdFromRoute.length === 0;

  const anonymousLabel = i18n._(t`Покупатель`);
  const youLabel = i18n._(t`Вы`);

  const reviews: ReviewItemModel[] = useMemo(() => {
    if (!activeQuery.isSuccess || activeQuery.isError) return [];
    if (isSellerMode || myTab === 'incoming') {
      return activeFlat.map((d) => mapReviewPublicToReviewItemModel(d, anonymousLabel));
    }
    return activeFlat.map((d) => mapBuyerWrittenReviewToItemModel(d, anonymousLabel, youLabel));
  }, [activeFlat, activeQuery.isError, activeQuery.isSuccess, anonymousLabel, isSellerMode, myTab, youLabel]);

  const distribution = useMemo(() => {
    if (!activeQuery.isSuccess || activeFlat.length === 0) {
      return computeRatingDistributionFromReviews([]);
    }
    return computeRatingDistributionFromReviews(activeFlat);
  }, [activeFlat, activeQuery.isSuccess]);

  const averageRatingText = useMemo(() => {
    if (!activeQuery.isSuccess || activeFlat.length === 0) return '—';
    if (!isSellerMode && myTab === 'outgoing') {
      return formatAverageRatingFromReviews(activeFlat);
    }
    if (!isSellerMode && myTab === 'incoming') {
      const fromProfile = formatAverageRatingFromProfile(me?.averageRating ?? null);
      if (fromProfile) return fromProfile;
    }
    return formatAverageRatingFromReviews(activeFlat);
  }, [activeFlat, activeQuery.isSuccess, isSellerMode, me?.averageRating, myTab]);

  const lastMeta = activeQuery.data?.pages?.[activeQuery.data.pages.length - 1]?.meta;
  const hasMoreInMeta = Boolean(lastMeta?.hasMore);

  const summaryReviewsCountLabel = useMemo(() => {
    const n = reviews.length;
    return formatReviewsCountLabel(n, hasMoreInMeta, {
      zero: i18n._(t`Нет отзывов`),
      one: i18n._(t`отзыв`),
      few: i18n._(t`отзыва`),
      many: i18n._(t`отзывов`),
    });
  }, [reviews.length, hasMoreInMeta, i18n]);

  const isInitialLoading =
    awaitingMe ||
    (!invalidSellerRoute &&
      activeQuery.isPending &&
      activeFlat.length === 0 &&
      (incomingEnabled || outgoingEnabled || (isSellerMode && sellerIdFromRoute.length > 0)));

  const isErrorState =
    invalidSellerRoute || (activeQuery.isError && activeFlat.length === 0 && !awaitingMe && !isInitialLoading);
  const isListEmpty = activeFlat.length === 0 && !isInitialLoading;
  const isRefreshing =
    activeQuery.isFetching && !activeQuery.isPending && !activeQuery.isFetchingNextPage && activeFlat.length > 0;

  const overlayMode = buildReviewsOverlayMode({
    isListEmpty,
    isInitialLoading,
    isRefreshing,
  });

  const overlayCopy = useMemo(() => {
    const errorTitle = i18n._(t`Не удалось загрузить отзывы`);
    const errorSubtitle = i18n._(t`Проверьте сеть и нажмите «Обновить».`);
    const gatewayTitle = i18n._(t`Сервер не ответил вовремя`);
    const gatewaySubtitle = i18n._(
      t`Сервис не успел ответить (таймаут шлюза). Нажмите «Обновить» или повторите позже.`,
    );
    const networkSubtitle = i18n._(t`Проверьте подключение к интернету и нажмите «Обновить».`);
    const emptyIncoming = i18n._(t`Пока нет отзывов о вас`);
    const emptyIncomingSub = i18n._(t`Когда покупатели оставят оценки, они появятся здесь.`);
    const emptyOutgoing = i18n._(t`Вы ещё не оставляли отзывы`);
    const emptyOutgoingSub = i18n._(t`Отзывы к продавцам после покупки отображаются в этом списке.`);
    const emptySeller = i18n._(t`Нет отзывов об этом продавце`);
    const emptySellerSub = i18n._(t`Покупатели ещё не оставили оценок.`);

    if (isErrorState) {
      let emptyTitle = errorTitle;
      let emptySubtitle = errorSubtitle;
      if (activeQuery.isError) {
        const kind = classifyReviewsListQueryError(activeQuery.error);
        if (kind === 'gatewayOrTimeout') {
          emptyTitle = gatewayTitle;
          emptySubtitle = gatewaySubtitle;
        } else if (kind === 'network') {
          emptySubtitle = networkSubtitle;
        }
      }
      return {
        emptyTitle,
        emptySubtitle,
        initialLoadingTitle: i18n._(t`Загружаем отзывы…`),
        initialLoadingSubtitle: i18n._(t`Это займёт несколько секунд`),
      };
    }

    let emptyTitle = emptyIncoming;
    let emptySubtitle = emptyIncomingSub;
    if (isSellerMode) {
      emptyTitle = emptySeller;
      emptySubtitle = emptySellerSub;
    } else if (myTab === 'outgoing') {
      emptyTitle = emptyOutgoing;
      emptySubtitle = emptyOutgoingSub;
    }

    return {
      emptyTitle,
      emptySubtitle,
      initialLoadingTitle: i18n._(t`Загружаем отзывы…`),
      initialLoadingSubtitle: i18n._(t`Это займёт несколько секунд`),
    };
  }, [activeQuery.error, activeQuery.isError, i18n, isErrorState, isSellerMode, myTab]);

  const onEndReached = useCallback(() => {
    if (activeQuery.hasNextPage && !activeQuery.isFetchingNextPage) {
      void activeQuery.fetchNextPage();
    }
  }, [activeQuery]);

  const onRefresh = useCallback(() => {
    void activeQuery.refetch();
  }, [activeQuery]);

  const invalidateAllReviewLists = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: ['reviews'] });
  }, [queryClient]);

  const replyMutation = useMutation({
    mutationFn: (args: { reviewId: string; text: string }) => reviewsApi.createSellerReply(args.reviewId, { text: args.text }),
    onSuccess: () => {
      hideReviewReplyModal();
      setReviewReplyText('');
      setSelectedReviewId(null);
      invalidateAllReviewLists();
    },
    onError: () => {
      Alert.alert(i18n._(t`Ошибка`), i18n._(t`Не удалось отправить ответ.`));
    },
  });

  const reportMutation = useMutation({
    mutationFn: (args: { reviewId: string; body: CreateReviewReportBody }) => reviewsApi.reportReview(args.reviewId, args.body),
    onSuccess: () => {
      hideReviewReportModal();
      setReviewReportReasonIds([]);
      setReviewReportComment('');
      setSelectedReviewId(null);
      invalidateAllReviewLists();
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
      invalidateAllReviewLists();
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
    navigation.navigate('Profile');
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
    if (!id) return null;
    return activeFlat.find((x) => x.id === id) ?? null;
  }, [activeFlat, selectedReviewId]);

  const hasLiveListData = activeQuery.isSuccess && !activeQuery.isError;

  const isMyBuyerReview = Boolean(selectedReviewDto && me?.id && selectedReviewDto.buyerId === me.id);
  const isMySellerContext = Boolean(selectedReviewDto && me?.id && selectedReviewDto.sellerId === me.id);
  const canDeleteMyReply = Boolean(
    selectedReviewDto && selectedReviewDto.reply?.seller?.id && me?.id && selectedReviewDto.reply.seller.id === me.id
  );

  const canReplyToReviews = useMemo(() => {
    if (!isSellerMode && myTab === 'outgoing') return false;
    const sliceSellerId = isSellerMode ? sellerIdFromRoute : meId;
    return canSellerReplyToReviewsList(me?.id, sliceSellerId);
  }, [isSellerMode, me?.id, meId, myTab, sellerIdFromRoute]);

  const deleteReviewMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      await reviewsApi.deleteReview(reviewId);
    },
    onSuccess: async () => {
      hideReviewActionsModal();
      setSelectedReviewId(null);
      invalidateAllReviewLists();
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
      invalidateAllReviewLists();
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

  const reportReasons = useMemo(
    () => [
      { id: 'offensive', label: i18n._(t`Отзыв содержит оскорбления или грубость`) },
      { id: 'false', label: i18n._(t`Ложная информация`) },
      { id: 'spam', label: i18n._(t`Спам или реклама`) },
      { id: 'rules', label: i18n._(t`Нарушает правила платформы`) },
      { id: 'other', label: i18n._(t`Другое`) },
    ],
    [i18n]
  );

  const onToggleReviewReportReason = useCallback((reasonId: string) => {
    setReviewReportReasonIds((prev) => (prev.includes(reasonId) ? prev.filter((rid) => rid !== reasonId) : [...prev, reasonId]));
  }, []);

  const onSubmitReviewReport = useCallback(
    (payload: ReviewReportPayload) => {
      const id = selectedReviewId;
      if (hasLiveListData && id) {
        reportMutation.mutate({ reviewId: id, body: buildReviewReportRequestBody(payload, reportReasons) });
        return;
      }
      hideReviewReportModal();
      setReviewReportReasonIds([]);
      setReviewReportComment('');
      setSelectedReviewId(null);
    },
    [hasLiveListData, selectedReviewId, reportMutation, hideReviewReportModal, reportReasons]
  );

  const onCancelReviewReport = useCallback(() => {
    hideReviewReportModal();
  }, [hideReviewReportModal]);

  const onSubmitReviewReply = useCallback(() => {
    const id = selectedReviewId;
    const text = reviewReplyText.trim();
    if (hasLiveListData && id && text.length > 0 && isMySellerContext) {
      replyMutation.mutate({ reviewId: id, text });
      return;
    }
    hideReviewReplyModal();
    setReviewReplyText('');
    setSelectedReviewId(null);
  }, [hasLiveListData, selectedReviewId, reviewReplyText, isMySellerContext, replyMutation, hideReviewReplyModal]);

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

  const onChangeMyTab = useCallback(
    (tab: ReviewsMyTabId) => {
      setMyTab(tab);
      setSelectedReviewId(null);
      hideReviewActionsModal();
      hideReviewReportModal();
      hideReviewReplyModal();
    },
    [hideReviewActionsModal, hideReviewReportModal, hideReviewReplyModal]
  );

  const title = isSellerMode ? i18n._(t`Отзывы продавца`) : i18n._(t`Мои отзывы`);

  const summarySubtitle = useMemo(() => {
    if (isSellerMode) return i18n._(t`Рейтинг продавца ${sellerName}`);
    if (myTab === 'outgoing') return i18n._(t`Оценки, которые вы ставите продавцам`);
    return i18n._(t`Отзывы покупателей о вас`);
  }, [i18n, isSellerMode, myTab, sellerName]);

  const summaryHint = useMemo(() => {
    if (isSellerMode) return i18n._(t`Ознакомьтесь с отзывами перед покупкой`);
    if (myTab === 'outgoing') return i18n._(t`Здесь видны только ваши отзывы к продавцам`);
    return i18n._(t`Отвечайте на отзывы, чтобы повысить доверие`);
  }, [i18n, isSellerMode, myTab]);

  const viewProps = useMemo<ReviewsViewProps>(
    () => ({
      title,
      averageRatingText,
      summarySubtitle,
      summaryReviewsCountLabel,
      summaryHint,
      distribution,
      reviews,
      onPressBack,
      onPressReviewMore,
      onPressReviewReply,
      canReplyToReviews,
      productLinePrefix: i18n._(t`Товар`),
      replyCtaLabel: i18n._(t`Ответить`),
      overlayMode,
      overlayCopy,
      onOverlayRetry: overlayMode === 'empty' ? onRefresh : undefined,
      onEndReached,
      onRefresh,
      listRefreshing: isRefreshing,
      listLoadingMore: activeQuery.isFetchingNextPage,
      showMyTabs: !isSellerMode && meSuccess,
      myActiveTab: myTab,
      onChangeMyTab,
      incomingTabLabel: i18n._(t`Обо мне`),
      outgoingTabLabel: i18n._(t`Мои оценки`),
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
      reportReasons,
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
      title,
      averageRatingText,
      summarySubtitle,
      summaryReviewsCountLabel,
      summaryHint,
      distribution,
      reviews,
      onPressBack,
      onPressReviewMore,
      onPressReviewReply,
      canReplyToReviews,
      i18n,
      overlayMode,
      overlayCopy,
      onRefresh,
      onEndReached,
      isRefreshing,
      activeQuery.isFetchingNextPage,
      isSellerMode,
      meSuccess,
      myTab,
      onChangeMyTab,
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
      reportReasons,
      showCreateReviewCta,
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

  return viewProps;
}
