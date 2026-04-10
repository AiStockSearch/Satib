# RFC: Upload изображений на сервер (avatar / ad-image / review-image) — единый контракт и wiring в mobile

**Date:** 2026-04-08  
**Updated:** 2026-04-10 (`/sync_rfc`: link graph, as-implemented scope, dev observation `ad-image` response)  
**Task ID:** `files-upload-images-2026-04-08`  
**Status:** draft (mobile: `filesApi` + publish wiring — **есть**; **блокер:** контракт ответа `ad-image`/`review-image` на dev — см. § Backend)  
**Owner:** mobile (Satib RN)

## Summary

Оформить и довести до production-ready **единый** контур загрузки изображений для:

- `avatar` — аватар пользователя (userId определяется на backend по auth),
- `ad-image` — изображения объявления (привязка к `adId`),
- `review-image` — изображения отзыва (привязка к `reviewId`).

**As-implemented (2026-04-10):** в `satib/api/files/` есть **`filesApi.uploadFile`** (multipart, нормализация ответа, Jest). В **`usePublishListing`** `uploadOne` вызывает **`filesApi`** для batch медиа визарда. Доменный контур **`runListingAdMediaPhases`** / **`uploadMediaBatch`** без изменений по смыслу RFC.

**Открытый зазор:** на **`dev.satib.uz`** для **`ad-image`** после **HTTP 201** тело ответа содержит только **`url`**, без **`id`** → клиент отклоняет ответ (`Upload response missing id`) и batch падает целиком — см. R&D **`rnd-files-upload-ad-image-response-id-vs-url-2026-04-10`**. Аватарный UI **`AvatarUpload`** по-прежнему может быть без сетевого upload (Phase 3 RFC).

## Problem / Goal

### Problem

- ~~В `satib/api/` отсутствует модуль multipart upload~~ → **снято:** `satib/api/files/*`.
- В UI (**`AvatarUpload`**) по-прежнему возможен только выбор файла без единого сетевого слоя “выбрал → ensure URI → upload → server ref” (Phase 3).
- Для **`ad-image`**: интеграция с endpoint **есть**, но **фактический JSON-ответ на dev** расходится с требованием **`id`** для **`photoOrder`** / persist.

### Goal

- Сохранить единый модуль **`filesApi`** с контрактом **`UploadFileResponseDto.id`** как канонический server ref для **`ad-image`** / **`review-image`**; **`avatar`** допускает surrogate **`id := url`** в нормализаторе при отсутствии `id`.
- Зафиксировать с бэкендом тело ответа **201** (поля `id`, `url`, альтернативные ключи `fileId` / `file_id`) и закрыть зазор dev (**см. R&D**).
- Подключить тот же контракт к **`AvatarUpload`** и **`review-image`** (Phase 3–4), без сетевой логики в презентации.

## Non-goals

- Реализация backend эндпоинтов или изменение swagger на стороне сервера.
- Перевод всего визарда CreateListing на новую навигационную структуру (это отдельные RFC/задачи).
- Полный персист черновика между рестартами приложения (отдельный scope).

## Document links

- **task_id:** `files-upload-images-2026-04-08`
- **RFC file:** `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260410-create-listing-publish-retry-persist-tail.md` — persist после retry в publish-flow (связанный контур CreateListing; не про форму upload-ответа)
- **R&D:**
  - `memory-bank/creative/rnd-files-upload-ad-image-response-id-vs-url-2026-04-10.md` — ответ только `{ url }` vs необходимость **`id`** для **`photoOrder`**
  - `memory-bank/creative/rnd-listing-ad-submit-pipeline-unification-2026-04-08.md` — phased pipeline + terminal
  - `memory-bank/creative/rnd-create-listing-edit-update-backend-sync-2026-04-10.md` — edit/republish + PATCH / медиа
- **Backend / contracts:** `memory-bank/backend-handoff-ads-patch-photo-order-2026-04-10.md` — **`photoOrder`** и вопросы к PATCH; дополнить блоком **тело ответа `POST /files/upload`** после согласования с API
- **Feature hub:** —
- **Product brief:** —
- **Impact map:** § **Scope & Impact Analysis** (this file)
- **Test matrix:** § **Definition of Done** + `satib/api/files/filesApi.test.ts`
- **Runbook:** —
- **Engineering changelog:** `memory-bank/decisionLog.md` (R&D `files-upload-ad-image`, sync RFC 2026-04-10), `memory-bank/progress.md` при необходимости
- **PR / commits:** —
- **Archive (when done):** —
- **Upstream / sibling RFC:** `memory-bank/rfc/rfc-listing-wizard-create-listing-structure-batch-upload-2026-04-06.md` — batch-upload на publish
- **Contracts (internal ports):** `memory-bank/features/listing-ad-submit-pipeline-unification-2026-04-08/contracts.md`

## Architecture decisions (related)

- **ADR-20260410-create-listing-publish-retry-persist-tail** — после успешной медиа-фазы в **`retryFailed`** обязателен тот же persist-хвост, что и в **`publish`**; важно, чтобы **`uploadedById`** содержал валидные **`serverId`** с upload (зависит от контракта § Backend).

## Scope & Impact Analysis (code map)

### Existing (reusable)

- **CreateListing media pipeline**
  - `satib/screens/CreateListing/domain/listingAdSubmit/runListingAdMediaPhases.ts`
  - `satib/screens/CreateListing/domain/listingAdSubmit/mediaPorts.ts` (default ports, cleanupTempFiles)
  - `satib/screens/CreateListing/domain/build-upload-plan/*`
  - `satib/screens/CreateListing/data/upload-media-batch/uploadMediaBatch.ts`
  - `satib/screens/CreateListing/data/ensure-uploadable-file-uri/ensureUploadableFileUri.ts`
- **Ads API**
  - `satib/api/ads/adsApi.ts`, `ads.types.ts`, `adsEndpoints.ts`
  - Important: `UpdateAdDto.photoOrder: string[]` already exists.

### Implemented (mobile, 2026-04-08 — 2026-04-10)

- `satib/api/files/` — **`files.types.ts`**, **`filesEndpoints.ts`**, **`filesApi.ts`**, **`filesApi.test.ts`**, **`index.ts`**
- `satib/screens/CreateListing/hooks/usePublishListing.ts` — **`filesApi.uploadFile`** в **`uploadOne`** для **`ad-image`**

### Still missing / follow-up

- React Query hooks для upload — только если понадобится отдельно от визарда; сейчас не обязательны.
- **Phase 3–4 RFC:** сеть для **`AvatarUpload`** и **`review-image`**.
- **Backend:** стабильное тело ответа с **`id`** для **`ad-image`** / **`review-image`** (см. § Backend contract assumptions).

### Touch points (wiring)

- `satib/screens/CreateListing/hooks/usePublishListing.ts` — передать `uploadOne` (реализация через `filesApi`) в `runListingAdMediaPhases`.
- `satib/components/Molecules/AvatarUpload/*` — добавить connected/hook для вызова upload (или отдельный флоу на уровне settings/profile).
- `satib/api/reviews/*` и UI для отзывов — подключить `review-image` через тот же `filesApi` (точный экран/форма определяется при /step2_scan для reviews зоны).

## Data Contracts & Types

### Canonical mobile types (to implement in `satib/api/files/files.types.ts`)

```ts
export type UploadFileTarget =
  | { type: 'avatar' }
  | { type: 'ad-image'; adId: string }
  | { type: 'review-image'; reviewId: string };

export type UploadFileInput = {
  fileUri: string; // MUST be file:// by the time it reaches transport
  fileName?: string;
  mimeType?: string;
  sizeBytes?: number;
  target: UploadFileTarget;
};

export type UploadFileResponseDto = {
  id: string; // canonical server id for the uploaded file
  url?: string | null;
};
```

### Mapping to existing listing wizard upload refs

- Existing type (already in code): `UploadedListingMediaRef` in `mediaPorts.ts`:
  - `{ serverId: string; kind: 'photo' | 'video' }`
- Adapter:
  - `UploadFileResponseDto.id` → `UploadedListingMediaRef.serverId`
  - `LocalMediaItem.kind` → `UploadedListingMediaRef.kind`

### Backend contract assumptions (must confirm)

**Upload endpoint (tentative):**

- `POST /files/upload`
- `multipart/form-data`
  - `file` — binary
  - `type` — `'avatar' | 'ad-image' | 'review-image'`
  - `adId` when `type='ad-image'`
  - `reviewId` when `type='review-image'`

**Auth:**

- `avatar`: user is derived from Bearer auth on server, no explicit `userId` required.

> If server requires `userId` in body for `avatar`, mobile can include it, but then must be validated server-side against auth user.

### Response shape — target vs observed (2026-04-10)

**Target (mobile + `photoOrder`):** JSON с **`id`** (string, непустой) и опционально **`url`**. Нормализатор также принимает **`fileId`** / **`file_id`** как источник **`id`**. Для **`avatar`** при отсутствии **`id`** допустимо использовать **`url`** как surrogate **`id`** (как в `normalizeUploadResponse`).

**Observed on `dev.satib.uz`:** для **`ad-image`** при **201** в логах **`keys=url`** (только **`url`**, без **`id`**) → клиент бросает ошибку, batch считается полностью неуспешным. **Действие:** согласовать с бэкендом возврат **`id`** или документированное правило извлечения **`id` из `url`** (см. R&D **`rnd-files-upload-ad-image-response-id-vs-url-2026-04-10`**); не использовать полный **`url`** в **`photoOrder`** без явного контракта.

## Data Flow

### Flow A — Listing Wizard (batch `ad-image`)

1) Media selected into `ListingWizardDraft.mediaById` with `localUri` and `meta` (contains `assetId`, `mimeType`, `sizeBytes` etc.).
2) Publish button triggers `usePublishListing.publish()`.
3) `usePublishListing` calls `runListingAdMediaPhases({ uploadOne, concurrency, ports })`.
4) `runListingAdMediaPhases`:
   - ensures uploadable `file://` URIs via `ensureUploadableFileUriWithMeta`
   - builds plan via `buildUploadPlan`
   - calls `uploadMediaBatch` with `uploadOne`
5) `uploadOne(item)` uses `filesApi.uploadFile()`:
   - `target: { type: 'ad-image', adId }` (adId availability is a backend-driven constraint)
6) Result merged into `uploadedById` for further persist phase.

**Open integration point:** when `adId` is available:
- Either upload is allowed before ad creation (draft/temporary) or requires `createAd` first.

### Flow B — Avatar upload (`avatar`)

1) User picks image in `AvatarUpload` (`useImagePicker`).
2) Ensure `file://` (reuse `ensureUploadableFileUriWithMeta` with picker meta if available).
3) Call `filesApi.uploadFile({ target: { type: 'avatar' }, fileUri })`.
4) Apply result:
   - If response contains `url` for avatar → update UI/state.
   - Else call a profile endpoint to set avatar by `fileId` (contract required).

### Flow C — Review image (`review-image`)

Same as avatar, but `target: { type: 'review-image', reviewId }`.

## Edge Cases & Acceptance Criteria

### URI schemes / preflight

- `ph://` without `assetId` → item blocked (`unsupported_uri_scheme`).
- `content://` copy to cache fails → blocked (`copy_failed`).
- stale `file://` path → upload fails, item goes to `failedById`.

### HTTP / transport

- 401 → refresh + retry once; second 401 → fail with “session expired”.
- 413/415/429/5xx/timeouts/offline → fail with user-friendly reason key; no infinite retries.

### Batch behavior

- Partial batch success:
  - preserve `uploadedById`
  - fill `failedById`
  - provide `retryFailed` without re-uploading already successful items
- Double submit: second publish is ignored (lock).

### Cleanup

- Temp files created during ensure (`content://`/`ph://` → `file://`) are cleaned up best-effort on all exits (success/blocked/partial).

### Observability (no PII)

- Logs contain only aggregates and reason keys, never local file URIs, filenames, tokens, or user data.

### Definition of Done (AC)

- **AC1:** transport never receives `ph://`/`content://` directly (or explicitly blocks with reason).
- **AC2:** batch handles partial fail + retry-only-failed, preserving `uploadedById`.
- **AC3:** publish lock prevents concurrent duplicate uploads.
- **AC4:** temp cleanup best-effort in all branches.
- **AC5:** error mapping for common HTTP status classes implemented.
- **AC6:** structured logging implemented without PII.

## Execution Plan (Microtasks)

### Phase 0 — Confirm backend contract (blocking)

- [ ] Obtain exact upload endpoint path, multipart field names, and **response shape (id/url)** for:
  - `avatar`
  - `ad-image` (and when `adId` is available) — **частично:** path используется, **201 + только `url` на dev — не OK для клиента**
  - `review-image`
- [ ] Confirm whether `avatar` requires `userId` in request or is derived from auth.
- [ ] Confirm how uploaded ad images map to ads-service: `photoOrder` ids vs dedicated attach endpoint (см. **`backend-handoff-ads-patch-photo-order-2026-04-10.md`**).

### Phase 1 — Add `filesApi` module (no UI changes yet)

- [x] Create `satib/api/files/files.types.ts` with `UploadFileTarget`, `UploadFileInput`, `UploadFileResponseDto`.
- [x] Create `satib/api/files/filesEndpoints.ts` with `getFilesUploadPath()`.
- [x] Create `satib/api/files/filesApi.ts`:
  - uses `createAuthenticatedAxiosClient`
  - sends multipart/form-data
  - returns normalized `UploadFileResponseDto`
  - logs request/response aggregates via `ConsoleLogger` + `redactFields`
- [x] Unit tests for `filesApi` (mock axios) — happy path + common failures mapping.

### Phase 2 — Wire upload into listing wizard publish

- [x] Implement `uploadOne` adapter in `usePublishListing`:
  - input: `LocalMediaItem`
  - output: `UploadedListingMediaRef`
- [x] Ensure `uploadOne` provides correct `UploadFileTarget` (`ad-image`) and passes mime/size if needed.
- [ ] Add/extend tests (по мере приоритета):
  - publish double-tap lock → only one upload invocation
  - partial batch fail → blocked_upload_partial + retry only failed

### Phase 3 — Avatar upload wiring (minimal vertical slice)

- [ ] Add a non-UI service/hook that:
  - ensures uploadable URI
  - calls `filesApi.uploadFile({ type:'avatar' })`
  - applies result (either via returned url or profile update endpoint)
- [ ] Integrate into `AvatarUpload` consumer screen (Settings/Profile) with toast/error states.
- [ ] Tests for hook/service logic.

### Phase 4 — Review image wiring (follow-up)

- [ ] Identify review creation/edit screen and wire `review-image` upload using same service.

## Open Questions

1) Какой точный endpoint и контракт ответа upload? (path/fields/response) — **path/fields в основном используются; ответ для `ad-image` на dev — требует фикса/документации (см. § Response shape).**
2) Для `avatar`: `userId` в запросе нужен или берётся из auth?
3) Для `ad-image`: требуется ли `adId` (и когда он появляется), или есть attach endpoint после `createAd`?
4) Какой лимит по размеру/форматам, и где хотим fast-fail (client) vs server error?
5) Подтвердить: элементы **`photoOrder`** — всегда внутренние **id** файлов, а не публичные **URL**; если API временно отдаёт только **url**, будет ли добавлено поле **id** или документировано извлечение?

## Notes

- RFC синхронизирован с кодом и R&D **2026-04-10**; закрытие эпика — после выравнивания ответа upload с бэкендом и при необходимости Phase 3–4 (avatar/review UI).

