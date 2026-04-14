import type { PushNotificationPromptModalProps } from '@/components/Modal/PushNotificationPromptModal';
import type { HomeViewModel } from '../Home.types';

export type HomeVmCopy = Pick<
  HomeViewModel,
  | 'title'
  | 'subtitle'
  | 'accordionTitle'
  | 'featuredTitle'
  | 'recommendationsTitle'
>;

export type HomeAdsMapperCopy = {
  fallbackTitle: string;
  urgentBadge: string;
  highlightedBadge: string;
  negotiablePriceLabel: string;
  exchangePriceLabel: string;
  freePriceLabel: string;
};

export type HomeBackendCopy = {
  vmCopy: HomeVmCopy;
  adsCopy: HomeAdsMapperCopy;
};

export type HomeNotificationPushPromptCopy = {
  fallbackTitle: string;
  fallbackDescription: string;
  loadingTitle: string;
  loadingDescription: string;
  /** Primary: навигация в экран ленты уведомлений (список). */
  primaryGoToFeed: string;
  secondaryLabel: string;
};

export type HomeFavoritesChromeCopy = {
  addFavoriteAccessibilityLabel: string;
  removeFavoriteAccessibilityLabel: string;
};

/** Тексты промо-карточки «Для бизнеса», если `getRecommendedAds` вернул пусто. */
export type HomeFeaturedMarketingPlaceholderCopy = {
  title: string;
  badgeLabel: string;
};

export type HomeCustomText = {
  headerCopy: {
    searchTitle: string;
    searchPlaceholder: string;
  };
  screenCopy: {
    initialLoadingTitle: string;
    initialLoadingSubtitle: string;
    emptyTitle: string;
    emptySubtitle: string;
  };
  vmCopy: HomeVmCopy;
  adsCopy: HomeAdsMapperCopy;
  featuredMarketingPlaceholder: HomeFeaturedMarketingPlaceholderCopy;
  /** Подписи a11y для ♡ в блоке рекомендаций на главной. */
  favoritesChrome: HomeFavoritesChromeCopy;
  pushPromptCopy: HomeNotificationPushPromptCopy;
  pushPromptA11yCopy: PushNotificationPromptModalProps['a11yCopy'];
};

export type HomeBlockStatus = {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
};

export type HomeBackendViewModelResult = {
  vm: HomeViewModel;
  isInitialLoading: boolean;
  isFetching: boolean;
  isAllEmpty: boolean;
  canLoadMoreRecommendations: boolean;
  onLoadMoreRecommendations: () => void;
  onRetryAll: () => void;
  status: {
    subcategories: HomeBlockStatus;
    featured: HomeBlockStatus;
    accordion: HomeBlockStatus;
    recommendations: HomeBlockStatus;
    reels: HomeBlockStatus;
    promoSlot: HomeBlockStatus;
  };
};

