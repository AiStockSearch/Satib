// Keep this barrel runtime-safe for tests and non-secure modules.
// Secure storage runtime (`expo-secure-store`) is exported from `@/core/storage/secure`.
export { createSyncStorage } from './SyncStorage';
export type { ISyncStorageAdapter } from './SyncStorage';
export type { ISecureStorageAdapter, SecureStorageKey } from './secure';
