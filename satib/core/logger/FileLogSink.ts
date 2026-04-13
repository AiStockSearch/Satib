import * as FileSystem from 'expo-file-system';
import type { AppLogRecord, AppLogSink } from './AppLogger';
import { DEFAULT_LOGGER_ROTATION_CONFIG } from './loggerConfig';

export type FileLogFs = {
  getInfoAsync(path: string): Promise<{ exists: boolean; size?: number }>;
  makeDirectoryAsync(path: string, options?: { intermediates?: boolean }): Promise<void>;
  readAsStringAsync(path: string): Promise<string>;
  writeAsStringAsync(path: string, content: string): Promise<void>;
  deleteAsync(path: string, options?: { idempotent?: boolean }): Promise<void>;
};

const defaultFs: FileLogFs = {
  getInfoAsync: (path) => FileSystem.getInfoAsync(path),
  makeDirectoryAsync: (path, options) => FileSystem.makeDirectoryAsync(path, options),
  readAsStringAsync: (path) => FileSystem.readAsStringAsync(path),
  writeAsStringAsync: (path, content) => FileSystem.writeAsStringAsync(path, content),
  deleteAsync: (path, options) => FileSystem.deleteAsync(path, options),
};

export type FileLogSinkDeps = {
  fs?: FileLogFs;
  directory?: string;
  fileName: string;
  maxBytes?: number;
  maxFiles?: number;
};

type FileLogClearDeps = {
  fs?: FileLogFs;
  directory?: string;
  fileName: string;
  maxFiles?: number;
};

function resolveLogDirectory(directory?: string): string {
  const fsWithLegacyDirs = FileSystem as unknown as {
    cacheDirectory?: string;
    documentDirectory?: string;
  };
  return directory ?? `${fsWithLegacyDirs.cacheDirectory ?? fsWithLegacyDirs.documentDirectory ?? ''}logs`;
}

function buildRotatedPath(directory: string, fileName: string, index: number): string {
  if (index === 0) return `${directory}/${fileName}`;
  const dotIdx = fileName.lastIndexOf('.');
  if (dotIdx <= 0) return `${directory}/${fileName}.${index}`;
  const base = fileName.slice(0, dotIdx);
  const ext = fileName.slice(dotIdx);
  return `${directory}/${base}.${index}${ext}`;
}

export async function clearFileLogHistory(deps: FileLogClearDeps): Promise<void> {
  const fs = deps.fs ?? defaultFs;
  const directory = resolveLogDirectory(deps.directory);
  const maxFiles = deps.maxFiles ?? DEFAULT_LOGGER_ROTATION_CONFIG.maxFiles;

  try {
    await fs.makeDirectoryAsync(directory, { intermediates: true });
    for (let i = 0; i < maxFiles; i += 1) {
      await fs.deleteAsync(buildRotatedPath(directory, deps.fileName, i), { idempotent: true });
    }
  } catch {
    // fail-soft: history cleanup must not break app startup
  }
}

export function createFileLogSink(deps: FileLogSinkDeps): AppLogSink {
  const fs = deps.fs ?? defaultFs;
  const directory = resolveLogDirectory(deps.directory);
  const maxBytes = deps.maxBytes ?? DEFAULT_LOGGER_ROTATION_CONFIG.maxBytes;
  const maxFiles = deps.maxFiles ?? DEFAULT_LOGGER_ROTATION_CONFIG.maxFiles;

  const filePath = `${directory}/${deps.fileName}`;

  const rotatedPath = (index: number): string => {
    return buildRotatedPath(directory, deps.fileName, index);
  };

  const ensureDir = async (): Promise<void> => {
    await fs.makeDirectoryAsync(directory, { intermediates: true });
  };

  const rotate = async (): Promise<void> => {
    for (let i = maxFiles - 1; i >= 0; i -= 1) {
      const source = rotatedPath(i);
      const target = rotatedPath(i + 1);
      const sourceInfo = await fs.getInfoAsync(source);
      if (!sourceInfo.exists) continue;
      if (i + 1 >= maxFiles) {
        await fs.deleteAsync(source, { idempotent: true });
        continue;
      }
      const content = await fs.readAsStringAsync(source);
      await fs.writeAsStringAsync(target, content);
      await fs.deleteAsync(source, { idempotent: true });
    }
  };

  return {
    write: async (record: AppLogRecord): Promise<void> => {
      try {
        await ensureDir();
        const line = `${JSON.stringify(record)}\n`;
        const info = await fs.getInfoAsync(filePath);
        const currentSize = info.exists ? (info.size ?? 0) : 0;

        if (currentSize + line.length > maxBytes) {
          await rotate();
        }

        const existing = (await fs.getInfoAsync(filePath)).exists
          ? await fs.readAsStringAsync(filePath)
          : '';
        await fs.writeAsStringAsync(filePath, `${existing}${line}`);
      } catch {
        // fail-soft: sink issues must not break application flow
      }
    },
  };
}
