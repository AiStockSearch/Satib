import { attachChatsRealtimeSocketHandlers } from './chatsRealtime';
import { CHAT_REALTIME_INVALIDATE_EVENT_NAMES } from './chatsRealtimePayload';

function createMockSocket() {
  const handlers = new Map<string, Array<(p: unknown) => void>>();
  return {
    on(ev: string, fn: (p: unknown) => void) {
      const list = handlers.get(ev) ?? [];
      list.push(fn);
      handlers.set(ev, list);
    },
    off(ev: string, fn: (p: unknown) => void) {
      const list = handlers.get(ev) ?? [];
      handlers.set(
        ev,
        list.filter((x) => x !== fn)
      );
    },
    trigger(ev: string, payload: unknown) {
      (handlers.get(ev) ?? []).forEach((fn) => fn(payload));
    },
  };
}

describe('attachChatsRealtimeSocketHandlers', () => {
  it('registers each CHAT_REALTIME_INVALIDATE_EVENT_NAMES and forwards chatId to bump', () => {
    const bump = jest.fn();
    const socket = createMockSocket();

    const detach = attachChatsRealtimeSocketHandlers(
      socket as unknown as Parameters<typeof attachChatsRealtimeSocketHandlers>[0],
      bump
    );

    for (const ev of CHAT_REALTIME_INVALIDATE_EVENT_NAMES) {
      socket.trigger(ev, { chatId: 'c-1' });
    }
    expect(bump).toHaveBeenCalledTimes(CHAT_REALTIME_INVALIDATE_EVENT_NAMES.length);
    expect(bump).toHaveBeenCalledWith('c-1');

    detach();
  });

  it('passes chat_id snake_case to bump', () => {
    const bump = jest.fn();
    const socket = createMockSocket();
    attachChatsRealtimeSocketHandlers(
      socket as unknown as Parameters<typeof attachChatsRealtimeSocketHandlers>[0],
      bump
    );
    socket.trigger('chat:stateUpdated', { chat_id: 'state-2' });
    expect(bump).toHaveBeenCalledWith('state-2');
  });
});
