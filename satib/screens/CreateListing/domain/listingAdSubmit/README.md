# listingAdSubmit — фаза PERSIST объявления

Не-UI контур после подготовки медиа: **координаты → `resolveLocation` → сборка DTO → `createAd` / `updateAd`**.

## Фазы пайплайна (см. RFC)

1. **MEDIA** — `runListingAdMediaPhases` (ensure → `buildUploadPlan` → `uploadMediaBatch`, merge `uploadedById`); порты: `mediaPorts.ts` / `defaultListingAdMediaPorts`.
2. **PERSIST** — `runListingAdPersistPhase`.
3. **UX** — toast, `PUBLISH_*`, `uiLog*` — в `usePublishListing` (оркестратор).

## Точка входа

- `runListingAdPersistPhase` — чистая async-функция; порты по умолчанию — `defaultListingAdPersistPorts` (`adsApi`).
- Хук: `satib/screens/CreateListing/hooks/usePublishListing.ts`.

## Документы

- `memory-bank/rfc/rfc-listing-ad-submit-pipeline-unification-2026-04-08.md`
