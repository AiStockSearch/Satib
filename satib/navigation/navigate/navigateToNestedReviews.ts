import type { NavigationProp } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';
import type { AppStackParamList } from '../types';

export type OpenReviewsParams = NonNullable<AppStackParamList['Reviews']>;

/**
 * Открыть экран отзывов из App Stack (Details и т.д.): Profile → Reviews.
 * Через `rootNavigationRef` — устойчивее для вложенного стека, чем прямой `navigation.navigate` с некоторых экранов.
 */
export function navigateToNestedReviews(
  navigation: NavigationProp<AppStackParamList>,
  params: OpenReviewsParams
): void {
  if (rootNavigationRef.isReady()) {
    rootNavigationRef.navigate(
      'App',
      {
        screen: APP_ROUTER.Profile,
        params: {
          screen: APP_ROUTER.Reviews,
          params,
        },
      } as never
    );
    return;
  }

  navigation.navigate(
    APP_ROUTER.Profile,
    {
      screen: APP_ROUTER.Reviews,
      params,
    } as never
  );
}

