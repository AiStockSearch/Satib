# Cursor update — Sort unification FS-9 (review gate)

**task_id:** `satib-feature-sort-unification-2026-04-12` · **Date:** 2026-04-12 · **Phase:** FS-9 (закрытие эпика по чеклисту)

## Чеклист успеха

| Критерий | Статус | Заметки |
|----------|--------|---------|
| (a) Один bottom sheet для sort в трёх местах | OK | Все три поверхности рендерят **`SortingModalConnected` → `SearchableListModalConnected`**: **`HomeSubcategories.connected`**, **`Payments.screen`** (**`SortingModal`** из barrel = Connected), **`AdvertisementSortModal.connected`** (thin + **SymbolView**). Legacy **`SortSelectWithSearch`** только Cosmos / deprecated. |
| (b) testID без регресса для Maestro/RNTL | OK | **`SearchableListModal.screen`**: `` `${optionTestIDPrefix}-${item.id}` ``. Префиксы из **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`** (`home-subcategories-sort-option`, `advertisement-catalog-sort-option`, `payments-ledger-sort-option`) + Ads-обёртка **`${testIDPrefix}-option`** (дефолт `advertisement-sort-modal-option-*`). Интеграционные тесты **`SortingModal`** сохраняют **`sorting-modal-option-*`**. |
| (c) Jest по затронутым путям | OK | Verify **`/build` 2026-04-12**: **`pnpm --dir satib exec jest`** по glob **Feature/sort**, **SortingModal**, **SearchableListModal**, **AdvertisementSortModal**, **modal-fixtures.smoke**, **screens/Payments**, **screens/HomeSubcategories**, **`screens/advertisement-screen/__tests__/Advertisement*`** — **23** suites, **114** tests passed. |
| (d) LOC / дубли **`AdvertisementSortModal`** | Приемлемо | **`AdvertisementSortModal.connected.tsx`** — **78** строк (`wc -l`). Тонкий слой (маппинг опций + иконки + i18n). Полное удаление шима отложено: публичный API экрана и Cosmos завязаны на **`AdvertisementSortModal`**. Дублирования разметки модалки нет. |
| (e) Оценка «канон vs as-is» | Высокая | Канон из R&D **Option 2** достигнут: **`SortChoiceOption`** + билдеры в **`Feature/sort`**, единая цепочка списка, surface-префиксы testID в одном месте. Остаток: legacy-молекула + реэкспорт типов до удаления фикстуры. |

## Рекомендации (не блокеры)

- При следующем рефакторе объявлений: опционально переименовать дефолтный **`testIDPrefix`** рекламной модалки в строку, согласованную с **`SORT_SURFACE_OPTION_TEST_ID_PREFIX['advertisement-catalog']`**, и обновить Maestro/RNTL одним проходом (сейчас оба паттерна документированы в **`modal-data-map.md`**).
- **`SortSelectWithSearch`**: удалить после переноса/удаления Cosmos-фикстуры, если продукт не требует визуального регресса.

## Следующий шаг

**`/reflect`** по **`satib-feature-sort-unification-2026-04-12`** → при необходимости **`/archive`** снапшот эпика.
