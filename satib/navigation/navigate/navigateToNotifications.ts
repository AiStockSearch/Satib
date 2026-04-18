import { APP_ROUTER } from '@/constants/ROUTER';

import type { AppStackParamList } from '../types';

type AppNavigate = (screen: keyof AppStackParamList, params?: AppStackParamList[keyof AppStackParamList]) => void;
type AppNavigation = { navigate: AppNavigate };

export function navigateToNotifications(appNavigate: AppNavigate): void;
export function navigateToNotifications(appNavigation: AppNavigation): void;
export function navigateToNotifications(arg: AppNavigate | AppNavigation): void {
  const navigate = typeof arg === 'function' ? arg : arg.navigate;
  navigate(APP_ROUTER.Notifications);
}

