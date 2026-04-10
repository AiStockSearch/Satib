# Reflection — `home-listings-sort-filter-backend-validation-2026-04-10`

**Date:** 2026-04-10  
**Level:** 3 (mobile + контракт API / handoff)  
**Status:** Complete (reflect)

## Summary

Зафиксирован канон публичных курсорных лент: sort/filter в query, серверная валидация (400 + structured body), полный fingerprint параметров в React Query `queryKey`; на клиенте — маппер `NormalizedSearchQuery` → params, wiring `useHomeAdsData`, выбор активного query для родительской категории из `useSearch`, парсер `parseSearchAdsListValidationError` + контрактные Jest. Backend sign-off и staging-матрица — в handoff §9; клиентская часть LIST-A1…M6 + LIST-B1 (docs/client) закрыта.

## What went well

- ADR **ADR-20260410** даёт границу с **ADR-20260323** (локальный каталог `Advertisement` vs серверные ленты).
- Pure функции `buildSearchAdsFilterParamsFromNormalizedQuery` / `stableSearchAdsFilterKey` упрощают тестирование без RN.
- Handoff `backend-handoff-search-ads-query-2026-04-10.md` связывает продукт, API и матрицу верификации.

## Challenges

- Согласование «полного» рейтинга 0–10 с сериализацией в query (не отправлять шум).
- Выбор «активного» `NormalizedSearchQuery` при нескольких записях в SearchContext — эвристика по категории и последнему применённому запросу; продукт может уточнить правила.

## Lessons learned

- Любое изменение выдачи при infinite query обязано отражаться в **queryKey** иначе курсор и кеш разъедутся.
- 400 с предсказуемым телом на клиенте лучше, чем тихий дефолт на сервере (см. ADR alternatives).

## Process improvements

- После крупного LIST-эпика обновлять **Document links** в RFC `rfc-home-subcategories-ads-display-2026-04-09.md` перед `/archive` (уже частично сделано при sync).

## Technical improvements

- Централизованный parse validation errors → единый `errorKey` для overlay/toast (расширение §G плана).

## Business insight

Лента подкатегорий и фильтры из `CategoryFilters` опираются на один канон с бэкендом — предсказуемая выдача при скролле и смене сортировки; проще саппорт и аналитика расхождений.

## New ideas & opportunities

- **§G плана / tasks follow-up:** toast или inline при 400 validation в ленте (уже намечено в `tasks.md`).
- Capabilities-endpoint для sort/filter по категории (R&D Option 3, non-goal v1).

## Risks & vulnerabilities

- До staging sign-off остаётся риск расхождения реального API с handoff — смягчено контрактными Jest на parse 400.
- Эвристика `pickNormalizedSearchQueryForParentListing` при сложных сценариях «несколько категорий в истории поиска» — мониторить багрепорты.

## Document links

- **ADR:** `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`
- **R&D:** `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`
- **RFC (follow-up):** `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md`
- **Handoff:** `memory-bank/backend-handoff-search-ads-query-2026-04-10.md`
- **Код (ключевое):** `satib/api/ads/*`, `satib/utils/buildSearchAdsFilterParams.ts`, `parseSearchAdsListValidationError.ts`, `screens/HomeSubcategories/data/useHomeAdsData.ts`, `Home.connected.tsx`, `pickNormalizedSearchQueryForParentListing.ts`

## Next steps

- `/archive` при необходимости иммутабельного снапшота; прогон staging по §9 handoff; `/build` §G UX при 400.
