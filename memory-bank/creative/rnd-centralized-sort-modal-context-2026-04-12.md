# R&D: централизованный контекст модалки сортировки (иконки, домены, передача значения)

**Date:** 2026-04-12  
**Task:** `centralized-sort-modal-context-2026-04-12` (сквозной UX: `HomeSubcategories`, «Мои объявления», `Payments`, будущие ленты)  
**Status:** final  
**Triggered by:** `/rnd` (запрос: найти все модалки сортировки; абстракция для интеграции — заголовок, способ сортировки, прокидывание в запросы/списки, иконки по вариантам)

## Research Question

Как **унифицировать** UI и контракт выбора сортировки в приложении так, чтобы один раз описать **заголовок модалки, список опций с иконками, выбранное значение и семантику** (серверный query vs локальная пересортировка), и **переиспользовать** это на лентах с разными бэкендами (`GET /search/ads`, «Мои объявления», баланс/транзакции)?

## Constraints (non-negotiable)

- **Mobile (Satib):** React Navigation; **Triple Split** / Connected готовит строки Lingui; View — презентация.
- **Стили:** `StyleSheet.create` / тема Restyle; без Expo Router.
- **Курсорные ленты:** смена серверного `sort` должна сбрасывать infinite query (канон уже в `rnd-home-listings-sort-filter-backend-validation-2026-04-10.md` и `rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md`).
- **«Мои объявления»:** client-side sort + гибрид с API — зафиксировано в `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md` и `rnd-advertisement-sorting-modal.md` (не ломать доменную семантику при унификации UI).
- **Payments:** `order asc|desc` на сервере + локальные режимы по сумме — `rnd-payments-search-sort-modal-local-backend-validation-2026-04-10.md` (**Option 2**).
- **Модалки (пакетная унификация):** `rnd-modal-system-unification.md` — предпочтительно **типы → UI**, smoke после миграций.

### Существующие ADR / R&D (не противоречить)

- `adr-20260410-search-ads-list-query-validation.md` — валидация query для публичных лент.
- `rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md` — UI id ↔ `PublicAdsListSort`, исправление копирайта/модели.
- `adr-20260324-universal-search-modal-architecture.md` — модалка не владеет сетевой оркестрацией (применимо: сорт-модалка только эмитит `onSelect`).

## Инвентаризация: все варианты «сортировка + модалка / sheet» в `satib/`

| Компонент / паттерн | Путь | Где используется | UX | Иконки у опций | Выбор / состояние |
|---------------------|------|------------------|----|----------------|-------------------|
| **SortingModal** (`SortingModalConnected` → `SortingModalScreen`) | `satib/components/Modal/SortingModal/` | **`HomeSubcategories.connected`** | Bottom sheet, `ModalAppHeader` + `ModalOptionRow`, loading/error/empty | **Нет** (`leading: { type: 'none' }`) | `onSelect(id)`; опции `{ id, label }` из `useHomeCustomText`; сброс через id `reset` |
| **AdvertisementSortModal** | `satib/components/Modal/AdvertisementSortModal/` | **`Advertisement.screen`** («Мои объявления») | Bottom sheet, кастомные `Pressable` + `SymbolView` | **Да** — `getOptionIconName(optionId)` (expo-symbols) | `selectedId`, `onSelect`, `options: SortSelectOption[]` |
| **SortSelectWithSearch** | `satib/components/Molecules/SortSelectWithSearch/` | **`Payments.screen`** | **Не модалка**: collapsible dropdown на экране + поиск по подписи опций | SVG «sort» на кнопке; в списке **без** иконок на строку | `selectedId`, `title` + `value` (текущая подпись), `onSelect` |

**Дополнительно (не модалки, но связано):**

- **`AdvertisementScreenFilterBar`** — кнопка открытия сорт-модалки, иконка в тулбаре зависит от `selectedSortId` (`SymbolView`).
- **`useAdvertisementMyAdsPagination` / `mapSortToBackend`** — маппинг UI-ключа → query API.
- **`mapHomeSubcategoriesSortIdToPublicSort`** — UI id → `sort` для публичных лент.

**Вывод инвентаризации:** фактически **две** реализации bottom-sheet списка сортировки (**SortingModal** vs **AdvertisementSortModal**), плюс **отдельный** паттерн для Payments (встроенный dropdown). Тип опции **`SortSelectOption`** (`id` + `label`) уже общий между Advertisement и Payments, но **SortingModal** использует **`SortingOptionItem`** без поля иконки.

## Options

### Option 1 — Расширить существующий `SortingModal`: единый bottom-sheet + опциональные иконки

**Описание:** Расширить `SortingOptionItem` полями `leading?: ModalOptionRow['item']['leading']` или `iconKey?: string` + централизованный резолвер (как сейчас `getOptionIconName` в Advertisement). Реализовать **selected** state в `ModalOptionRow`, если его ещё нет, или обёртку. **AdvertisementSortModal** постепенно заменить на `SortingModal` с теми же `testID` aliases.

**Скетч:** `createSortModalOptions({ domain: 'ads-public' | 'my-ads' | 'payments' })` не обязателен — опции остаются в Connected/hook, но **тип опции** единый.

### Option 2 — Headless `defineSortModal` + один презентационный компонент (recommended)

**Описание:** Ввести **чистую конфигурацию** (без React), например:

```ts
// иллюстративный контракт (не код в репо)
type SortOptionDef<TId extends string = string> = {
  id: TId;
  label: string;
  icon?: 'sparkles' | 'clock' | … | { type: 'none' };
  /** для документации и бейджей «применено» */
  appliesToQuery?: boolean;
};
type SortModalVm<TId extends string = string> = {
  title: string;
  closeLabel?: string;
  options: SortOptionDef<TId>[];
  selectedId: TId | null;
};
```

Презентация — один **`SortingModalScreen`**, принимающий `vm` + `onSelect`. **Доменные мапперы** живут рядом с фичей: `mapHomeSubcategoriesSortIdToPublicSort`, `mapSortToBackend`, Payments — `order` + локальный `useMemo` для amount — **без** смешивания внутрь модалки.

**Скетч функции для «центральной интеграции»:** `buildSortModalVm({ title, options, selectedId })` + опционально `withIconsFromRegistry(DEFAULT_SORT_ICONS)` — чистые функции, легко тестировать.

### Option 3 — Глобальный контекст / портал `SortModalProvider` + `openSort({ scope, onCommit })`

**Описание:** Императивное открытие из любого экрана, конфиг в одном месте.

**Минусы:** сложнее типизировать `scope`, выше риск скрытых зависимостей, тяжелее RNTL; противоречит духу **явного state в Connected** из playbook.

## Trade-offs

| Criterion | Option 1 — расширить SortingModal | Option 2 — headless `defineSort` + один screen | Option 3 — глобальный provider |
|-----------|-----------------------------------|-----------------------------------------------|--------------------------------|
| Дублирование UI | Среднее до удаления AdvertisementSortModal | Низкое после миграции | Низкое |
| Типобезопасность per-domain | Хорошая при дженерике `SortingModal<TId>` | **Отличная** (mapper отдельно от vm) | Средняя |
| Тестируемость | Средняя | **Высокая** (pure builders + RNTL на один screen) | Ниже |
| Payments (не модалка) | Всё равно отдельный `SortSelectWithSearch` | Общий тип **`SortOptionDef`** + общий поиск/фильтр опций при желании | Не помогает |
| Соответствие ADR modal/search | Да | **Да** (модалка остаётся «глупой») | Риск размытия границ |
| Время внедрения | Среднее | Среднее (миграция Advertisement → SortingModal) | Высокое |

## Recommendation

**Option 2** is recommended.

**Rationale:** Один **презентационный** bottom-sheet (на базе уже универсального **`SortingModal`** + `ModalOptionRow`) и **чистые фабрики VM** дают то, что вы описали как «контекст модального окна»: заголовок, список опций с иконками, текущий выбор. Передача «как сортировать» в список/API остаётся **в Connected** через уже существующие мапперы (`mapHomeSubcategoriesSortIdToPublicSort`, `mapSortToBackend`, `order` в Payments) — модалка только возвращает **`id`**. **Payments** не форсировать в тот же bottom-sheet: оставить **`SortSelectWithSearch`**, но **выровнять тип опции** с `SortingOptionItem` / `SortOptionDef` (один экспорт из `components/Molecules` или `types/sortUi.ts`). **AdvertisementSortModal** — кандидат на **deprecate** после добавления иконок/selected state в **`SortingModal`**, с сохранением **`testID`** префикса `advertisement-sort-modal-*` для регрессии.

**Иконки:** расширить контракт опции полем `icon` (или `leading`) и централизовать **таблицу id → asset**; для SF Symbols на iOS сохранить осторожность из **`rnd-modal-system-unification`** (миграция на SVG поэтапно).

**If inconclusive:** Короткий spike: добавить в **`SortingModal`** опциональный `selectedId` + `leading` в одной фиче (**HomeSubcategories**), затем перенести **My Ads** без смены поведения сортировки.

## Impact on RFC / ADR

- **Feeds into:** уточнение секции «Sort UI» в `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md` (или общий UI-kit RFC) — единый компонент списка опций.
- **Creates/updates ADR:** не обязателен до удаления **AdvertisementSortModal**; при удалении — мини-ADR «единый SortingModal + icon contract».
- **Contradicts existing ADR:** **NO** (ADR по client-side My Ads касается **данных**, не запрещает общий UI).

## References

- Код: `satib/components/Modal/SortingModal/`, `satib/components/Modal/AdvertisementSortModal/`, `satib/components/Molecules/SortSelectWithSearch/`, `satib/screens/HomeSubcategories/HomeSubcategories.connected.tsx`, `satib/screens/advertisement-screen/Advertisement.screen.tsx`, `satib/screens/Payments/Payments.screen.tsx`
- R&D: `rnd-home-subcategories-sort-modal-product-backend-2026-04-12.md`, `rnd-payments-search-sort-modal-local-backend-validation-2026-04-10.md`, `rnd-advertisement-sorting-modal.md`, `rnd-modal-system-unification.md`
- ADR: `adr-20260323-advertisement-sorting-modal-client-runtime.md`, `adr-20260410-search-ads-list-query-validation.md`, `adr-20260324-universal-search-modal-architecture.md`
