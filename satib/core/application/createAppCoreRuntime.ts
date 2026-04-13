import type { EventBus } from '@/core/events';
import { authForceLogout } from '@/core/datastore/actions';
import { createDataStore, type IDataStore } from '@/core/datastore/DataStore';
import { PushRouter } from '@/core/push/PushRouter';
import { createSyncStorage, type ISyncStorageAdapter } from '@/core/storage';
import { WebSocketManager, type WebSocketManagerDeps } from '@/core/ws/WebSocketManager';
import {
  ConsoleLogger,
  createAppLogger,
  clearFileLogHistory,
  createFileLogSink,
  createLoggerSinkFromILogger,
  setGlobalAppLogger,
  DEFAULT_LOGGER_FORENSIC_CONFIG,
  DEFAULT_LOGGER_ROTATION_CONFIG,
  safeExecute,
  type AppLogger,
  type ILogger,
} from '@/core/logger';

type AppCoreRuntimeDeps = {
  eventBus: EventBus;
  logger?: ILogger;
  syncStorage?: ISyncStorageAdapter;
  dataStore?: IDataStore;
  createWebSocketManager?: (deps: WebSocketManagerDeps) => Pick<WebSocketManager, 'dispose'>;
};

export type AppCoreRuntime = {
  logger: AppLogger;
  dataStore: IDataStore;
  start(): void;
  dispose(): void;
};

export function createAppCoreRuntime(deps: AppCoreRuntimeDeps): AppCoreRuntime {
  const sessionId = `sess-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const sessionStartedAt = new Date().toISOString();
  const logger: AppLogger = deps.logger
    ? createAppLogger({
        sinks: [createLoggerSinkFromILogger(deps.logger)],
        sessionId,
      })
    : createAppLogger({
        sinks: [
          createLoggerSinkFromILogger(
            new ConsoleLogger({
              // debug отключаем по умолчанию: секреты и токены должны оставаться скрытыми.
              debugEnabled: false,
            })
          ),
          createFileLogSink({
            fileName: 'app-log.txt',
            maxBytes: DEFAULT_LOGGER_ROTATION_CONFIG.maxBytes,
            maxFiles: DEFAULT_LOGGER_ROTATION_CONFIG.maxFiles,
          }),
        ],
        sensitiveSink: createFileLogSink({
          fileName: 'app-log-sensitive.txt',
          maxBytes: DEFAULT_LOGGER_ROTATION_CONFIG.maxBytes,
          maxFiles: DEFAULT_LOGGER_ROTATION_CONFIG.maxFiles,
        }),
        forensic: DEFAULT_LOGGER_FORENSIC_CONFIG,
        sessionId,
      });

  const syncStorage = deps.syncStorage ?? createSyncStorage({ id: 'syncStorage.core' });
  setGlobalAppLogger(logger);
  const dataStore =
    deps.dataStore ??
    createDataStore({
      logger,
      syncStorage,
      storageKey: '@carelink/datastore/snapshot',
    });

  const pushRouter = new PushRouter({ eventBus: deps.eventBus });
  const wsManagerFactory =
    deps.createWebSocketManager ??
    ((managerDeps: WebSocketManagerDeps) => new WebSocketManager(managerDeps));
  const wsManager = wsManagerFactory({ logger, eventBus: deps.eventBus });
  const unsubs: Array<() => void> = [];
  let started = false;

  const start = (): void => {
    if (started) return;
    started = true;

    logger.info('app.session.start', {
      sessionId,
      sessionStartedAt,
    });

    if (!deps.logger) {
      void clearFileLogHistory({
        fileName: 'app-log.txt',
        maxFiles: DEFAULT_LOGGER_ROTATION_CONFIG.maxFiles,
      });
      void clearFileLogHistory({
        fileName: 'app-log-sensitive.txt',
        maxFiles: DEFAULT_LOGGER_ROTATION_CONFIG.maxFiles,
      });
    }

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

    // chat:message_received: RQ invalidation only (useChatsQuerySyncOnChatEvents); DataStore unread — ADR вариант A.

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
    setGlobalAppLogger(null);
  };

  return {
    logger,
    dataStore,
    start,
    dispose,
  };
}
