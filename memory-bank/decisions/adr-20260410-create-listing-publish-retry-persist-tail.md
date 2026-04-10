# ADR-20260410-create-listing-publish-retry-persist-tail: CreateListing — единый persist-хвост после успешной медиа-фазы (включая `retryFailed`)

**Date:** 2026-04-10  
**Status:** Accepted  
**Task:** `create-listing-edit-update-backend-sync-2026-04-10`  
**Triggered by:** /reflect (формализация решений `/build` v1)

## Context

В **`usePublishListing`** основной путь **`publish`** после успешной медиа-фазы вызывает **`runListingAdPersistPhase`** (POST create / PATCH update). Путь **`retryFailed`** после дозагрузки неудачных медиа ранее завершался **`PUBLISH_SUCCESS`** **без** вызова persist: пользователь видел успех, но **POST/PATCH** мог не выполняться — критичный разрыв для **edit/republish**.

Reducer уже мержит **`uploadedById`** через **`PUBLISH_MERGE_UPLOAD_RESULTS`**; до следующего рендера нужно передать в persist **ту же** полную карту, что получится после merge.

## Decision

**После успешного завершения медиа-фазы в `retryFailed` обязательно выполнять тот же persist-контур, что и в `publish`:** вынести общий **`runPersistTail`** (intent, `fullUploadedById`, dispatch/toast/log при успехе и при `blocked`/`failed`); **`fullUploadedById`** вычислять как **`{ ...publishState.uploadedById, ...mergedFromRetry }`**, согласованно с **`computeRetryPublishMerge`**. Не эмитить **`PUBLISH_SUCCESS`**, если persist завершился ошибкой или блокировкой.

## Alternatives Considered

### A — Только документировать как ограничение (rejected)

Оставить retry без PATCH. Отклонено: нарушает ожидание пользователя и QA.

### B — Дублировать логику persist в `retryFailed` вручную (rejected)

Высокий риск расхождения веток с `publish`.

### C — Общий `runPersistTail` + явный merge `uploadedById` (chosen)

DRY, один источник правды для toast и dispatch-событий.

## Consequences

**Positive:** сценарий «часть фото не залилась → retry» приводит к реальному сохранению объявления; Jest фиксирует контракт вызовов.

**Negative:** `retryFailed` получает дополнительные зависимости (как у `publish`); при изменении persist-контракта нужно обновлять один helper.

**Security impact:** low — те же авторизованные вызовы, что и в `publish`; логи без PII (существующая политика `listingWizard.publish.*`).

## References

- Related RFC (upload / `ad-image`): `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md`
- R&D: `memory-bank/creative/rnd-create-listing-edit-update-backend-sync-2026-04-10.md`
- Handoff (PATCH `photoOrder`): `memory-bank/backend-handoff-ads-patch-photo-order-2026-04-10.md`
- Код: `satib/screens/CreateListing/hooks/usePublishListing.ts`
- Предыдущий эпик pipeline: `memory-bank/rfc/rfc-listing-ad-submit-pipeline-unification-2026-04-08.md`
