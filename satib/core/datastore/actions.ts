import type { AppState, FamousSearchQuery, PaymosItem } from './types';

export type DataStoreAction =
  | { type: 'settings/merge'; payload: Partial<AppState['settings']> }
  | {
      type: 'chat/messageReceived';
      payload: { chatId: string; messageId: string };
    }
  | { type: 'notifications/setBadgeCount'; payload: { badgeCount: number } }
  | { type: 'famous/addSearchQuery'; payload: { query: FamousSearchQuery } }
  | { type: 'famous/removeSearchQuery'; payload: { query: FamousSearchQuery } }
  | { type: 'famous/clearSearchQueries' }
  | {
      type: 'famous/togglePinnedPaymosId';
      payload: { paymosId: string };
    }
  | {
      type: 'famous/mergePaymos';
      payload: { paymos: PaymosItem[] };
    }
  | { type: 'auth/forceLogout' };

export function settingsMerge(payload: Partial<AppState['settings']>): DataStoreAction {
  return { type: 'settings/merge', payload };
}

export function chatMessageReceived(params: {
  chatId: string;
  messageId: string;
}): DataStoreAction {
  return { type: 'chat/messageReceived', payload: params };
}

export function notificationsSetBadgeCount(badgeCount: number): DataStoreAction {
  return { type: 'notifications/setBadgeCount', payload: { badgeCount } };
}

export function famousAddSearchQuery(query: FamousSearchQuery): DataStoreAction {
  return { type: 'famous/addSearchQuery', payload: { query } };
}

export function famousRemoveSearchQuery(query: FamousSearchQuery): DataStoreAction {
  return { type: 'famous/removeSearchQuery', payload: { query } };
}

export function famousClearSearchQueries(): DataStoreAction {
  return { type: 'famous/clearSearchQueries' };
}

export function famousTogglePinnedPaymosId(paymosId: string): DataStoreAction {
  return {
    type: 'famous/togglePinnedPaymosId',
    payload: { paymosId },
  };
}

export function famousMergePaymos(paymos: PaymosItem[]): DataStoreAction {
  return {
    type: 'famous/mergePaymos',
    payload: { paymos },
  };
}

export function authForceLogout(): DataStoreAction {
  return { type: 'auth/forceLogout' };
}
