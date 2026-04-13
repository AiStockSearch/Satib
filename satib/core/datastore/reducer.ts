import type { AppState } from './types';
import { initialAppState } from './types';
import type { DataStoreAction } from './actions';

const MAX_PAYMOS = 150;

function serializeSearchQuery(query: AppState['search']['savedQueries'][number]): string {
  return typeof query === 'string' ? query.trim() : JSON.stringify(query);
}

export function reduceDataStore(state: AppState, action: DataStoreAction): AppState {
  switch (action.type) {
    case 'settings/merge':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    case 'chat/messageReceived': {
      const { chatId, messageId } = action.payload;
      const prevUnread = state.chat.unreadCountByChatId[chatId] ?? 0;
      return {
        ...state,
        chat: {
          unreadCountByChatId: {
            ...state.chat.unreadCountByChatId,
            [chatId]: prevUnread + 1,
          },
          lastMessageIdByChatId: {
            ...state.chat.lastMessageIdByChatId,
            [chatId]: messageId,
          },
        },
      };
    }

    case 'notifications/setBadgeCount':
      return {
        ...state,
        notifications: { badgeCount: action.payload.badgeCount },
      };

    case 'search/addQuery':
    case 'famous/addSearchQuery': {
      const { query } = action.payload;
      const normalized = serializeSearchQuery(query);
      if (!normalized) return state;

      const exists = state.search.savedQueries.some(
        (item) => serializeSearchQuery(item) === normalized
      );
      return {
        ...state,
        search: {
          ...state.search,
          savedQueries: exists ? state.search.savedQueries : [...state.search.savedQueries, query],
        },
      };
    }

    case 'search/removeQuery':
    case 'famous/removeSearchQuery': {
      const { query } = action.payload;
      const target = serializeSearchQuery(query);
      return {
        ...state,
        search: {
          ...state.search,
          savedQueries: state.search.savedQueries.filter((q) => serializeSearchQuery(q) !== target),
        },
      };
    }

    case 'search/clearQueries':
    case 'famous/clearSearchQueries':
      return {
        ...state,
        search: {
          ...state.search,
          savedQueries: [],
        },
      };

    case 'famous/togglePinnedPaymosId': {
      const { paymosId } = action.payload;
      const isPinned = state.famous.pinnedPaymosIds.includes(paymosId);
      return {
        ...state,
        famous: {
          ...state.famous,
          pinnedPaymosIds: isPinned
            ? state.famous.pinnedPaymosIds.filter((id) => id !== paymosId)
            : [...state.famous.pinnedPaymosIds, paymosId],
        },
      };
    }

    case 'famous/setPinnedPaymosExplicit': {
      const { paymosId, pinned } = action.payload;
      const currentlyPinned = state.famous.pinnedPaymosIds.includes(paymosId);
      if (pinned === currentlyPinned) return state;
      return {
        ...state,
        famous: {
          ...state.famous,
          pinnedPaymosIds: pinned
            ? [...new Set([...state.famous.pinnedPaymosIds, paymosId])]
            : state.famous.pinnedPaymosIds.filter((id) => id !== paymosId),
        },
      };
    }

    case 'famous/resetFavoritesLocal':
      return {
        ...state,
        famous: {
          paymos: [],
          pinnedPaymosIds: [],
        },
      };

    case 'famous/mergePaymos': {
      const mergedOrder = [...action.payload.paymos, ...state.famous.paymos];
      const seen = new Set<string>();
      const deduped: typeof state.famous.paymos = [];

      for (const item of mergedOrder) {
        if (!item?.id) continue;
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        deduped.push(item);
        if (deduped.length >= MAX_PAYMOS) break;
      }

      const paymosIdSet = new Set(deduped.map((p) => p.id));
      const pinnedPaymosIds = state.famous.pinnedPaymosIds.filter((id) => paymosIdSet.has(id));

      return {
        ...state,
        famous: {
          ...state.famous,
          paymos: deduped,
          pinnedPaymosIds,
        },
      };
    }

    case 'auth/forceLogout':
      return initialAppState;

    default:
      return state;
  }
}
