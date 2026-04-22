import type { ChatRealtimeEventMap } from './chatRealtimeEvents.types';

type ChatRealtimeEventName = keyof ChatRealtimeEventMap;
type ChatRealtimeEventHandler<E extends ChatRealtimeEventName> = (payload: ChatRealtimeEventMap[E]) => void;

/**
 * Локальная шина для домена чат-realtime (Socket.IO → UI).
 * Отдельно от `AppEventMap`, чтобы не раздувать глобальную карту событий.
 */
export class ChatRealtimeBus {
  private handlers = new Map<ChatRealtimeEventName, Set<(payload: unknown) => void>>();

  on<E extends ChatRealtimeEventName>(event: E, handler: ChatRealtimeEventHandler<E>): () => void {
    const set = this.handlers.get(event) ?? new Set<(payload: unknown) => void>();
    set.add(handler as (payload: unknown) => void);
    this.handlers.set(event, set);

    return () => {
      set.delete(handler as (payload: unknown) => void);
    };
  }

  emit<E extends ChatRealtimeEventName>(event: E, payload: ChatRealtimeEventMap[E]): void {
    const set = this.handlers.get(event);
    if (!set) return;
    Array.from(set).forEach((h) => {
      h(payload);
    });
  }
}

export const chatRealtimeBus = new ChatRealtimeBus();
