# TASK ARCHIVE: home-subcategories-sort-toolbar-active-indicator-2026-04-10

## METADATA
- **Task ID:** `home-subcategories-sort-toolbar-active-indicator-2026-04-10`
- **Date:** 2026-04-10
- **Complexity:** Level 1
- **Archive path:** `memory-bank/archive/2026-04-10T1600-home-subcategories-sort-toolbar-active-indicator-2026-04-10/`

## SUMMARY
На `HomeSubcategories` кнопка «Сортировать» показывает визуальную метку (`rightSlot` + `SortToolbarActiveDot`), когда активна нетривиальная сортировка (`new` / `old`); при «Сбросить» `selectedSortId` нормализуется в `null`, семантика совпадает с query в `useHomeAdsData`.

## PROBLEM
Пользователь не видел, что сортировка применена; после `reset` в state оставалась строка `'reset'`, расходящаяся с фактическим backend sort.

## REQUIREMENTS (DoD)
- `sortToolbarActive` только в Connected; View — булев проп.
- Jest: helper `isHomeSubcategoriesSortAppliedToQuery`, `Home.screen`, `HomeBlocksRenderers`, `Home.connected`.

## IMPLEMENTATION
- `isHomeSubcategoriesSortAppliedToQuery` (синхрон с маппером sort в data-слое).
- `Home.connected`: `onSelectSortOption` — `reset` → `null`.
- `SortToolbarActiveDot` в `CtaButton.rightSlot`, `testID` `home-subcategories-sort-active-indicator`.
- `AppRestyleProvider` в integration fixture для Cosmos/RNTL.

## TESTING
- `pnpm --dir satib test` — таргетно `HomeSubcategories`, helper unit — green (на момент закрытия).

## LESSONS LEARNED
См. reflection snapshot: единая pure-функция для «применена ли сортировка» снижает расхождение UI ↔ query.

## IMPACT
UX подкатегорий; без смены API-контракта.

## REFERENCES
- Reflection: `reflection-home-subcategories-sort-toolbar-active-indicator-2026-04-10-snapshot.md`
- R&D: `rnd-home-subcategories-sort-toolbar-active-indicator-2026-04-10-snapshot.md`
- Tasks excerpt: `tasks-2026-04-10-home-subcategories-sort-toolbar-active-indicator-excerpt.md`
- Progress excerpt: `progress-2026-04-10-batch-excerpt.md`
