import { createSyncStorage } from './SyncStorage';

describe('SyncStorage (MMKV + TTL JSON wrapper)', () => {
  it('setJson/getJson без TTL работает', () => {
    const storage = createSyncStorage({ id: 'test.default' });
    storage.setJson('k1', { a: 1 });

    const v = storage.getJson<{ a: number }>('k1');
    expect(v).toEqual({ a: 1 });
  });

  it('setJson/getJson с TTL возвращает null после истечения', async () => {
    const storage = createSyncStorage({ id: 'test.ttl' });

    storage.setJson('k2', { ok: true }, { ttlMs: 50 });
    expect(storage.getJson<{ ok: boolean }>('k2')).toEqual({ ok: true });

    await new Promise((r) => setTimeout(r, 60));

    expect(storage.getJson<{ ok: boolean }>('k2')).toBeNull();
  });

  it('getJson для несуществующего ключа возвращает null', () => {
    const storage = createSyncStorage({ id: 'test.miss' });
    expect(storage.getJson<unknown>('missing')).toBeNull();
  });
});

