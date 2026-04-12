# Modal data map — sort surfaces (as of 2026-04-12)

Цель: одна таблица **откуда данные модалки / куда уходит выбор**, до рефакторинга в `Feature/sort`.

## Surfaces

| Surface ID | Screen / entry | State (sort-related) | Options source | Modal / control | `onSelect` / handler | Downstream (mapper / query) |
|------------|----------------|----------------------|------------------|-----------------|----------------------|-----------------------------|
| **home-subcategories-feed** | `satib/screens/HomeSubcategories/HomeSubcategories.connected.tsx` | `sortModalVisible`, `selectedSortId` (`string \| null`) | **`buildHomeSubcategoriesSortChoiceOptions`** в **`useHomeCustomText`** → **`withHomeSubcategoriesSortRowIcons`** в Connected (**`SymbolView`** per row) | **`SortingModalConnected`** (`optionTestIDPrefix` / `closeButtonTestID` / **`selectedId`**) | `onSelectSortOption` — если id === **`HOME_SUBCATEGORIES_FEED_SORT_ID.RESET`** → `null`, иначе id; закрывает модалку | `sortId` в **`useHomeBackendViewModel`** → **`useHomeAdsData`** → **`mapHomeSubcategoriesSortIdToPublicSort`** → query `sort` (+ `isHomeSubcategoriesSortAppliedToQuery` для toolbar) |
| **advertisement-catalog** | `satib/screens/advertisement-screen/hooks/useAdvertisementScreenViewModel.ts` (+ `Advertisement.screen.tsx`) | `sortModalVisible`, `selectedSortKey` (`AdvertisementSortKey`) | **`useAdvertisementSortLabels`** → `sortOptions` (`SortSelectOption[]`) | **`AdvertisementSortModal`** (props: `visible`, `options`, `selectedId`, `onSelect`, `onClose`) | **`useAdvertisementSortingAndResetHandler`** — маппинг id модалки → `AdvertisementSortKey`, reset, закрытие | **`sortAdvertisements`** / pagination hooks — **client-side** sort (**ADR-20260323**); My Ads path: **`mapSortToBackend`** в `advertisementMyAdsMapping.ts` при API-режиме |
| **payments-ledger** | `satib/screens/Payments/Payments.connected.tsx` → `Payments.screen.tsx` | `sortModalVisible`, `selectedSortId` (`useState`, default `'new'`) | **`buildPaymentsLedgerSortChoiceOptions`** (Lingui labels в Connected) | **`SortingModal`** (`searchEnabled={false}` через стек) | **`onSelectSortFromModal`** → **`setSelectedSortId`** + закрытие модалки | `order = selectedSortId === 'old' ? 'asc' : 'desc'` для **`useUserMeBalanceQuery`**; `amount-high` / `amount-low` — **локальная** пересортировка списка в `useMemo` (**rnd-payments-search-sort-modal** Option 2); **`SORT_SURFACE_OPTION_TEST_ID_PREFIX['payments-ledger']`** |

## Implementation detail (SortingModal stack)

- **`SortingModalConnected`** (`SortingModal.connected.tsx`) **не** рендерит `SortingModalScreen` напрямую: он маппит `options` в **`SearchableListModalConnected`** с `searchEnabled={false}`, `mode="single"`, `optionTestIDPrefix="sorting-modal-option"`.
- **`SortingModal.screen.tsx`** остаётся в репозитории (экспорт из `index.ts`) и используется в fixtures/integration тестах папки `SortingModal/` — **расхождение «имя модуля vs runtime UI»**; при FS-3 решить, расширять **SearchableListModal** item model (leading) или консолидировать на одном screen.

## Legacy (не использовать в новых экранах)

| Компонент | Статус |
|-----------|--------|
| **`SortSelectWithSearch`** (`Molecules/`) | **Deprecated** — только Cosmos-фикстура; тип **`SortSelectOption`** = база **`SortChoiceOption`** в **`@/components/Feature/sort`**. |

## Out of scope (запись для границы)

| Зона | Примечание |
|------|------------|
| **Favorites** | Только **`sortLabel` / `sortByLabel`** в карточке сохранённого поиска — нет модалки выбора сортировки в этом эпике. |

## Related files (быстрый индекс)

- Home: `HomeSubcategories.constants.ts` (`HOME_SUBCATEGORIES_SORT_MODAL_*` для маппера/лейблов), `hooks/useHomeCustomText.ts` (**`buildHomeSubcategoriesSortChoiceOptions`**), `HomeSubcategories.connected.tsx` (**`HOME_SUBCATEGORIES_FEED_SORT_ID.RESET`**), `data/mapHomeSubcategoriesSortIdToPublicSort.ts`, `data/isHomeSubcategoriesSortAppliedToQuery.ts`
- Advertisement: `components/Modal/AdvertisementSortModal/*`, `hooks/useAdvertisementSortLabels.ts` (**`SortSelectOption`** из **`@/components/Feature/sort`**), `hooks/useAdvertisementSortingAndResetHandler.ts`
- Payments: `components/Feature/sort/sortSurface.builders.ts` (**`buildPaymentsLedgerSortChoiceOptions`**), `screens/Payments/*` (**`SortingModal`**)
