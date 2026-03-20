import React, { useEffect, useMemo, useReducer } from 'react';
import type { EventBus } from '../events/EventBus';
import { ConsoleLogger } from '../logger/ConsoleLogger';
import type { ILogger } from '../logger/Logger';
import type { IDataStore } from '../datastore/DataStore';
import { createDataStore } from '../datastore/DataStore';
import { createSyncStorage } from '../storage/SyncStorage';
import type { AppState } from '../datastore/types';
import type { AppEventMap } from '../events/events.types';
import { PushRouter } from '../push/PushRouter';
import { safeExecute } from '../logger/Logger';
import { authForceLogout, chatMessageReceived } from '../datastore/actions';
import { WebSocketManager } from '../ws/WebSocketManager';

type AppCore = {
  logger: ILogger;
  eventBus: EventBus;
  dataStore: IDataStore;
};

const AppCoreContext = React.createContext<AppCore | null>(null);

export function AppCoreProvider({
  children,
  eventBus,
}: {
  children: React.ReactNode;
  eventBus: EventBus;
}) {
  const logger = useMemo(
    () =>
      new ConsoleLogger({
        // debug отключаем по умолчанию: секреты и токены должны оставаться скрытыми.
        debugEnabled: false,
      }),
    []
  );

  const syncStorage = useMemo(() => createSyncStorage({ id: 'syncStorage.core' }), []);

  const dataStore = useMemo(
    () =>
      createDataStore({
        logger,
        syncStorage,
        storageKey: '@carelink/datastore/snapshot',
      }),
    [logger, syncStorage]
  );

  useEffect(() => {
    void dataStore.hydrate();
  }, [dataStore]);

  useEffect(() => {
    const pushRouter = new PushRouter({ eventBus });
    const wsManager = new WebSocketManager({ logger, eventBus });

    const unsubPush = eventBus.on('push:received', (meta) => {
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
    });

    const unsubChat = eventBus.on('chat:message_received', (payload) => {
      dataStore.dispatch(
        chatMessageReceived({
          chatId: payload.chatId,
          messageId: payload.messageId,
        })
      );
    });

    const unsubUnauthorized = eventBus.on('auth:unauthorized', () => {
      dataStore.dispatch(authForceLogout());
    });

    return () => {
      unsubPush();
      unsubChat();
      unsubUnauthorized();
      wsManager.dispose();
    };
  }, [eventBus, dataStore, logger]);

  const value: AppCore = useMemo(
    () => ({
      logger,
      eventBus,
      dataStore,
    }),
    [logger, eventBus, dataStore]
  );

  return <AppCoreContext.Provider value={value}>{children}</AppCoreContext.Provider>;
}

export function useAppCore(): AppCore {
  const ctx = React.useContext(AppCoreContext);
  if (!ctx) throw new Error('AppCoreProvider is missing');
  return ctx;
}

export function useEventBusListener<E extends keyof AppEventMap>(
  event: E,
  handler: (payload: AppEventMap[E]) => void
): void {
  const { eventBus } = useAppCore();

  useEffect(() => {
    const unsubscribe = eventBus.on(event, handler);
    return unsubscribe;
  }, [eventBus, event, handler]);
}

export function useDataStoreSelector<T>(selector: (state: AppState) => T): T {
  const { dataStore } = useAppCore();
  const [selected, setSelected] = useReducer(
    (_: T, next: T) => next,
    undefined as unknown as T,
    () => selector(dataStore.getSnapshot())
  );

  useEffect(() => {
    return dataStore.subscribe((next) => {
      setSelected(selector(next));
    });
  }, [dataStore, selector]);

  return selected;
}
