import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList, ChatStackParamList } from '../types';
import { navigateToNotifications } from './navigateToNotifications';

export type ChatStackNavigationForNotifications = Pick<NativeStackNavigationProp<ChatStackParamList>, 'getParent'>;

type AppNavigation = NativeStackNavigationProp<AppStackParamList>;
type GetParent = () => AppNavigation | undefined | null;

export function navigateToNotificationsFromChatStack(
  navigation: ChatStackNavigationForNotifications,
  options?: { isSignedIn?: boolean }
): void;
export function navigateToNotificationsFromChatStack(
  getParent: GetParent,
  options?: { isSignedIn?: boolean }
): void;
export function navigateToNotificationsFromChatStack(
  arg: ChatStackNavigationForNotifications | GetParent,
  options?: { isSignedIn?: boolean }
): void {
  const parent = typeof arg === 'function' ? arg() : arg.getParent<AppNavigation>();
  if (parent) navigateToNotifications(parent.navigate, options);
}

