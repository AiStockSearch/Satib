/**
 * Sentinel `chatId` for Expo → `push:received` when the push is not a chat thread.
 * `PushRouter` ignores `chatId` for `type === 'notification'` but `AppEventMap` requires a string.
 *
 * @see memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md § Data Contracts (Шина / Мост Expo)
 */
export const PUSH_NON_CHAT_CHAT_ID = '__global__' as const;
