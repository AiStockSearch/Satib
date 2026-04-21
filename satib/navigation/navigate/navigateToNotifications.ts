import { APP_ROUTER } from '@/constants/ROUTER';
import { CommonActions } from '@react-navigation/native';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';

import type { AppStackParamList } from '../types';

type AppNavigate = (screen: keyof AppStackParamList, params?: AppStackParamList[keyof AppStackParamList]) => void;
type AppNavigation = { navigate: AppNavigate };
type NotificationAccessOptions = {
  isSignedIn?: boolean;
};

export function navigateToNotifications(appNavigate: AppNavigate): void;
export function navigateToNotifications(appNavigation: AppNavigation): void;
export function navigateToNotifications(appNavigate: AppNavigate, options?: NotificationAccessOptions): void;
export function navigateToNotifications(appNavigation: AppNavigation, options?: NotificationAccessOptions): void;
export function navigateToNotifications(
  arg: AppNavigate | AppNavigation,
  options?: NotificationAccessOptions
): void {
  if (options?.isSignedIn === false) {
    if (!rootNavigationRef.isReady()) return;
    rootNavigationRef.dispatch(CommonActions.navigate('Auth'));
    return;
  }
  const navigate = typeof arg === 'function' ? arg : arg.navigate;
  navigate(APP_ROUTER.Notifications);
}

