# ADR-20260412: Satib — единый UI выбора сортировки (Feature `sort` + `SortingModal`)

## Status

Accepted

## Context

В приложении Satib было **три разных UX-паттерна** выбора сортировки: bottom sheet **`SortingModal`** (HomeSubcategories), отдельная разметка **`AdvertisementSortModal`**, встроенный дропдаун **`SortSelectWithSearch`** (Payments). Дублировались типы опций (`id`/`label`), префиксы **testID**, частично — оболочка списка.

Параллельно действовали ADR по **семантике** сортировки после выбора (клиент vs сервер), но **форма** выбора id не была формализована как единая архитектура.

## Decision

1. **Ввести модуль** `satib/components/Feature/sort/` с публичным **`index.ts`**:
   - типы **`SortChoiceOption`**, **`SortSurfaceKind`**, заглушка реестра **`sortSurface.factories`** (расширяемо без глобального React Context на старте);
   - чистые билдеры **`build*SortChoiceOptions`** и константы id (**`HOME_SUBCATEGORIES_FEED_SORT_ID`**, **`ADVERTISEMENT_CATALOG_SORT_ID`**, **`PAYMENTS_LEDGER_SORT_ID`**);
   - **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`** — единая таблица рекомендуемых префиксов для Maestro/RNTL.

2. **Каноническая модалка списка:** развивать существующую цепочку **`SortingModalConnected` → `SearchableListModalConnected`** (leading/subtitle/disabled/keywords, empty/retry для списка).

3. **Payments:** убрать **`SortSelectWithSearch`** с экрана; триггер + та же модалка; маппинг **`order`** остаётся в **`Payments.connected`** (не смешивать с Feature-слоем).

4. **`AdvertisementSortModal`:** оставить **тонкую обёртку** над **`SortingModalConnected`** (иконки **SymbolView** + Lingui заголовок/закрыть); **ADR-20260323** (client-side sort каталога) **не отменяется** — меняется только presentation path.

5. **Legacy:** **`SortSelectWithSearch`** помечен **`@deprecated`** + dev **warn**; тип базовой строки **`SortSelectOption`** в Feature помечен **`@deprecated`** в пользу **`SortChoiceOption`** для новых контрактов.

## Alternatives considered

| Option | Summary | Why not chosen |
|--------|---------|----------------|
| **Монолитный `SortingModal`** со всеми ветклениями (icons/search) | Один компонент, много флагов | Рост сложности, хуже сопровождение |
| **Глобальный `SortChoiceProvider`** | `openSortChoice()` из любого экрана | Скрытые связи, сложнее тесты; YAGNI |
| **Полное удаление `AdvertisementSortModal`** без shim | Меньше файлов | Ломает публичный импорт экрана и Cosmos без отдельной волны миграции testID |

## Consequences

**Positive:** один bottom sheet для трёх продуктовых мест; общие типы и префиксы testID; меньше дублирования разметки; документ **`modal-data-map.md`** как SoT по данным.

**Negative:** остаётся thin **`AdvertisementSortModal`** + два согласованных префикса testID для объявлений до опциональной унификации; **`SortSelectWithSearch`** ещё в дереве для Cosmos.

## Relations

- **Supersedes / clarifies:** нет — дополняет **ADR-20260323** (runtime sort объявлений), **ADR-20260324** (универсальная модалка-поиск), **ADR-20260410** (валидация query sort для лент).
- **R&D:** `memory-bank/creative/rnd-centralized-sort-choice-modal-architecture-2026-04-12.md` (**Option 2**).
- **Код:** `satib/components/Feature/sort/`, `satib/components/Modal/SortingModal/`, `satib/components/Modal/SearchableListModal/`, `satib/components/Modal/AdvertisementSortModal/`, `satib/screens/HomeSubcategories/`, `satib/screens/Payments/`, `satib/screens/advertisement-screen/`.

## References

- Hub: `memory-bank/features/satib-feature-sort-unification-2026-04-12/README.md`
- Reflection: `memory-bank/reflection/reflection-satib-feature-sort-unification-2026-04-12.md`
