import { EventBus } from '@/core/events';
import type { IDataStore } from '@/core/datastore/DataStore';
import type { ILogger } from '@/core/logger';
import { createAppCoreRuntime } from './createAppCoreRuntime';

function createLoggerMock(): ILogger {
  return {
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
}

function createDataStoreMock(): IDataStore {
  const snapshot = {
    settings: {},
    chat: { unreadCountByChatId: {}, lastMessageIdByChatId: {} },
    notifications: { badgeCount: 0 },
    search: { savedQueries: [] },
    famous: { pinnedPaymosIds: [], paymos: [] },
  } as any;

  return {
    getSnapshot: () => snapshot,
    subscribe: () => () => undefined,
    dispatch: jest.fn(),
    hydrate: jest.fn(async () => undefined),
    persistSnapshot: jest.fn(),
  };
}

describe('createAppCoreRuntime', () => {
  it('uses injected dependencies and starts only once', () => {
    const eventBus = new EventBus();
    const logger = createLoggerMock();
    const dataStore = createDataStoreMock();
    const disposeWs = jest.fn();
    const wsFactory = jest.fn(() => ({ dispose: disposeWs }));

    const runtime = createAppCoreRuntime({
      eventBus,
      logger,
      dataStore,
      createWebSocketManager: wsFactory,
    });

    runtime.start();
    runtime.start();

    expect(dataStore.hydrate).toHaveBeenCalledTimes(1);
    expect(wsFactory).toHaveBeenCalledTimes(1);
    expect(logger.info).toHaveBeenCalledWith(
      'app.session.start',
      expect.objectContaining({
        sessionId: expect.stringMatching(/^sess-/),
        sessionStartedAt: expect.any(String),
      })
    );

    runtime.dispose();
    runtime.dispose();
    expect(disposeWs).toHaveBeenCalledTimes(1);
  });
});
