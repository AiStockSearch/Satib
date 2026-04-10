# TASK ARCHIVE: home-listings-sort-filter-backend-validation-2026-04-10

## METADATA
- **Task ID:** `home-listings-sort-filter-backend-validation-2026-04-10`
- **Date:** 2026-04-10
- **Complexity:** Level 3
- **Archive path:** `memory-bank/archive/2026-04-10T1615-home-listings-sort-filter-backend-validation-2026-04-10/`

## SUMMARY
Единый канон sort/filter для публичных курсорных лент: расширенные query-параметры в `searchAds`/`getAds`, стабильный fingerprint в React Query keys, маппинг из `NormalizedSearchQuery`, парсер 400 validation, handoff и контрактные тесты на клиенте; staging sign-off — в handoff §9.

## PROBLEM
Нужна серверная валидация query и предсказуемое поведение клиента при смене sort/filters без «залипания» курсора и рассинхрона ключей.

## REQUIREMENTS
- Документация query + 400 (handoff); ADR по канону публичных листингов.
- `useHomeAdsData`: `listFilterParams` / keys; `pickNormalizedSearchQueryForParentListing` + `useSearch`.
- Jest: mappers, contract 400 → `INVALID_SORT`, интеграция VM/Home.connected.

## IMPLEMENTATION (ключевое)
- `buildSearchAdsFilterParamsFromNormalizedQuery`, `stableSearchAdsFilterKey`, `parseSearchAdsListValidationError`.
- `backend-handoff-search-ads-query-2026-04-10.md` (§9 verification matrix).
- ADR `adr-20260410-search-ads-list-query-validation.md`.

## TESTING
- `satib/api/ads/*.test.ts`, `pickNormalizedSearchQueryForParentListing.test.ts`, `searchAdsListValidation.contract.test.ts`, `HomeSubcategories` / `useHomeBackendViewModel.integration` — green на момент закрытия.

## FOLLOW-UPS (вне v1)
- UX §G: toast/inline при 400 в ленте — вынесено в `tasks.md` § Backlog `[discovered-by: archive]`.
- Toolbar на других лентах; optional capabilities endpoint (R&D Option 3).

## REFERENCES
- Reflection: `reflection-home-listings-sort-filter-backend-validation-2026-04-10-snapshot.md`
- Cursor proposal: `cursor-update-proposal-home-listings-sort-filter-backend-validation-2026-04-10-snapshot.md`
- ADR: `adr-20260410-search-ads-list-query-validation-snapshot.md`
- R&D: `rnd-home-listings-sort-filter-backend-validation-2026-04-10-snapshot.md`
- Handoff: `backend-handoff-search-ads-query-2026-04-10-snapshot.md`
- RFC snapshot: `rfc-home-subcategories-ads-display-2026-04-09-snapshot.md`
- Tasks excerpt: `tasks-2026-04-10-home-listings-sort-filter-backend-validation-excerpt.md`
- Progress excerpt: `progress-2026-04-10-batch-excerpt.md`
