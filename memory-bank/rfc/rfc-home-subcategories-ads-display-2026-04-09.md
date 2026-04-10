# RFC: HomeSubcategories — отображение объявлений по категории через `search/ads`

**Task ID:** `home-subcategories-ads-display-2026-04-09`  
**Date:** 2026-04-09  
**Status:** approved for implementation  
**Complexity:** Level 1  
**Owner:** mobile
**Last synced:** 2026-04-10 (`/sync_rfc` — ADR sort/filter validation для публичных лент)

## Summary

На экране `satib/screens/HomeSubcategories` нужно отображать ленту объявлений **внутри выбранной категории**, используя endpoint `GET /search/ads?categoryId=...` (пагинация курсором). При этом существующий путь `/ads` и текущие методы `adsApi.getAds()` / `adsApi.getRecommendedAds()` остаются для обратной совместимости.

## Problem / Goal

- **Goal:** scoped-лента объявлений для текущей категории (`route.params.categoryId`) на `HomeSubcategories`.
- **Non-goals:**
  - менять источники данных для других экранов;
  - переделывать архитектуру Home VM/hooks;
  - менять UI/верстку блоков (только источник данных и корректность отображения списка).

## Business Requirements

- На `HomeSubcategories` объявления в “ленте/рекомендациях” должны соответствовать выбранной категории.
- Пагинация должна работать (load more) и не запускать параллельные дубли fetch.
- При ошибке запроса — корректный resilient state (уже реализован `createResilientShellRenderer`).

## Scope & Impact Analysis

### In scope
- Добавить новый метод API: `adsApi.searchAds()` → `GET /search/ads`.
- Переключить infinite feed в `useHomeAdsData` на `adsApi.searchAds()`.

### Out of scope (явно)
- Перевод `featuredQuery` на `searchAds` (делается только при отдельном продукт-требовании).
- Переработка маппинга цен/лейблов (отдельная задача).

### Touchpoints (файлы)
- `satib/api/ads/adsEndpoints.ts` — добавить `getSearchAdsPath()`.
- `satib/api/ads/adsApi.ts` — добавить метод `searchAds()`.
- `satib/screens/HomeSubcategories/data/useHomeAdsData.ts` — использовать `adsApi.searchAds()` в `useInfiniteQuery` для ленты.
- Тесты:
  - `satib/api/ads/adsApi.test.ts` — smoke на `searchAds`.

## Data Contracts & Types

### Запрос
- **Path:** `/serverApi/search/ads`
- **Query params:**
  - `categoryId?: string`
  - `cursor?: string`
  - `limit?: number`
  - `userId?: string` (опционально, на будущее)
  - `sort?` — уже пробрасывается клиентом (`date_desc` | `date_asc` и расширения по OpenAPI); **канон валидации и контракта** — см. **ADR-20260410** (enum, 400, ключи React Query).

### Follow-up: единый контракт sort / filter (2026-04-10)

Публичные курсорные ленты (`/search/ads`, при согласовании зеркально `/ads`) должны соблюдать **серверную валидацию** query-параметров, OpenAPI и детерминированные **queryKey** в `useInfiniteQuery` при добавлении фильтров. Детали и зона отличия от client-side sort на экране `Advertisement` (ADR-20260323) — в **ADR-20260410** и **R&D** ниже. Реализация — **`memory-bank/tasks.md` § Active Tasks** (`home-listings-sort-filter-backend-validation-2026-04-10`). **Черновик контракта для бэкенда:** `memory-bank/backend-handoff-search-ads-query-2026-04-10.md`.

### Ответ (ожидаемый формат курсорной пагинации)

```ts
type AdsCursorPaginationResponseDto = {
  data: AdListItemDto[];
  nextCursor?: string | null;
  hasMore?: boolean;
};
```

Нормализация ответа — общая (как для `/ads`): tolerant parsing `data/items`, `nextCursor`, `hasMore`.

## User Flow (short)

1. Пользователь открывает `HomeSubcategories` (категория приходит из `route.params.categoryId`).
2. `useHomeBackendViewModel` запускает `useHomeAdsData` со `scopeCategoryId = parentCategoryId`.
3. `useHomeAdsData` грузит infinite feed через `adsApi.searchAds({ categoryId, limit, cursor })`.
4. Пользователь нажимает “Показать ещё” → `fetchNextPage()`.

## Edge Cases & Acceptance Criteria

- **Нет `categoryId` в route params** → экран делает fallback (уже есть guard в `Home.connected.tsx`).
- **API вернул пустой список** → блок “recommendations” должен быть в empty-state, но экран не должен падать.
- **API вернул ошибку** → блок “recommendations” должен быть в error-state и поддерживать retry (через `onRetryAll`).
- **Пагинация**:
  - если `hasMore === false` → `getNextPageParam` возвращает `undefined`;
  - если `hasMore` отсутствует, но есть `nextCursor` → считаем, что можно грузить дальше.
- **Дедуп запросов**: `onRetry` не должен запускать refetch во время активного fetch (уже реализовано в `useHomeAdsData`).

## Execution Plan (Microtasks)

- **HS-ADS-M1 (api)**: добавить `getSearchAdsPath()` в `adsEndpoints`.
- **HS-ADS-M2 (api)**: добавить `adsApi.searchAds()` (public client) с логами `ads.search.*`.
- **HS-ADS-M3 (mobile)**: переключить infinite feed в `useHomeAdsData` на `adsApi.searchAds()`.
- **HS-ADS-M4 (tests)**: обновить `adsApi.test.ts` (smoke на метод).
- **HS-ADS-M5 (verification)**: таргетный прогон Jest по `adsApi.test.ts`.

## Test Plan

- **Unit**:
  - `pnpm --dir satib test -- adsApi.test.ts`
- **Manual sanity (simulator)**:
  - открыть `HomeSubcategories` для категории “Работа” → убедиться, что лента обновилась и load more работает.

## Open Questions

- Нужно ли дополнительно переводить `featuredQuery` на `searchAds` (scoped featured) или оставляем текущий источник до отдельного продуктового решения?

## Observability

- Логи в `adsApi.searchAds()`:
  - `ads.search.request` (только ключи query)
  - `ads.search.response` (status + hasItems)

## Architecture Decisions

- **Выбор:** “Option 1 — только feed” (см. R&D) — минимальный риск регрессий, быстрый rollout.
- **2026-04-10:** публичные ленты с курсором — **серверная валидация** `sort`/фильтров в query, OpenAPI enum, структурированные **400**, полный набор параметров в **React Query queryKey** — **ADR:** `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md` (не отменяет ADR-20260323 для локального каталога `Advertisement`).

## Document links

- Backend handoff (sort/filter/query validation): `memory-bank/backend-handoff-search-ads-query-2026-04-10.md`
- R&D (scoped feed): `memory-bank/creative/rnd-home-subcategories-ads-display-2026-04-09.md`
- R&D (sort/filter + backend validation): `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`
- ADR (VM layering, reused): `memory-bank/decisions/adr-20260403-home-backend-viewmodel-layering.md`
- ADR (public list query validation): `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`
- Microtasks (SoT): `memory-bank/tasks.md` → `Satib HomeSubcategories — отображение объявлений…` → `### Microtasks (HS-ADS — synced from RFC: home-subcategories-ads-display-2026-04-09)`
- Archive (scoped feed v1): `memory-bank/archive/2026-04-09T1859-home-subcategories-ads-display-2026-04-09/README.md`
- Archive (sort/filter + query validation v1, 2026-04-10): `memory-bank/archive/2026-04-10T1615-home-listings-sort-filter-backend-validation-2026-04-10/README.md`

