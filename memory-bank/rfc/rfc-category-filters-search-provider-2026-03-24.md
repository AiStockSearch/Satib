# RFC: Category Filters + Search Provider Separation

## Summary

Выделить search-flow (сохранение/восстановление поисковых запросов и фильтров) в отдельный `SearchProvider`, отделив его от `Famous` (избранное), и довести экран `CategoryFilters` до состояния production-ready с prefill, нормализацией payload и модалкой выбора источника карты (`list | geolocation | yandex | webview`).

## Problem / Goal

- Сейчас search-запросы исторически хранятся в ветке `famous.searchQueries`, что семантически смешивает избранное и поиск.
- Экран фильтров должен:
  - сохранять запрос в search-контур;
  - восстанавливаться при повторном открытии;
  - отдавать типизированный payload;
  - поддерживать выбор источника карты без Google provider.

## Non-goals

- Полная миграция state-shape `famous.searchQueries -> search.savedQueries` в DataStore (отдельная задача).
- Полноценная production-интеграция реального map SDK (Yandex native/WebView map canvas) на этом этапе.
- Полная backend-оркестрация фильтров (история, версии, multi-device sync) на этом этапе.

## Current Architecture

- `FamousProvider` управляет:
  - `paymos`,
  - `pinnedPaymosIds`,
  - `searchQueries` (legacy).
- `CategoryFilters` уже умеет собирать фильтры, но раньше был привязан не к выделенному search-контексту.

## Proposed Architecture

### 1) Separate Search Provider

- Добавить `SearchProvider` и `useSearch()` в `satib/core/react/contexts/SearchContext.tsx`.
- `SearchProvider` предоставляет:
  - `searchQueries`,
  - `addSearchQuery`,
  - `removeSearchQuery`,
  - `clearSearchQueries`.
- `FamousProvider` остаётся для избранного.

### 2) Category Filters Contract

- Вынести общий контракт фильтра в `satib/utils/searchFilters.ts`:
  - `SearchFilterPayload`,
  - `MapSource`,
  - `normalizeFilterPayload()`,
  - `getInitialValuesFromSearchQueries()`.
- `CategoryFilters` использует:
  - prefill из последнего saved query;
  - нормализованный payload при Apply;
  - debug JSON-вывод только в `__DEV__`.

### 3) Map Source Modal (modeled)

- Внутри `CategoryFilters` используется модалка выбора источника:
  - `list`,
  - `geolocation`,
  - `yandex`,
  - `webview`.
- Выбранный source включается в payload как `mapSource`.

## User Flow

```mermaid
flowchart TD
  A[Open CategoryFilters] --> B[Prefill from latest search query]
  B --> C[User edits filters]
  C --> D[Open location source modal]
  D --> D1[list]
  D --> D2[geolocation]
  D --> D3[yandex]
  D --> D4[webview]
  D1 --> E[Apply]
  D2 --> E
  D3 --> E
  D4 --> E
  E --> F[normalizeFilterPayload]
  F --> G[useSearch.addSearchQuery]
  G --> H[Optional DEV Alert(JSON)]
  H --> I[goBack]
```

## State Machine (CategoryFilters)

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Editing: user changes fields
  Editing --> LocationSourceModalOpen: tap location field
  LocationSourceModalOpen --> Editing: source selected
  Editing --> Submitted: tap apply
  Submitted --> Persisted: addSearchQuery(normalized)
  Persisted --> Closed: navigation.goBack()
  Editing --> Cleared: tap clear
  Cleared --> Editing
```

## Data Contract

```ts
type MapSource = 'list' | 'geolocation' | 'yandex' | 'webview';

type SearchFilterPayload = {
  category: string;
  location: string;
  price: { min: number | null; max: number | null };
  condition: 'any' | 'new' | 'used';
  /** Диагональ экрана — мультивыбор (список значений). */
  diagonal: string[];
  processorManufacturers: string[];
  processorModels: string[];
  rating: { from: number; to: number }; // clamped 0..10
  exchangeEnabled: boolean;
  mapSource: MapSource;
};
```

- Нормализация и prefill:
  - `normalizeDiagonals(value)` — приводит `unknown` к `string[]`; поддерживает **legacy**: одна строка из старых сохранённых запросов превращается в массив из одного элемента.
  - `CategoryFiltersInitialValues.diagonal: string[]` — начальные выбранные диагонали (дефолт в connected: `[первая опция из списка]` или `[]`, см. `satib/utils/searchFilters.ts`).

### CategoryFilters UI (реализация, согласовано с кодом)

- Секции на `SectionList` + **renderer registry** (`CategoryFilters.itemRenderers.tsx`, `CategoryFilters.sections.ts`).
- Шапка: **`AppHeader`** (`CategoryFilters.screen.tsx`).
- **Shared UI-kit (global):** молекулы и организмы фильтров вынесены из `screens/CategoryFilters/components/*` в **`satib/components/Molecules/`** и **`satib/components/Organisms/`**:
  - `FilterSelectField`, `NumericRangeInputs`, `ConditionSegmentedControl`, `PriceRangeSlider`;
  - `FilterAccordionBlock`, `PriceFilterBlock` (+ `priceSliderMath`), `ProcessorAccordionBlock`.
  - Импорты в экране: `@/components/Molecules/...`, `@/components/Organisms/...`.
- **React Cosmos:** для перечисленных компонентов — `*.fixture.tsx` рядом с кодом; дополнительно добавлены фикстуры для ряда глобальных молекул без Cosmos и для **`AdvertisementList`**; карта модулей — `satib/cosmos.imports.ts` (автогенерация Cosmos).
- **Диагональ** и **рейтинг продавца**: аккордеоны **`FilterAccordionBlock`**; опции диагонали приходят снаружи (`diagonalOptions` из connected, пока fallback к константам); выбор диагонали — **мультивыбор** через **`SettingsFormCheckboxRow`**, состояние `selectedDiagonals: string[]`, toggle через `onToggleDiagonalOption`.
- **Товары на обмен**: **`SmoothToggleSwitch`** (в Jest фикстурах — локальный mock, чтобы не тянуть Reanimated).
- Производитель/модель: **`ProcessorAccordionBlock`** + мультиселект-модалки; снятие чекбокса синхронизирует `selectedManufacturers` / `selectedModels`.

## Integration Points

- `satib/wrapper/AppWrapper.tsx`:
  - `AppCoreProvider -> SearchProvider -> FamousProvider`.
- `satib/screens/CategoryFilters/CategoryFilters.connected.tsx`:
  - `useSearch()` for save flow.
- `satib/screens/Favorites/Favorites.connected.tsx`:
  - saved searches via `useSearch()`;
  - favorites via `useFamous()`.
- `satib/utils/searchFilters.ts`:
  - normalization + prefill helpers.

## Error Model

- Некорректные числовые поля (`price`, `rating`) не валят экран:
  - `normalizeFilterPayload` приводит значения и использует fallback.
- Отсутствие saved queries:
  - prefill использует default values.
- Нарушение provider tree:
  - `useSearch()` бросает явную ошибку `SearchProvider is missing`.

## Logging / Observability

- На текущем этапе debug-наблюдаемость: `Alert(JSON)` только в `__DEV__`.
- Follow-up:
  - добавить analytics события:
    - `category_filters_open`,
    - `category_filters_apply`,
    - `category_filters_map_source_selected`.

## Test Plan

- Unit:
  - `SearchContext.test.tsx`: add/dedup/remove/clear.
- Integration:
  - `Favorites.integration.test.tsx`: совместная работа `useFamous` + `useSearch`.
- Regression:
  - `CategoryFilters` apply path и prefill behavior.

## Execution Plan

1. ✅ Добавить `SearchProvider` и подключить его в app tree.
2. ✅ Переключить `CategoryFilters` на `useSearch()` и сохранить normalized payload.
3. ✅ Вынести search helpers в `utils/searchFilters.ts`.
4. ✅ Добавить prefill `CategoryFilters` из последнего saved query.
5. ✅ Перевести `Favorites` saved searches на `useSearch()`.
6. ✅ Добавить/обновить тесты (`SearchContext` + `Favorites integration`).
7. ⏳ Follow-up: вынести `searchQueries` из `famous` в отдельную ветку DataStore.

## Sync Status (2026-03-24, final build + follow-up isolation pass)

- RFC синхронизирован с реализацией и microtasks в `memory-bank/tasks.md` (`Core infra` M10-M16).

### Sync patch (2026-03-23, `/sync_rfc` — UI-kit границы + Cosmos)

- **Публичное размещение UI блоков фильтров:** компоненты перенесены в глобальный kit (`satib/components/Molecules|Organisms`), экран импортирует только публичные пути `@/components/...`.
- **Cosmos:** фикстуры для блоков фильтров и расширенное покрытие молекул/`AdvertisementList`; `CategoryFilters.components.fixture.test.tsx` импортирует фикстуры через `@/components/...`; `cosmos.imports.ts` содержит соответствующие записи.
- **Тесты:** `priceSliderMath.test.ts` использует импорт из `@/components/Organisms/PriceFilterBlock/priceSliderMath`.

### Sync patch (2026-03-23, `/sync_rfc` — контракт + UI)

- **Данные:** `filters.diagonal` / `SearchFilterPayload.diagonal` — **`string[]`** (мультивыбор); `normalizeDiagonals` + совместимость со **legacy string** в сохранённых запросах.
- **CategoryFilters:** аккордеоны `FilterAccordionBlock` (диагональ + рейтинг); диагональ — чекбоксы `SettingsFormCheckboxRow`; обмен — `SmoothToggleSwitch`; список опций диагонали передаётся как `diagonalOptions` (источник — connected, с fallback-константами).

- Реализовано:
  - `SearchProvider` + `useSearch`;
  - `CategoryFilters` prefill + normalized payload;
  - map source modal modeling (`list|geolocation|yandex|webview`);
  - map picker flow (`lat/lng/address`) для `yandex|webview`;
  - API persistence adapter (`GET/POST /api/v1/search/filters/latest`) с graceful fallback;
  - search analytics events (`category_filters_open/apply/map_source_selected`);
  - `Favorites` saved searches migration на `useSearch`;
  - callback-contract hardening для `SearchableListModal` (M7);
  - post-refactor isolation для `CategoryFilters` (M1-M7):
    - VM builder вынесен в `buildCategoryFiltersVm(i18n)`;
    - source-selection orchestration вынесен в `resolveMapSourceSelection`;
    - option constants вынесены в `CategoryFilters.constants.ts`;
    - wrapper-level selectors вынесены в pure helpers.
  - таргетные тесты (`SearchContext`, `Favorites integration`, `searchFilters`, `categoryFiltersApi`, `SearchableListModal`) green.
- Дополнительная валидация (idempotent verification re-run):
  - `CategoryFilters` regression pack: `7/7` suites, `19/19` tests green;
  - `ReadLints` по `satib/screens/CategoryFilters` без новых ошибок.
- В backlog вынесены:
  - state migration `famous.searchQueries -> search.savedQueries`.

## Risks / Trade-offs

- Пока сохраняется legacy state-shape (`famous.searchQueries`) — семантический долг.
- Без full map picker пока нет координат, только source и текстовая локация.
- Выбор варианта A (provider-separation без state migration) минимизирует риск и ускоряет поставку.

## References

- ADR: `memory-bank/decisions/adr-20260324-category-filters-map-provider-yandex-webview.md`
- R&D: `memory-bank/creative/rnd-category-filters-map-provider-yandex-webview.md`
- Related task tracking: `memory-bank/tasks.md` (`Core infra M9`)
