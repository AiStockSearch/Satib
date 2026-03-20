import type { ILogger } from '@/core/logger/Logger';
import { EventBus } from '@/core/events/EventBus';
import { WebSocketManager } from './WebSocketManager';

function createTestLogger(): ILogger {
  return {
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
}

class FakeWebSocket {
  onopen: null | (() => void) = null;
  onclose: null | (() => void) = null;
  onerror: null | ((e: unknown) => void) = null;
  onmessage: null | ((e: { data: string }) => void) = null;

  close = jest.fn();
  send = jest.fn();

  emitMessage(data: string) {
    this.onmessage?.({ data });
  }
}

describe('WebSocketManager (MVP)', () => {
  it('emits chat:message_received on chat_message JSON', () => {
    const logger = createTestLogger();
    const eventBus = new EventBus();

    const sockets: FakeWebSocket[] = [];
    const createWebSocket = () => {
      const ws = new FakeWebSocket();
      sockets.push(ws);
      return ws;
    };

    const mgr = new WebSocketManager({
      logger,
      eventBus,
      createWebSocket,
      poolSize: 1,
    });

    const handler = jest.fn();
    eventBus.on('chat:message_received', handler);

    mgr.connect(0, 'wss://example.test');
    sockets[0].emitMessage(
      JSON.stringify({
        type: 'chat_message',
        chatId: 'c1',
        messageId: 'm1',
        createdAt: '2026-03-18T00:00:00.000Z',
      }),
    );

    expect(handler).toHaveBeenCalledWith({
      chatId: 'c1',
      messageId: 'm1',
      createdAt: '2026-03-18T00:00:00.000Z',
    });
  });

  it('ignores non-JSON messages', () => {
    const logger = createTestLogger();
    const eventBus = new EventBus();

    const sockets: FakeWebSocket[] = [];
    const createWebSocket = () => {
      const ws = new FakeWebSocket();
      sockets.push(ws);
      return ws;
    };

    const mgr = new WebSocketManager({
      logger,
      eventBus,
      createWebSocket,
      poolSize: 1,
    });

    const handler = jest.fn();
    eventBus.on('chat:message_received', handler);

    mgr.connect(0, 'wss://example.test');
    sockets[0].emitMessage('not-json');

    expect(handler).not.toHaveBeenCalled();
  });
});

