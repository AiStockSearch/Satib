import React, { useEffect, useMemo, useReducer } from 'react';
import type { EventBus } from '@/core/events';
import type { ILogger } from '@/core/logger';
import type { IDataStore } from '@/core/datastore/DataStore';
import type { AppState } from '../datastore/types';
import type { AppEventMap } from '../events/events.types';
import { createAppCoreRuntime } from '@/core/application';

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
  const runtime = useMemo(() => createAppCoreRuntime({ eventBus }), [eventBus]);

  useEffect(() => {
    runtime.start();
    return () => {
      runtime.dispose();
    };
  }, [runtime]);

  const value: AppCore = useMemo(
    () => ({
      logger: runtime.logger,
      eventBus,
      dataStore: runtime.dataStore,
    }),
    [runtime, eventBus]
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
