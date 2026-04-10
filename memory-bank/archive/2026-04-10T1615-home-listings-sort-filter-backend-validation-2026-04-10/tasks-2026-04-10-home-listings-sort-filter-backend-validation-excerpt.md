- [x] **Листинги: сортировка/фильтры + серверная валидация query (`/search/ads`, зеркально `/ads`)**  
  [task_id: `home-listings-sort-filter-backend-validation-2026-04-10`; **PLAN 2026-04-10**; **Level 3** — mobile + контракт API / handoff backend] — **LIST-A1…M6 + LIST-B1 (docs/client)** ✅ 2026-04-10; staging API — §9 handoff.
  - **ADR (Accepted):** `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`
  - **RFC:** `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md` (контракт `/search/ads` + follow-up § sort/filter)
  - **R&D:** `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`
  - **R&D (UX — индикатор сортировки на toolbar):** `memory-bank/creative/rnd-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md` — **conclusion:** Option 1 — `sortToolbarActive` из Connected (`new`/`old` ↔ ненулевой backend sort) + метка через `rightSlot`/variant; Option 2 — расширить `CtaButton` при ≥2–3 экранах; при реализации — сброс `selectedSortId` в `null` на `reset`.
  - **Problem (исходный):** публичные курсорные ленты должны иметь **единый канон** sort/filter в query: сервер отклоняет невалидные параметры (400 + structured body); клиент включает **все** параметры выдачи в **queryKey** React Query. **Решено в v1:** фильтры из `CategoryFilters` маппятся в `searchAds`/`getAds` на `HomeSubcategories`; парсер 400 — `parseSearchAdsListValidationError`.
  - **Goal (DoD):**
    - OpenAPI/Swagger или backend-handoff: задокументированы `sort` (enum), продуктовые фильтры (имена query), формат **400** (код/поле).
    - `adsApi.searchAds` / `getAds`: типы и сериализация только согласованных полей; при 400 — предсказуемый разбор в слое API/connected (fallback или сообщение).
    - `useHomeAdsData` (и при необходимости аналоги): **queryKey** включает стабильный fingerprint sort + filter-params; смена параметров сбрасывает курсор (новый ключ → новый infinite query).
    - `HomeSubcategories`: после «Применить» в `CategoryFilters` лента учитывает фильтры (источник: **`useSearch()`** — последний релевантный `NormalizedSearchQuery`, правила см. LIST-M4).
    - Jest: pure mapper `NormalizedSearchQuery` / `SearchFilterPayload` → `GetAdsParams` (или отдельный тип); регрессия `useHomeAdsData` / `adsApi` по ключам.
  - **Non-goals (v1):** capabilities-endpoint (R&D Option 3); полный toolbar на всех экранах каталога — только перечень follow-up; миграция client-only sort с экрана `Advertisement` (ADR-20260323) — отдельный эпик.
  - **Creative / решение без отдельного `/creative`:** связка фильтр → лента через **SearchContext** (уже обновляется в `CategoryFilters.onApplyDraft`), а не новый navigation-result channel, если не всплывёт blockers по multi-query.

  ### Plan (фазы)
  - **A — Контракт:** зафиксировать query-параметры и ошибки (док в `memory-bank/` или репозиторий Swagger, если появится).
  - **B — Backend (вне монорепы / handoff):** валидация enum, 400, стабильная cursor+sort семантика; при отсутствии Go в EEECCSSS — задача на команду API + моки на клиенте до готовности.
  - **C — Клиент API:** расширить `GetAdsParams`, `searchAds`/`getAds`, общий тип `PublicAdsSort` (пересечение с `getMyAds` где совпадает).
  - **D — Маппер фильтров:** `satib/utils` или `satib/api/ads`: `buildSearchAdsParamsFromNormalizedQuery(...)` (pure) + unit tests.
  - **E — Данные Home:** `useHomeAdsData` + `useHomeBackendViewModel` принимают `filterFingerprint` / частичные params; queryKey расширить.
  - **F — Connected `HomeSubcategories`:** читать `useSearch`, выбирать активный query для текущей `categoryId`, передавать в VM; badge «фильтры» при необходимости увязать с `countActiveFilterDimensions`.
  - **G — Обработка ошибок и UX:** toast/inline для validation 400; сброс к дефолтному sort при «устаревшем клиенте» (опционально).

  ### Microtasks (LIST — выполнять `/build` по очереди)
  - [x] **LIST-A1** `docs` — черновик контракта: таблица query (`sort`, фильтры), пример 400 JSON, правило совместимости cursor. **depends:** — · **DoD:** файл `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` (или расширение существующего handoff) + ссылка из RFC § Data Contracts. **Build (2026-04-10):** handoff создан; RFC — ссылка в **Document links** + блок **Follow-up**; Open Q в §8 handoff.
  - [x] **LIST-B1** `backend` *или* `docs` — реализация/подтверждение валидации на сервере (если сервис вне репозитория — заменить на sign-off в handoff + контрактные тесты на клиенте против staging). **depends:** LIST-A1 · **DoD:** неизвестный `sort` → 400; задокументировано. **Build (2026-04-10):** handoff **§9** (sign-off matrix + staging TBD); Jest `searchAdsListValidation.contract.test.ts` (цепочка 400 → `INVALID_SORT`).
  - [x] **LIST-M1** `mobile` — `satib/api/ads`: расширить типы params; убедиться, что `searchAds`/`getAds` сериализуют новые поля; логи redact. **depends:** LIST-A1 · **DoD:** `tsc` по затронутым файлам; smoke `adsApi.test.ts` обновлён. **Build (2026-04-10):** `GetAdsParams` + `buildCursorAdsQueryParams`, реэкспорты в `api/ads/index.ts`; регрессия сериализации в `buildSearchAdsFilterParams.test.ts`.
  - [x] **LIST-M2** `mobile` + `tests` — pure `buildSearchAdsParamsFromNormalizedQuery` (+ edge: пустой query, только category, min/max price, geo). **depends:** LIST-M1 · **DoD:** Jest table-driven, без импорта React. **Build (2026-04-10):** `buildSearchAdsFilterParams.ts` + `buildSearchAdsFilterParams.test.ts` (+ `stableSearchAdsFilterKey`, полный рейтинг 0–10 не уходит в query).
  - [x] **LIST-M3** `mobile` — `useHomeAdsData`: добавить в options вход `searchAdsExtraParams` или `filterKey: string`; включить в **queryKey** оба query (featured + infinite). **depends:** LIST-M2 · **DoD:** смена ключа сбразывает страницы; нет дублирующих параллельных fetch. **Build (2026-04-10):** `listFilterParams` + `stableSearchAdsFilterKey` в `HomeSubcategories/data/useHomeAdsData.ts`.
  - [x] **LIST-M4** `mobile` — `Home.connected` / hook: `useSearch()`, выбор «активного» `NormalizedSearchQuery` для `parentCategoryId` (правило: последний добавленный query, чей `categoryPath`/`filters.category` согласован с текущей категорией, иначе `undefined`); прокинуть в `useHomeBackendViewModel`. **depends:** LIST-M3 · **DoD:** сценарий: открыть фильтры → применить → вернуться → лента с новым queryKey (manual или RNTL с моком SearchProvider). **Build (2026-04-10):** `pickNormalizedSearchQueryForParentListing` + `HomeSubcategories/Home.connected.tsx` + `useHomeBackendViewModel` (`listFilterParams`); матч по подписи категории из маршрута.
  - [x] **LIST-M5** `mobile` + `tests` — обработка Axios 400 validation: mapper в известный `errorKey` или строку для overlay; не логировать PII. **depends:** LIST-M1 · **DoD:** unit test на parse helper. **Build (2026-04-10):** `parseSearchAdsListValidationError.ts` + Jest (интеграция в overlay — по необходимости отдельным коммитом).
  - [x] **LIST-M6** `verification` — `pnpm -C satib test` таргетно по затронутым модулям + ручная проверка HomeSubcategories (sort + filter + load more). **depends:** LIST-M4, LIST-M5 · **DoD:** exit 0. **Build (2026-04-10):** green по `api/ads/*.test.ts`, `pickNormalizedSearchQueryForParentListing.test.ts`, `HomeSubcategories` (вкл. `Home.connected.test`, `useHomeBackendViewModel.integration`).

  ### Execution queue (строго по порядку)
  1. `/build` LIST-A1  
  2. `/build` LIST-B1 (или параллельно с M1 только при наличии API; иначе M1 с моком контракта)  
  3. `/build` LIST-M1 → LIST-M2 → LIST-M3 → LIST-M4 → LIST-M5 → LIST-M6  

  ### Follow-up (не в v1)
  - Toolbar sort/filter как на `HomeSubcategories` на других лентах (`RealEstateCategory`, результаты поиска — уточнить продукт).
  - `GET …/capabilities` (R&D Option 3).
  - Синхронизация с repo-wide `tsc` (см. § Backlog).

  **Reflect (2026-04-10):** `memory-bank/reflection/reflection-home-listings-sort-filter-backend-validation-2026-04-10.md` · **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-home-listings-sort-filter-backend-validation-2026-04-10.md`
