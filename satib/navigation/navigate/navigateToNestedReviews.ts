import type { NavigationProp } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';
import { createAuthGate } from '@/navigation/auth/authGate';
import type { AppStackParamList } from '../types';

export type OpenReviewsParams = NonNullable<AppStackParamList['Reviews']>;

/**
 * Открыть экран отзывов из App Stack (Details и т.д.): Profile → Reviews.
 * Через `rootNavigationRef` — устойчивее для вложенного стека, чем прямой `navigation.navigate` с некоторых экранов.
 */
export function navigateToNestedReviews(
  navigation: NavigationProp<AppStackParamList>,
  params: OpenReviewsParams,
  options?: { isSignedIn?: boolean }
): void {
  const authGate = createAuthGate({
    isSignedIn: options?.isSignedIn !== false,
    navigateToAuth: () => {
      if (!rootNavigationRef.isReady()) {
        navigation.dispatch(CommonActions.navigate('Auth'));
        return;
      }
      rootNavigationRef.dispatch(CommonActions.navigate('Auth'));
    },
  });
  let handled = false;
  authGate.guardRoute(APP_ROUTER.Profile, () => {
    handled = true;
  });
  if (!handled) return;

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

