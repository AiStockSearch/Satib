import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList, ChatStackParamList } from '../types';
import { navigateToHomeFeed } from './navigateToHomeFeed';

export type ChatStackNavigation = Pick<NativeStackNavigationProp<ChatStackParamList>, 'canGoBack' | 'goBack' | 'getParent'>;

type AppNavigation = NativeStackNavigationProp<AppStackParamList>;
type GetParent = () => AppNavigation | undefined | null;

export function navigateToHomeFeedFromChatStack(navigation: ChatStackNavigation): void;
export function navigateToHomeFeedFromChatStack(getParent: GetParent, canGoBack?: () => boolean, goBack?: () => void): void;
export function navigateToHomeFeedFromChatStack(
  arg: ChatStackNavigation | GetParent,
  canGoBack?: () => boolean,
  goBack?: () => void
): void {
  if (typeof arg === 'function') {
    const can = canGoBack?.() ?? false;
    if (can && goBack) {
      goBack();
      return;
    }
    const parent = arg();
    if (parent) navigateToHomeFeed(parent.navigate);
    return;
  }

  if (arg.canGoBack()) {
    arg.goBack();
    return;
  }

  const parent = arg.getParent<AppNavigation>();
  if (parent) navigateToHomeFeed(parent.navigate);
}

