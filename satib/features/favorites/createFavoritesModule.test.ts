import { QueryClient } from '@tanstack/react-query';

import { initialAppState } from '@/core/datastore/types';

import { createFavoritesModule } from './createFavoritesModule';
import { assertFavoritesModuleParams } from './favoritesModule.types';
import type { CreateFavoritesModuleParams } from './favoritesPorts.types';

const mockCreateFavoriteRemoteSync = jest.fn();

jest.mock('@/core/favorites/favoriteRemoteSync', () => ({
  createFavoriteRemoteSync: (...args: unknown[]) => mockCreateFavoriteRemoteSync(...args),
}));

function buildMinimalPorts(): CreateFavoritesModuleParams {
  const dataStore = {
    getSnapshot: jest.fn(() => initialAppState),
    subscribe: jest.fn(() => jest.fn()),
    dispatch: jest.fn(),
    hydrate: jest.fn(async () => undefined),
    persistSnapshot: jest.fn(),
  };

  const eventBus = {
    emit: jest.fn(),
    on: jest.fn(() => jest.fn()),
    once: jest.fn(() => jest.fn()),
  };

  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  const api = {
    check: jest.fn(async () => ({ isFavorite: false })),
    add: jest.fn(async () => ({ added: true })),
    remove: jest.fn(async () => ({ removed: true })),
  };

  return {
    dataStore,
    eventBus,
    queryClient,
    api,
  };
}

describe('createFavoritesModule', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCreateFavoriteRemoteSync.mockReturnValue({
      enqueue: jest.fn(),
      flushNow: jest.fn(),
      dispose: jest.fn(),
    });
  });

  it('returns a frozen module with version 1 and remoteSync', () => {
    const mod = createFavoritesModule(buildMinimalPorts());

    expect(Object.isFrozen(mod)).toBe(true);
    expect(mod.version).toBe(1);
    expect(Object.isFrozen(mod.remoteSync)).toBe(true);
    expect(typeof mod.remoteSync.enqueue).toBe('function');
    expect(typeof mod.remoteSync.flushNow).toBe('function');
  });

  it('wires createFavoriteRemoteSync with ports including api', () => {
    const ports = buildMinimalPorts();
    createFavoritesModule(ports);

    expect(mockCreateFavoriteRemoteSync).toHaveBeenCalledWith(
      expect.objectContaining({
        dataStore: ports.dataStore,
        queryClient: ports.queryClient,
        eventBus: ports.eventBus,
        api: ports.api,
      })
    );
  });

  it('remoteSync.enqueue and flushNow delegate to inner sync', () => {
    const innerEnqueue = jest.fn();
    const innerFlush = jest.fn();
    mockCreateFavoriteRemoteSync.mockReturnValue({
      enqueue: innerEnqueue,
      flushNow: innerFlush,
      dispose: jest.fn(),
    });

    const mod = createFavoritesModule(buildMinimalPorts());
    mod.remoteSync.enqueue(' x ');
    mod.remoteSync.flushNow('y');

    expect(innerEnqueue).toHaveBeenCalledWith(' x ');
    expect(innerFlush).toHaveBeenCalledWith('y');
  });

  it('dispose delegates to inner sync dispose', () => {
    const innerDispose = jest.fn();
    mockCreateFavoriteRemoteSync.mockReturnValue({
      enqueue: jest.fn(),
      flushNow: jest.fn(),
      dispose: innerDispose,
    });

    const mod = createFavoritesModule(buildMinimalPorts());
    mod.dispose();
    mod.dispose();

    expect(innerDispose).toHaveBeenCalledTimes(2);
  });

  it('assertFavoritesModuleParams throws when a port is missing', () => {
    const partial = { ...buildMinimalPorts(), api: undefined as unknown as CreateFavoritesModuleParams['api'] };

    expect(() => assertFavoritesModuleParams(partial)).toThrow(/missing port/);
  });
});
