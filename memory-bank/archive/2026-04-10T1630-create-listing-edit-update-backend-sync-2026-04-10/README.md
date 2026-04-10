# TASK ARCHIVE: create-listing-edit-update-backend-sync-2026-04-10

## METADATA
- **Task ID:** `create-listing-edit-update-backend-sync-2026-04-10`
- **Date:** 2026-04-10
- **Complexity:** Level 2
- **Archive path:** `memory-bank/archive/2026-04-10T1630-create-listing-edit-update-backend-sync-2026-04-10/`

## SUMMARY
После успешного retry медиа в `retryFailed` выполняется тот же persist-хвост, что и в `publish` (`runPersistTail` / `runListingAdPersistPhase`), с полным merge `uploadedById`; устранён ложный `PUBLISH_SUCCESS` без PATCH/POST. Документирован handoff по `photoOrder` при PATCH.

## PROBLEM
`retryFailed` мог завершаться успехом без вызова persist; расхождения с бэкендом по полям draft — частично в follow-up (MA-RP / getAdDetails).

## REQUIREMENTS (v1)
- DRY `runPersistTail`; `fullUploadedById` после merge.
- Jest: retry → persist 1×; persist failed → нет success toast/state.
- Handoff: пустой `photoOrder` / PATCH.

## IMPLEMENTATION
- `usePublishListing.ts`: общий хвост после медиа; guard `merge_missing`.
- `usePublishListing.test.tsx`.
- `backend-handoff-ads-patch-photo-order-2026-04-10.md`.

## TESTING
- Jest `usePublishListing.test.tsx` — green на момент закрытия.

## FOLLOW-UPS
- CL-US-B1… в `tasks.md` (getAdDetails, countryCode, toast update vs create, контракт PATCH) — не в этом архиве.

## REFERENCES
- Reflection: `reflection-create-listing-edit-update-backend-sync-2026-04-10-snapshot.md`
- ADR: `adr-20260410-create-listing-publish-retry-persist-tail-snapshot.md`
- R&D: `rnd-create-listing-edit-update-backend-sync-2026-04-10-snapshot.md`
- Handoff: `backend-handoff-ads-patch-photo-order-2026-04-10-snapshot.md`
- Tasks excerpt: `tasks-2026-04-10-create-listing-edit-update-backend-sync-excerpt.md`
- Progress excerpt: `progress-2026-04-10-batch-excerpt.md`
