import type { AppEventMap } from './events.types';

type AppEventName = keyof AppEventMap;
type AppEventHandler<E extends AppEventName> = (payload: AppEventMap[E]) => void;

export class EventBus {
  private handlers = new Map<AppEventName, Set<(payload: unknown) => void>>();

  on<E extends AppEventName>(event: E, handler: AppEventHandler<E>): () => void {
    const set = this.handlers.get(event) ?? new Set<(payload: unknown) => void>();
    set.add(handler as (payload: unknown) => void);
    this.handlers.set(event, set);

    return () => {
      set.delete(handler as (payload: unknown) => void);
    };
  }

  once<E extends AppEventName>(event: E, handler: AppEventHandler<E>): () => void {
    const unsubscribe = this.on(event, (payload) => {
      handler(payload);
      unsubscribe();
    });
    return unsubscribe;
  }

  emit<E extends AppEventName>(event: E, payload: AppEventMap[E]): void {
    const set = this.handlers.get(event);
    if (!set) return;

    // Важно: копируем список обработчиков, чтобы unsubscribe внутри handler не ломал итерацию.
    Array.from(set).forEach((h) => {
      h(payload);
    });
  }
}
