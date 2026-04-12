# R&D: Централизованный паттерн выбора сортировки (модалка вместо дропдауна)

**Date:** 2026-04-12  
**Task:** `centralized-sort-choice-modal-architecture-2026-04-12` (сквозной UX: HomeSubcategories, Advertisement, Payments; единый контракт опций + иконки)  
**Status:** final  
**Triggered by:** `/rnd` (запрос: найти все модалки сортировки; абстракция для интеграции; контекст заголовка/вариантов/проброса значения; иконки; замена дропдауна на модалку)

## Research Question

Как унифицировать **UI и типы** выбора режима сортировки в Satib так, чтобы один паттерн покрывал **курсорные ленты** (`HomeSubcategories`), **локальный каталог** (`Advertisement`) и **toolbar Payments** (`SortSelectWithSearch`), с поддержкой **иконок**, **Lingui-строк из Connected** и явного **проброса id** в data-слой без дублирования разметки модалок?

## Constraints (non-negotiable)

- **Mobile (Satib):** React Navigation (без Expo Router); Triple Split для экранов; строки Lingui — в Connected, во View — готовые строки.
- **Курсорные ленты:** смена сортировки = **новый server query** + сброс cursor; клиентский re-sort «всех страниц» **не** канон (см. `rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`, `rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md`).
- **Экран Advertisement:** по **ADR-20260323** сортировка **client-side** — сохраняем доменный ключ + `sortAdvertisements`; унификация касается **presentation**, не отменяет ADR.
- **Payments:** сервер валидирует только **`order=asc|desc`** для «новые/старые»; локальные режимы по сумме остаются явно локальными (`rnd-payments-search-sort-modal-local-backend-validation-2026-04-10.md` — Option 2).
- **Существующие ADR/R&D:** не противоречим **adr-20260410-search-ads-list-query-validation**, **adr-20260323-advertisement-sorting-modal-client-runtime**, **adr-20260324-universal-search-modal-architecture** (модалка без сетевой оркестрации внутри).

## Инвентаризация: где сейчас «сортировка» в UI

| Компонент / зона | Файл(ы) | Паттерн UX | Тип опции | Примечание |
|------------------|---------|------------|-----------|------------|
| **`SortingModal`** | `satib/components/Modal/SortingModal/*` | **Bottom sheet** (`ModalWrapper`), `ModalAppHeader` + `ModalOptionRow`, состояния loading/error/empty | `{ id, label }` (`SortingOptionItem`) | **HomeSubcategories** (`HomeSubcategories.connected.tsx`): видимость + `onSelect(id)` → маппер `mapHomeSubcategoriesSortIdToPublicSort` |
| **`AdvertisementSortModal`** | `satib/components/Modal/AdvertisementSortModal/*` | **Bottom sheet**, свои `Pressable`-строки | `SortSelectOption` (`id`, `label`) + **иконки** через `SymbolView` + `getOptionIconName(optionId)` | Экран **`Advertisement`**; дублирует часть ответственности `SortingModal` (список опций), другой визуал |
| **`SortSelectWithSearch`** | `satib/components/Molecules/SortSelectWithSearch/SortSelectWithSearch.tsx` | **Встроенный дропдаун** (expand + `ScrollView` + поиск по подстроке), не `ModalWrapper` | `SortSelectOption` | **`Payments.screen.tsx`** — то, что продукт хочет заменить на модалку |
| **Favorites** | `SavedSearchCard`, `Favorites.connected` | Только **отображение** `sortLabel` из сохранённого поиска | — | Отдельная модалка сортировки не найдена; не входит в scope унификации выбора |

**Вывод по коду:** две реализации «настоящей» модалки сортировки (`SortingModal` vs `AdvertisementSortModal`) + один дропдаун (`SortSelectWithSearch`). Общий минимальный контракт сегодня — **`id` + `label`** (`SortSelectOption` совместим с `SortingOptionItem` по полям).

## Options

### Option 1 — Расширить только `SortingModal`: иконки + поиск в одном компоненте

**Описание:** Добавить в `SortingModal.types` опциональные поля (`icon`, `leading`, `keywords` для фильтра), внутренний поиск и ветку рендера как у `AdvertisementSortModal`. `AdvertisementSortModal` удалить/проксировать в `SortingModal`.

**Скетч:** один большой `SortingModal.screen.tsx` + флаги `variant: 'plain' | 'icons' | 'searchable'`.

### Option 2 — Единый тип опций + один «канонический» bottom sheet + тонкие обёртки (рекомендуется)

**Описание:**

1. Ввести общий тип (имя на выбор команды, например **`SortChoiceOption`**):  
   `id`, `label`, опционально **`leading`** в терминах уже существующего **`ModalOptionRow`** (`leading: { type: 'symbol', name }` / `'none'` / при необходимости asset id) **или** отдельное поле `iconKey` с таблицей маппинга в UI-слое.
2. **`SortingModal`** оставить **каноническим** bottom sheet для списка опций (уже есть `ModalState`, a11y через `ModalOptionRow`, Cosmos/fixtures). Расширить пропсы так, чтобы поддержать **leading** без копипасты `Pressable` из `AdvertisementSortModal`.
3. **`AdvertisementSortModal`**: либо стать **re-export**/тонкой обёрткой над `SortingModal` с пресетом иконок для `new`/`old`/…, либо удалить после миграции экрана на общий компонент.
4. **`SortSelectWithSearch` (Payments):** заменить на **ту же модалку**: триггер на экране (как сейчас «заголовок + текущее значение») открывает `SortingModalConnected`; выбор → `onSelect` в Connected; опционально сохранить **поиск по опциям** как опцию `sortingModalSearchable?: boolean` или отдельный маленький хук `useFilteredSortOptions(options, query)`.
5. **«Абстрактная функция» для интеграции:** не глобальный React Context по умолчанию, а **фабрика/хелпер без UI**, например `createSortChoiceState()` или явный паттерн из трёх частей:  
   - `sortModalVisible` + `setSortModalVisible`  
   - `selectedSortId` + `onSelectSortId`  
   - **`mapSortIdToPayload`** (разный по фичам: `PublicAdsListSort | undefined`, `AdvertisementSortKey`, `order` для balance) — мапперы уже вынесены для Home (`mapHomeSubcategoriesSortIdToPublicSort.ts`), для My Ads — `mapSortToBackend` в `advertisementMyAdsMapping.ts`.  
   Контекст **модалки** = обычные **props** снизу вверх; глобальный Context только если появится ≥3 экрана с идентичным shared state (YAGNI).

**Скетч файлов:** `satib/components/Modal/SortingModal/SortingModal.types.ts` — расширение `SortingOptionItem`; опционально `satib/domain/sortChoice.ts` — тип + `filterSortOptionsByQuery()`; миграция `Payments.screen.tsx` + `Payments.connected.tsx`.

### Option 3 — `SortChoiceProvider` (React Context) + единая «служба» модалки на корне

**Описание:** Провайдер держит `visible`, `title`, `options`, `resolve`; любой экран вызывает `openSortChoice(config)`.

**Минусы:** сложнее тестировать, риск скрытых связей, дублирование с оркестрацией экрана; против **явного состояния в Connected** из playbook.

## Trade-offs

| Criterion | Option 1 — монолитный SortingModal | Option 2 — shared type + расширенный SortingModal + мапперы в фичах | Option 3 — Context provider |
|-----------|-------------------------------------|----------------------------------------------------------------------|------------------------------|
| Security | Без изменений | Без изменений | Риск «глобальных» колбэков |
| Go/RN compatibility | N/A | N/A | N/A |
| Performance | Один тяжёлый компонент | Ленивая модалка по-прежнему на экране | Меньше mount’ов, но сложнее инвалидация |
| Maintainability | Средняя (рост ветвлений) | **Высокая** (один список, фичи владеют данными) | Низкая-средняя |
| Docker/CI impact | Низкий | Низкий | Низкий |
| Time to implement | Средний | Средний (миграция 2 потребителей) | Высокий |

## Recommendation

**Option 2** is recommended.

**Rationale:** Уже есть рабочий **`SortingModal`** с empty/loading/error и тестами; **`AdvertisementSortModal`** дублирует shell модалки и жёстко привязывает иконки к `optionId` в `getOptionIconName`. Централизация должна быть **в типе опции + строке списка** (`ModalOptionRow` с `leading`), а «как значение уходит в API» — остаётся **в Connected + чистых мапперах** (курсорные ленты vs client sort vs `order`). **Payments:** заменить **`SortSelectWithSearch`** на bottom sheet того же семейства, чтобы выполнить требование «дропдаун → модалка» и снизить расхождение UX. Глобальный Context (**Option 3**) не вводить до появления реального cross-screen sharing.

**Не смешивать в одном абстрактном слое:** server-side sort (Home, future server-driven lists) и client-only sort (Advertisement) — общий только **UI выбора id**; семантика после выбора остаётся в документированных мапперах (см. существующие R&D по лентам).

## Impact on RFC / ADR

- **RFC:** при появлении общего компонента — короткий patch к `rfc-home-subcategories-ads-display-2026-04-09.md` (ссылка на общий `SortingModal` API); для Payments — мини-секция в профильном RFC или `tasks.md` плане.
- **Creates/updates ADR:** зафиксировано в **`adr-20260412-satib-sort-ui-unified-feature-layer.md`** (форма выбора id + Feature `sort`); **ADR-20260323** остаётся про **runtime sort**, не про форму модалки.
- **Contradicts existing ADR:** **NO**.

## Implementation closure (2026-04-12)

Эпик **`satib-feature-sort-unification-2026-04-12`** (FS-0…FS-9) реализовал **Option 2**: модуль **`satib/components/Feature/sort/`**, расширенный **`SortingModal` / `SearchableListModal`**, Payments без **`SortSelectWithSearch`**, **`AdvertisementSortModal`** как thin layer над **`SortingModalConnected`**, deprecated legacy-молекула. Архитектурное решение зафиксировано в **ADR:** `memory-bank/decisions/adr-20260412-satib-sort-ui-unified-feature-layer.md`. Итоговая рефлексия: `memory-bank/reflection/reflection-satib-feature-sort-unification-2026-04-12.md`.

## References

- Код: `satib/components/Modal/SortingModal/`, `satib/components/Modal/AdvertisementSortModal/`, `satib/components/Molecules/SortSelectWithSearch/`, `satib/screens/HomeSubcategories/HomeSubcategories.connected.tsx`, `satib/screens/advertisement-screen/Advertisement.screen.tsx`, `satib/screens/Payments/Payments.screen.tsx`
- R&D: `memory-bank/creative/rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md`, `memory-bank/creative/rnd-advertisement-sorting-modal.md`, `memory-bank/creative/rnd-payments-search-sort-modal-local-backend-validation-2026-04-10.md`
- ADR: `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`, `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`, `memory-bank/decisions/adr-20260324-universal-search-modal-architecture.md`, `memory-bank/decisions/adr-20260412-satib-sort-ui-unified-feature-layer.md`
