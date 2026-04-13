import type { PublishLogEntry } from './types';

export function appendPublishLogEntry(
  log: PublishLogEntry[],
  entry: Omit<PublishLogEntry, 'ts'> & { ts?: number },
  options?: { maxEntries?: number },
): PublishLogEntry[] {
  const maxEntries = options?.maxEntries ?? 200;
  const next: PublishLogEntry = {
    ...entry,
    ts: entry.ts ?? Date.now(),
  };
  const combined = [...log, next];
  if (combined.length <= maxEntries) {
    return combined;
  }
  return combined.slice(combined.length - maxEntries);
}
