import type { AppState, FamousSearchQuery, PaymosItem } from './types';

export type DataStoreAction =
  | { type: 'settings/merge'; payload: Partial<AppState['settings']> }
  | {
      type: 'chat/messageReceived';
      payload: { chatId: string; messageId: string };
    }
  | { type: 'notifications/setBadgeCount'; payload: { badgeCount: number } }
  | { type: 'search/addQuery'; payload: { query: FamousSearchQuery } }
  | { type: 'search/removeQuery'; payload: { query: FamousSearchQuery } }
  | { type: 'search/clearQueries' }
  // Legacy aliases for backward compatibility during migration.
  | { type: 'famous/addSearchQuery'; payload: { query: FamousSearchQuery } }
  | { type: 'famous/removeSearchQuery'; payload: { query: FamousSearchQuery } }
  | { type: 'famous/clearSearchQueries' }
  | {
      type: 'famous/togglePinnedPaymosId';
      payload: { paymosId: string };
    }
  | {
      type: 'famous/setPinnedPaymosExplicit';
      payload: { paymosId: string; pinned: boolean };
    }
  | {
      type: 'famous/mergePaymos';
      payload: { paymos: PaymosItem[] };
    }
  | { type: 'famous/resetFavoritesLocal' }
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

export function searchAddQuery(query: FamousSearchQuery): DataStoreAction {
  return { type: 'search/addQuery', payload: { query } };
}

export function searchRemoveQuery(query: FamousSearchQuery): DataStoreAction {
  return { type: 'search/removeQuery', payload: { query } };
}

export function searchClearQueries(): DataStoreAction {
  return { type: 'search/clearQueries' };
}

export function famousTogglePinnedPaymosId(paymosId: string): DataStoreAction {
  return {
    type: 'famous/togglePinnedPaymosId',
    payload: { paymosId },
  };
}

/** Выравнивание закрепа под ответ сервера (арбитр после fetch/check/ошибки синка). */
export function famousSetPinnedPaymosExplicit(paymosId: string, pinned: boolean): DataStoreAction {
  return {
    type: 'famous/setPinnedPaymosExplicit',
    payload: { paymosId, pinned },
  };
}

export function famousMergePaymos(paymos: PaymosItem[]): DataStoreAction {
  return {
    type: 'famous/mergePaymos',
    payload: { paymos },
  };
}

/** Сброс закрепов и paymos избранного (смена пользователя / выход); saved searches не трогает. */
export function famousResetFavoritesLocal(): DataStoreAction {
  return { type: 'famous/resetFavoritesLocal' };
}

export function authForceLogout(): DataStoreAction {
  return { type: 'auth/forceLogout' };
}
