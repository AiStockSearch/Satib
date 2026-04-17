# R&D: Sorting places inventory

**Date:** 2026-04-17  
**Task:** `sorting-places-inventory-2026-04-17`  
**Status:** final  
**Triggered by:** `/rnd`

## Research Question
Где в текущем Satib-коде находятся все основные точки, связанные с сортировкой, и какой способ инвентаризации лучше подходит для поддержки RFC/ADR и последующего `/build`?

## Constraints (non-negotiable)
- Stack: React Native/Expo + TypeScript, React Navigation, Triple Split.
- Existing ADRs that apply:
  - `memory-bank/decisions/adr-20260412-satib-sort-ui-unified-feature-layer.md`
  - `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`
  - `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`
- Existing R&D baseline:
  - `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md`
  - `memory-bank/creative/rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md`
  - `memory-bank/creative/rnd-advertisement-sorting-modal.md`
  - `memory-bank/creative/rnd-payments-search-sort-modal-local-backend-validation-2026-04-10.md`
- `memory-bank/projectbrief.md` не найден в репозитории; ограничения проекта взяты из `activeContext`, `tasks.md`, ADR/R&D и кода.

## Options

### Option 1 — Быстрый `rg "sort"` по всему `satib/`
Один широкий поиск по ключевому слову с последующей ручной фильтрацией результатов.

Плюсы: быстро, покрывает максимум файлов.  
Минусы: много ложных срабатываний (локали, стили, unrelated utilities), сложно выделить канонические точки.

### Option 2 — Структурная инвентаризация по слоям (recommended)
Сначала фиксируются known anchors из ADR (Feature `sort`, SortingModal, Home/Advertisement/Payments), затем делаются таргетные выборки по UI/data/API/legacy/tests и формируется карта «где что живёт».

Плюсы: точный список для команды, хорошо ложится в RFC/plan/build, меньше шума.  
Минусы: немного дольше, чем слепой глобальный поиск.

### Option 3 — Только по Memory Bank (без верификации кода)
Собрать список из существующих R&D/ADR/reflect без повторной проверки файлов в `satib/`.

Плюсы: самый быстрый документально.  
Минусы: риск устаревших ссылок и пропуска новых файлов после последних рефакторингов.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Neutral | Neutral | Neutral |
| Go/RN compatibility | Medium | High | Medium |
| Performance | High (по скорости поиска) | Medium | High |
| Maintainability | Low | High | Medium |
| Docker/CI impact | None | None | None |
| Time to implement | Low | Medium | Low |

## Recommendation
**Option 2** is recommended.

Rationale: задача пользователя — найти все места сортировки, а не просто получить сырое множество совпадений. Структурная инвентаризация даёт практический каталог для дальнейших изменений (например, миграция legacy или расширение сортировки в HomeSearch) и остаётся совместимой с уже принятыми ADR по разделению server-side/public sorting и client-side `Advertisement`.

## Sorting Inventory (current codebase)

### 1) Canonical shared feature layer
- `satib/components/Feature/sort/sortSurface.builders.ts` — канонические sort ids + builders опций.
- `satib/components/Feature/sort/sortChoice.types.ts` — контракты `SortChoiceOption` и surface kind.
- `satib/components/Feature/sort/sortSurface.factories.ts` — surface registry/factories.
- `satib/components/Feature/sort/index.ts` — публичный фасад feature-layer.

### 2) Shared modal UI surface
- `satib/components/Modal/SortingModal/SortingModal.connected.tsx`
- `satib/components/Modal/SortingModal/SortingModal.screen.tsx`
- `satib/components/Modal/SortingModal/SortingModal.types.ts`
- `satib/components/Modal/AdvertisementSortModal/AdvertisementSortModal.connected.tsx` (thin wrapper path для Advertisement)
- `satib/components/Molecules/SortSelectWithSearch/SortSelectWithSearch.tsx` (legacy/deprecated surface)

### 3) HomeSubcategories / HomeSearch runtime wiring
- `satib/screens/HomeSubcategories/HomeSubcategories.connected.tsx` — open/close/select sort modal, query wiring.
- `satib/screens/HomeSubcategories/data/mapHomeSubcategoriesSortIdToPublicSort.ts` — UI id -> backend `sortBy`.
- `satib/screens/HomeSubcategories/data/useHomeAdsData.ts` — query key + API params с учетом сортировки.
- `satib/screens/HomeSearch/HomeSearch.connected.tsx` — HomeSearch sort modal state.
- `satib/screens/HomeSearch/data/mapHomeSearchSortIdToPublicSort.ts`
- `satib/screens/HomeSearch/data/useHomeSearchAdsData.ts`

### 4) API/public list sorting contracts
- `satib/api/ads/adsApi.ts` — `PublicAdsListSort`, `AdsSearchSortBy`, `sort/sortBy` mapping, feature-flag gate.
- `satib/api/ads/index.ts` — экспорт sort-related API types/helpers.
- `satib/api/ads/buildSearchAdsFilterParams.ts` — query assembly with sorting-related params.

### 5) Advertisement screen (client-side sort domain)
- `satib/screens/advertisement-screen/Advertisement.sorting.utils.ts`
- `satib/screens/advertisement-screen/hooks/useAdvertisementSortingAndResetHandler.ts`
- `satib/screens/advertisement-screen/hooks/myAds/advertisementMyAdsMapping.ts`
- `satib/types/advertisementScreen.types.ts` — локальные sort keys/contracts.

### 6) Payments sort wiring
- `satib/screens/Payments/Payments.connected.tsx` — sort state and mode integration.
- `satib/screens/Payments/Payments.types.ts`
- `satib/screens/Payments/Payments.screen.tsx`

### 7) Secondary sort consumers (display/persist/read-only)
- `satib/screens/Favorites/domain/savedSearchParsing.ts`
- `satib/screens/Favorites/components/SavedSearchCard.tsx`
- `satib/screens/Reviews/data/useReviewsInfiniteQueries.ts`

### 8) Tests and fixtures coverage
- Feature sort tests: `satib/components/Feature/sort/*.test.ts`
- Home sort mapping tests: `satib/screens/HomeSubcategories/data/*sort*.test.ts`, `satib/screens/HomeSearch/data/*sort*.test.ts`
- Modal tests: `satib/components/Modal/SortingModal/*.test.tsx`, `satib/components/Modal/AdvertisementSortModal/*.fixture.tsx`
- Advertisement/Payments connected tests: `satib/screens/advertisement-screen/hooks/__tests__/*sort*`, `satib/screens/Payments/*.test.tsx`

## Impact on RFC / ADR
- Feeds into RFC: `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md` (section about sort surfaces and mappings).
- Creates/updates ADR: не требуется; документ инвентаризационный и не меняет архитектурное решение.
- Contradicts existing ADR: NO.

## References
- `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md`
- `memory-bank/creative/rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md`
- `memory-bank/decisions/adr-20260412-satib-sort-ui-unified-feature-layer.md`
- `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`
- `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`
