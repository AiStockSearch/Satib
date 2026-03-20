import type { EventBus } from '@/core/events/EventBus';
import type { ILogger } from '@/core/logger/Logger';
import { safeExecute } from '@/core/logger/Logger';

export type WebSocketLike = {
  close: () => void;
  send: (data: string) => void;
  onopen: null | (() => void);
  onclose: null | (() => void);
  onerror: null | ((e: unknown) => void);
  onmessage: null | ((e: { data: string }) => void);
};

export type WebSocketFactory = (url: string) => WebSocketLike;

export type WebSocketManagerDeps = {
  logger: ILogger;
  eventBus: EventBus;
  createWebSocket?: WebSocketFactory;
  poolSize?: number;
};

type WsEnvelope =
  | { type: 'chat_message'; chatId: string; messageId: string; createdAt?: string }
  | { type: string; [k: string]: unknown };

export class WebSocketManager {
  private readonly createWebSocket: WebSocketFactory;
  private readonly poolSize: number;
  private sockets: Array<WebSocketLike | null>;
  private urls: Array<string | null>;

  constructor(private readonly deps: WebSocketManagerDeps) {
    this.poolSize = deps.poolSize ?? 4;
    this.sockets = new Array(this.poolSize).fill(null);
    this.urls = new Array(this.poolSize).fill(null);
    this.createWebSocket =
      deps.createWebSocket ??
      ((url: string) => {
        return new WebSocket(url) as unknown as WebSocketLike;
      });
  }

  connect(slot: number, url: string): void {
    if (slot < 0 || slot >= this.poolSize) {
      this.deps.logger.error('ws.connect.invalid_slot', { slot, poolSize: this.poolSize });
      return;
    }

    if (this.urls[slot] === url && this.sockets[slot]) return;

    this.disconnect(slot);
    this.urls[slot] = url;

    const ws = this.createWebSocket(url);
    this.sockets[slot] = ws;

    ws.onmessage = (e) => {
      void safeExecute(
        this.deps.logger,
        async () => {
          this.handleMessage(e.data);
        },
        { event: 'ws.message', fields: { slot } }
      );
    };

    ws.onerror = () => {
      this.deps.logger.warn('ws.error', { slot });
    };

    ws.onclose = () => {
      // MVP: не делаем auto-reconnect, только логируем.
      this.deps.logger.info('ws.closed', { slot });
    };
  }

  switchChannel(slot: number, url: string): void {
    this.connect(slot, url);
  }

  disconnect(slot: number): void {
    const ws = this.sockets[slot];
    if (ws) {
      try {
        ws.close();
      } catch {
        // ignore
      }
    }
    this.sockets[slot] = null;
    this.urls[slot] = null;
  }

  dispose(): void {
    for (let i = 0; i < this.poolSize; i += 1) {
      this.disconnect(i);
    }
  }

  private handleMessage(raw: string): void {
    let parsed: WsEnvelope;
    try {
      parsed = JSON.parse(raw) as WsEnvelope;
    } catch {
      this.deps.logger.warn('ws.message.not_json', { rawLength: raw.length });
      return;
    }

    if (!parsed || typeof parsed !== 'object' || typeof parsed.type !== 'string') return;

    if (parsed.type === 'chat_message') {
      const msg = parsed as Extract<WsEnvelope, { type: 'chat_message' }>;
      if (!msg.chatId || !msg.messageId) return;
      this.deps.eventBus.emit('chat:message_received', {
        chatId: msg.chatId,
        messageId: msg.messageId,
        createdAt: msg.createdAt,
      });
      return;
    }
  }
}
