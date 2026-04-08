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

