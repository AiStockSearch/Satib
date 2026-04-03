import type { EventBus } from '@/core/events';
import { chatMessageReceived, authForceLogout } from '@/core/datastore/actions';
import { createDataStore, type IDataStore } from '@/core/datastore/DataStore';
import { PushRouter } from '@/core/push/PushRouter';
import { createSyncStorage, type ISyncStorageAdapter } from '@/core/storage';
import { WebSocketManager, type WebSocketManagerDeps } from '@/core/ws/WebSocketManager';
import { ConsoleLogger, safeExecute, type ILogger } from '@/core/logger';

type AppCoreRuntimeDeps = {
  eventBus: EventBus;
  logger?: ILogger;
  syncStorage?: ISyncStorageAdapter;
  dataStore?: IDataStore;
  createWebSocketManager?: (deps: WebSocketManagerDeps) => Pick<WebSocketManager, 'dispose'>;
};

export type AppCoreRuntime = {
  logger: ILogger;
  dataStore: IDataStore;
  start(): void;
  dispose(): void;
};

export function createAppCoreRuntime(deps: AppCoreRuntimeDeps): AppCoreRuntime {
  const logger =
    deps.logger ??
    new ConsoleLogger({
      // debug отключаем по умолчанию: секреты и токены должны оставаться скрытыми.
      debugEnabled: false,
    });

  const syncStorage = deps.syncStorage ?? createSyncStorage({ id: 'syncStorage.core' });
  const dataStore =
    deps.dataStore ??
    createDataStore({
      logger,
      syncStorage,
      storageKey: '@carelink/datastore/snapshot',
    });

  const pushRouter = new PushRouter({ eventBus: deps.eventBus });
  const wsManagerFactory =
    deps.createWebSocketManager ?? ((managerDeps: WebSocketManagerDeps) => new WebSocketManager(managerDeps));
  const wsManager = wsManagerFactory({ logger, eventBus: deps.eventBus });
  const unsubs: Array<() => void> = [];
  let started = false;

  const start = (): void => {
    if (started) return;
    started = true;

    void dataStore.hydrate();

    unsubs.push(
      deps.eventBus.on('push:received', (meta) => {
        void safeExecute(
          logger,
          async () => {
            pushRouter.route(meta);
          },
          {
            event: 'push.route',
            fields: { type: meta.type, chatId: meta.chatId, eventId: meta.eventId },
          }
        );
      })
    );

    unsubs.push(
      deps.eventBus.on('chat:message_received', (payload) => {
        dataStore.dispatch(
          chatMessageReceived({
            chatId: payload.chatId,
            messageId: payload.messageId,
          })
        );
      })
    );

    unsubs.push(
      deps.eventBus.on('auth:unauthorized', () => {
        dataStore.dispatch(authForceLogout());
      })
    );
  };

  const dispose = (): void => {
    if (!started) return;
    started = false;
    while (unsubs.length > 0) {
      const unsub = unsubs.pop();
      unsub?.();
    }
    wsManager.dispose();
  };

  return {
    logger,
    dataStore,
    start,
    dispose,
  };
}
