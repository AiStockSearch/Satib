import { clearFileLogHistory, createFileLogSink, type FileLogFs } from '@/core/logger/FileLogSink';

function createFsMock(initial: Record<string, string> = {}, options?: { throwOnWrite?: boolean }): FileLogFs & {
  move: jest.Mock;
  append: jest.Mock;
} {
  const store = new Map<string, string>(Object.entries(initial));
  const move = jest.fn();
  const append = jest.fn();

  return {
    getInfoAsync: jest.fn(async (path: string) => ({
      exists: store.has(path),
      size: (store.get(path) ?? '').length,
    })),
    makeDirectoryAsync: jest.fn(async () => undefined),
    readAsStringAsync: jest.fn(async (path: string) => store.get(path) ?? ''),
    writeAsStringAsync: jest.fn(async (path: string, content: string) => {
      if (options?.throwOnWrite) throw new Error('write_failed');
      const previous = store.get(path);
      if (previous && content.startsWith(previous)) {
        append(path, content.slice(previous.length));
      } else if (previous) {
        move(previous, content);
      }
      store.set(path, content);
    }),
    deleteAsync: jest.fn(async (path: string) => {
      store.delete(path);
    }),
    move,
    append,
  };
}

describe('FileLogSink rotation', () => {
  it('rotates when file exceeds max size', async () => {
    const fs = createFsMock({
      '/logs/app-log.txt': 'x'.repeat(530),
      '/logs/app-log.1.txt': 'older',
    });

    const sink = createFileLogSink({
      fs,
      directory: '/logs',
      fileName: 'app-log.txt',
      maxBytes: 500,
      maxFiles: 3,
    });

    await sink.write({
      event: 'ui.action',
      level: 'info',
      ts: '2026-04-13T00:00:00.000Z',
      sensitiveLogged: false,
    });

    expect(fs.readAsStringAsync).toHaveBeenCalledWith('/logs/app-log.txt');
    expect(fs.writeAsStringAsync).toHaveBeenCalled();
  });

  it('never throws when fs write fails', async () => {
    const fs = createFsMock({}, { throwOnWrite: true });
    const sink = createFileLogSink({
      fs,
      directory: '/logs',
      fileName: 'app-log.txt',
      maxBytes: 500,
      maxFiles: 3,
    });

    await expect(
      sink.write({
        event: 'app.error',
        level: 'error',
        ts: '2026-04-13T00:00:00.000Z',
        sensitiveLogged: false,
      })
    ).resolves.toBeUndefined();
  });

  it('clears base and rotated files on startup cleanup', async () => {
    const fs = createFsMock({
      '/logs/app-log.txt': 'current',
      '/logs/app-log.1.txt': 'old-1',
      '/logs/app-log.2.txt': 'old-2',
    });

    await clearFileLogHistory({
      fs,
      directory: '/logs',
      fileName: 'app-log.txt',
      maxFiles: 3,
    });

    expect(fs.deleteAsync).toHaveBeenCalledWith('/logs/app-log.txt', { idempotent: true });
    expect(fs.deleteAsync).toHaveBeenCalledWith('/logs/app-log.1.txt', { idempotent: true });
    expect(fs.deleteAsync).toHaveBeenCalledWith('/logs/app-log.2.txt', { idempotent: true });
  });
});
