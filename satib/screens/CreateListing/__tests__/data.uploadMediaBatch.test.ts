import { uploadMediaBatch } from '../data/upload-media-batch/uploadMediaBatch';

function item(id: string) {
  return { id, kind: 'photo' as const, localUri: `file://${id}.jpg` };
}

describe('uploadMediaBatch', () => {
  it('uploads all items with concurrency 2', async () => {
    const calls: string[] = [];
    const res = await uploadMediaBatch({
      items: [item('a'), item('b'), item('c')],
      concurrency: 2,
      uploadOne: async (i) => {
        calls.push(i.id);
        return { serverId: `srv-${i.id}` };
      },
    });

    expect(Object.keys(res.failedById)).toHaveLength(0);
    expect(res.uploadedById.a?.serverId).toBe('srv-a');
    expect(res.uploadedById.b?.serverId).toBe('srv-b');
    expect(res.uploadedById.c?.serverId).toBe('srv-c');
    expect(calls.sort()).toEqual(['a', 'b', 'c']);
  });

  it('returns failedById for rejected uploads', async () => {
    const res = await uploadMediaBatch({
      items: [item('a'), item('b')],
      concurrency: 3,
      uploadOne: async (i) => {
        if (i.id === 'b') throw new Error('nope');
        return { serverId: `srv-${i.id}` };
      },
    });

    expect(res.uploadedById.a?.serverId).toBe('srv-a');
    expect(res.uploadedById.b).toBeUndefined();
    expect(res.failedById.b).toBe('nope');
  });

  it('calls onItemSettled three times with ok true when uploadOne resolves sequentially', async () => {
    const settled: Array<{ id: string; ok: boolean }> = [];
    await uploadMediaBatch({
      items: [item('a'), item('b'), item('c')],
      concurrency: 1,
      uploadOne: async (i) => ({ serverId: `srv-${i.id}` }),
      onItemSettled: (it, result) => {
        settled.push({
          id: it.id,
          ok: result.ok,
        });
        if (result.ok) {
          expect(result.uploaded).toEqual({ serverId: `srv-${it.id}` });
        }
      },
    });

    expect(settled).toHaveLength(3);
    expect(settled.every((s) => s.ok)).toBe(true);
    expect(settled.map((s) => s.id)).toEqual(['a', 'b', 'c']);
  });

  it('calls onItemSettled with ok false when the second upload fails', async () => {
    const settled: Array<{ id: string; result: { ok: true } | { ok: false; error: string } }> = [];
    await uploadMediaBatch({
      items: [item('a'), item('b'), item('c')],
      concurrency: 1,
      uploadOne: async (i) => {
        if (i.id === 'b') throw new Error('second failed');
        return { serverId: `srv-${i.id}` };
      },
      onItemSettled: (it, result) => {
        settled.push({
          id: it.id,
          result: result.ok ? { ok: true } : { ok: false, error: result.error },
        });
      },
    });

    expect(settled).toHaveLength(3);
    expect(settled[0]?.result).toEqual({ ok: true });
    expect(settled[1]).toEqual({
      id: 'b',
      result: { ok: false, error: 'second failed' },
    });
    expect(settled[2]?.result).toEqual({ ok: true });
  });

  it('can be used to retry only failed items', async () => {
    const failedOnce = new Set(['b']);

    const first = await uploadMediaBatch({
      items: [item('a'), item('b'), item('c')],
      concurrency: 2,
      uploadOne: async (i) => {
        if (failedOnce.has(i.id)) {
          failedOnce.delete(i.id);
          throw new Error('temp');
        }
        return { serverId: `srv-${i.id}` };
      },
    });

    expect(first.failedById.b).toBe('temp');

    const retryItems = Object.keys(first.failedById).map((id) => item(id));
    const retry = await uploadMediaBatch({
      items: retryItems,
      concurrency: 1,
      uploadOne: async (i) => ({ serverId: `srv-${i.id}` }),
    });

    expect(Object.keys(retry.failedById)).toHaveLength(0);
    expect(retry.uploadedById.b?.serverId).toBe('srv-b');
  });
});

