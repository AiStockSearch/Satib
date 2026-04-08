/**
 * Не-UI контур отправки объявления после медиа-фазы (resolve → DTO → API).
 * @see memory-bank/rfc/rfc-listing-ad-submit-pipeline-unification-2026-04-08.md
 */

export type ListingAdSubmitIntent = { kind: 'create' } | { kind: 'update'; adId: string };

export type ListingAdPersistResult =
  | { kind: 'success' }
  | { kind: 'blocked'; reason: string }
  | { kind: 'failed'; error: unknown };
