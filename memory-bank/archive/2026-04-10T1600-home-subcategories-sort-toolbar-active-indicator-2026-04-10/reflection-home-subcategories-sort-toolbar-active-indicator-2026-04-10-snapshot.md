# Reflection — `home-subcategories-sort-toolbar-active-indicator-2026-04-10`

**Date:** 2026-04-10  
**Level:** 1 (presentation + Connected)  
**Status:** Complete (reflect)

## Summary

На `HomeSubcategories` добавлена визуальная метка «сортировка применена» на CTA «Сортировать»: точка в `CtaButton.rightSlot`, семантика синхронизирована с `useHomeAdsData` через pure helper `isHomeSubcategoriesSortAppliedToQuery`; выбор «Сбросить» в модалке приводит `selectedSortId` к `null`, а не к строке `reset`.

## What went well

- Единый pure helper для Connected и тестов уменьшает рассинхрон с маппером `backendSort`.
- Индикатор изолирован в `HomeBlocksRenderers` + токен темы (`highlightPrimary`), без сырого hex.
- `AppRestyleProvider` в integration fixture устранил падения RNTL/Cosmos из-за `useTheme`.

## Challenges

- Нужно было явно разделить **UI state** (`reset` как действие) и **каноническое состояние** (`null` = дефолтный sort в query).

## Lessons learned

- Для toolbar-меток уровня «есть нетривиальный query-параметр» достаточно boolean из Connected + маленький UI-слот; расширение `CtaButton` API откладывать до второго экрана с тем же паттерном (см. R&D Option 2).

## Process / technical improvements

- Держать семантику sort рядом с data-слоем (`data/isHomeSubcategoriesSortAppliedToQuery.ts`) при росте правил.

## Business insight

Пользователь видит, что лента отсортирована не по умолчанию, и понимает, что «Сбросить» в модалке реально возвращает дефолт — снижение жалоб на «сортировка не сбрасывается».

## New ideas & opportunities

- При появлении такого же toolbar на других лентах — вынести `SortToolbarActiveDot` в Molecules или добавить опциональный `variant` на `CtaButton` (R&D).

## Risks & vulnerabilities

- Низкие: только UI; регрессии перекрыты Jest на helper + `HomeBlocksRenderers` + `Home.connected`.

## Document links

- **R&D:** `memory-bank/creative/rnd-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md`
- **Код:** `satib/screens/HomeSubcategories/Home.connected.tsx`, `Home.screen.tsx`, `Home.view-props.types.ts`, `data/isHomeSubcategoriesSortAppliedToQuery.ts`, `components/HomeBlocksRenderers/*`

## Next steps

- Опционально: `/archive` снимок при закрытии спринта; follow-up LIST §G (toast при 400) — отдельный `/build`.
