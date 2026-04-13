import { appendPublishLogEntry } from '../domain/publishEvents';

describe('appendPublishLogEntry', () => {
  it('drops oldest entries when appending would exceed maxEntries', () => {
    const max = 3;
    const baseTs = 1000;
    const log = [
      { id: 'a', ts: baseTs, kind: 'info' as const, messageKey: 'k.a' },
      { id: 'b', ts: baseTs + 1, kind: 'info' as const, messageKey: 'k.b' },
      { id: 'c', ts: baseTs + 2, kind: 'info' as const, messageKey: 'k.c' },
    ];

    const next = appendPublishLogEntry(
      log,
      { id: 'd', kind: 'success', messageKey: 'k.d', ts: baseTs + 3 },
      { maxEntries: max },
    );

    expect(next).toHaveLength(max);
    expect(next.map((e) => e.id)).toEqual(['b', 'c', 'd']);
    expect(next.map((e) => e.messageKey)).toEqual(['k.b', 'k.c', 'k.d']);
    expect(next[2]).toMatchObject({ id: 'd', kind: 'success', messageKey: 'k.d', ts: baseTs + 3 });
  });

  it('uses Date.now when ts is omitted', () => {
    const before = Date.now();
    const next = appendPublishLogEntry([], { id: 'x', kind: 'info', messageKey: 'k.x' });
    const after = Date.now();
    expect(next).toHaveLength(1);
    expect(next[0].ts).toBeGreaterThanOrEqual(before);
    expect(next[0].ts).toBeLessThanOrEqual(after);
  });
});
