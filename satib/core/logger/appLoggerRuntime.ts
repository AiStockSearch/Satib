import type { AppLogger } from './AppLogger';

let globalAppLogger: AppLogger | null = null;

export function setGlobalAppLogger(logger: AppLogger | null): void {
  globalAppLogger = logger;
}

export function getGlobalAppLogger(): AppLogger | null {
  return globalAppLogger;
}
