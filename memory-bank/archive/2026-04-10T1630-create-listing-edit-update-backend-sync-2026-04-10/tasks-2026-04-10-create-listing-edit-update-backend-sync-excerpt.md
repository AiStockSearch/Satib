- [x] **CreateListing — сохранение правок объявления (PATCH) и расхождения с бэкендом** *(v1 — CL-US-M1…D1 ✅ 2026-04-10; follow-up — § Follow-up ниже)*  
  [task_id: `create-listing-edit-update-backend-sync-2026-04-10`; **PLAN 2026-04-10**; Level 2 — client-first + docs; follow-up MA-RP / API отдельно]  
  - **R&D:** `memory-bank/creative/rnd-create-listing-edit-update-backend-sync-2026-04-10.md` — **conclusion:** Option 1 → Option 2 → Option 3 по мере необходимости.  
  - **Problem:** (A) **`retryFailed`** завершается **`PUBLISH_SUCCESS`** без **`runListingAdPersistPhase`** — нет **POST/PATCH** после успешного retry медиа (и **create**, и **update**). (B–F) гидратация **`cityName`**, **`country` UZ|TJ-only**, семантика пустого **`photoOrder`**, единый toast успеха, видео — см. R&D.  
  - **Goal (DoD v1):** после успешного retry медиа вызывается тот же persist-контур, что и в **`publish()`** (intent **`create` | `update`**), с **полным** **`mergedUploadedById`** = `{ ...publishState.uploadedById, ...payload.retryMerge.uploadedById }` (до dispatch достаточно эквивалентной чистой функции в коде — см. ниже **CL-US-M1**); при **`blocked` / `failed`** persist — те же dispatch/toast/log, что в **`publish`**, без **`PUBLISH_SUCCESS`**; Jest: мок **`runPersistPhase`** / **`runListingAdMediaPhases`** — retry вызывает persist ровно один раз на happy-path.  
  - **Non-goals (v1):** Option 2 (**`getAdDetails`**), Option 3 (тело ответа PATCH), расширение **`countryCode`** под KZ, отдельный toast для update vs create — **Backlog / follow-up** (отдельные микротаски или эпик MA-RP).  
  - **Creative:** не требуется; опционально позже — копирайт toast для **`update`** (продукт).  
  - **Файлы (ожидаемые):**  
    - `satib/screens/CreateListing/hooks/usePublishListing.ts` — общий хвост **`runPersistPhase`** после media-success (вынести во внутренний **`async function`** или **`useCallback`**-стабильный helper в том же файле, без усложнения публичного API хука).  
    - `satib/screens/CreateListing/__tests__/usePublishListing*.ts` *(создать или расширить существующий паттерн `CreateListing.integration` / тесты хука)* — сценарий retry → persist.  
    - `memory-bank/backend-handoff-*.md` *(новый короткий абзац или существующий ads-handoff)* — § **`PATCH` `photoOrder` при пустом списке** (вопрос к бэкенду, без ADR до ответа).  
  - **Риски / заметки:** reducer **`PUBLISH_MERGE_UPLOAD_RESULTS`** делает **`uploadedById: { ..._state.uploadedById, ...action.uploadedById }`** — для вызова **`runPersistPhase`** до следующего рендера нужно вычислять **ту же** полную карту локально из **`publishState.uploadedById`** + **`merged.uploadedById`** из **`computeRetryPublishMerge`**. Зависимости **`retryFailed`**: добавить **`flow`**, **`wizardState.draft`**, **`settings`**, **`runPersistPhase`**, **`isPatchExistingAd`**, **`i18n`** (как в **`publish`** для toast при persist error).  

  ### Execution queue (строго по порядку — по одному `/build`)
  1. **CL-US-M1** — **`usePublishListing`**: после успешного **`runMediaPhases`** в **`retryFailed`** вычислить **`fullUploadedById`**, вызвать **`runListingAdPersistPhase`** с тем же **`intent`**, что в **`publish`**; на **`blocked`/`failed`** — зеркалить ветки **`publish`** (без ложного **`PUBLISH_SUCCESS`**).  
  2. **CL-US-M2** — Jest: happy-path retry → **`runPersistPhase`** вызван 1× с ожидаемым **`intent`** и непустым merge; негатив: persist **`failed`** → нет **`PUBLISH_SUCCESS`**.  
  3. **CL-US-D1** — docs: handoff-абзац про **`photoOrder`** / пустые фото при PATCH (и ссылка из R&D **§ D**).  

  ### Microtasks (чеклист)
  - [x] **CL-US-M1** `mobile` — **`retryFailed` → persist**; DRY: общий **`runPersistTail`** + **`fullUploadedById`** после merge. **Build (2026-04-10):** `usePublishListing.ts`.  
  - [x] **CL-US-M2** `tests` — Jest **`usePublishListing.test.tsx`**: после partial upload **`runPersistPhase`** 0×; после **`retryFailed`** 1× + проверка merge **`uploadedById`**; persist **`failed`** → **`api_error`**, не success. **Build (2026-04-10):** green.  
  - [x] **CL-US-D1** `docs` — handoff **`memory-bank/backend-handoff-ads-patch-photo-order-2026-04-10.md`**. **Build (2026-04-10).**  

  ### Follow-up (после v1 — не в этом чеклисте)
  - **CL-US-B1** (или MA-RP): **`getAdDetails`** → мерж в draft при **`edit`/`republish`** (**`cityName`**, полнота полей).  
  - **CL-US-C1:** расширение **`countryCode`** / **`market`** в билдерах при подтверждении API.  
  - **CL-US-E1:** отдельный toast / log field для **`update.success`** vs create (продукт).  
  - **Option 3:** контракт ответа PATCH на стороне сервера.  

  **Planning:** ✅ 2026-04-10 (`/plan`).  
  **Reflect (2026-04-10):** `memory-bank/reflection/reflection-create-listing-edit-update-backend-sync-2026-04-10.md` · **ADR:** `memory-bank/decisions/adr-20260410-create-listing-publish-retry-persist-tail.md`
