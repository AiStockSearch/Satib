import type { EventBus } from '@/core/events';
import type { AppEventMap } from '@/core/events/events.types';
import { parseFavoriteAdIdsFromPayload } from '@/core/favorites/parseFavoriteAdIdsFromPayload';

export type PushMeta = AppEventMap['push:received'];

export type PushRouterDeps = {
  eventBus: EventBus;
};

export class PushRouter {
  constructor(private readonly deps: PushRouterDeps) {}

  route(meta: PushMeta): void {
    if (meta.type === 'chat_message') {
      const messageId =
        typeof meta.payload?.messageId === 'string'
          ? meta.payload.messageId
          : (meta.eventId ?? 'unknown');

      this.deps.eventBus.emit('chat:message_received', {
        chatId: meta.chatId,
        messageId,
        createdAt: meta.createdAt,
      });
      return;
    }

    if (meta.type === 'notification') {
      this.deps.eventBus.emit('notifications:invalidate', undefined);
      return;
    }

    if (meta.type === 'search_update') {
      this.deps.eventBus.emit('search:invalidate', undefined);
      return;
    }

    if (meta.type === 'my_ads_update') {
      this.deps.eventBus.emit('my-ads:invalidate', undefined);
      return;
    }

    if (meta.type === 'favorite_update' || meta.type === 'favorites_update') {
      const adIds = parseFavoriteAdIdsFromPayload(meta.payload);
      this.deps.eventBus.emit('favorites:reconcile_request', adIds?.length ? { adIds } : undefined);
      return;
    }

    // Unknown/other → for MVP invalidate settings as a safe fallback.
    this.deps.eventBus.emit('settings:invalidate', undefined);
  }
}
