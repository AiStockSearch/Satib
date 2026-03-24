# RFC: Universal Search Modal

## Summary

Вынести повторяющийся паттерн `SortingModal` в универсальную модалку поиска с единым UI/UX:
- поле поиска;
- список опций;
- поддержка выбора и закрытия;
- поддержка локальной фильтрации и внешнего (remote) источника данных с дозагрузкой.

## Business Requirements (Step 1 draft)

- Переиспользуемая модалка для разных фич (сортировка, категории, бренды, вакансии, фильтры чатов и т.д.).
- Режим `local`: быстрый поиск по переданному массиву.
- Режим `remote`: данные и пагинация приходят снаружи через контракт callbacks.
- Совместимость с текущим `SortingModal` через compat-адаптер без изменения его внешнего API.
- Режим выбора: `single-select` и `multi-select`.
- Для `remote` режима источник истины по `loading/error/hasMore/cursor/items` находится во внешнем connected-слое; модалка остается универсальным UI+events слоем.

## Open Questions

- Нет открытых вопросов по Step 1.

## Scope & Impact Analysis (Step 2)

### Файлы с прямым влиянием

- Модалка сортировки (текущая реализация-источник):
  - `satib/components/Modal/SortingModal/SortingModal.types.ts`
  - `satib/components/Modal/SortingModal/SortingModal.connected.tsx`
  - `satib/components/Modal/SortingModal/SortingModal.screen.tsx`
  - `satib/components/Modal/SortingModal/index.ts`
  - `satib/components/Modal/SortingModal/SortingModal.fixture.tsx`
  - `satib/components/Modal/SortingModal/SortingModal.integration.test.tsx`
- Публичные реэкспорты модалок:
  - `satib/components/Modal/index.ts`
- Экран-интеграция, где `SortingModal` уже используется:
  - `satib/screens/advertisement-screen/Advertisement.screen.tsx`
  - `satib/screens/advertisement-screen/Advertisement.connected.tsx`
  - `satib/types/advertisementScreen.types.ts`
  - `satib/screens/advertisement-screen/Advertisement.screen.test.tsx`
- Общая инфраструктура модалок (без изменений API на первом шаге, но с учетом ограничений):
  - `satib/wrapper/Modal/wrapper.modal.tsx`
  - `satib/wrapper/Modal/styles.tsx`

### Что переиспользуем

- Triple split-паттерн модалок (`connected/screen/types/index`).
- `ModalWrapper` + bottom-sheet поведение из `wrapper/Modal`.
- Текущую семантику закрытия/выбора (`select` -> `onClose`) как backward-compatible режим.
- Тестовые и fixture-паттерны уже примененные в `SortingModal` и `PaymentMethodModal`.

### Планируемые структурные изменения

- Ввести новую универсальную модалку рядом с `SortingModal`, например:
  - `satib/components/Modal/SearchableListModal/*`
- Оставить `SortingModal` как compat-wrapper над универсальной реализацией.
- Добавить универсальные типы для local/remote режимов и selection mode.
- Добавить managed-input + список + состояния (`loading`, `empty`, `error`, `loadMore`) на уровне presentation.

### Риски и точки поломки

1. **Regression по текущему Sorting UX**  
   Риск: изменение контракта `SortingModalProps` сломает `Advertisement` интеграцию и тесты.
   Митигация: сохранить старый API `SortingModal`, мигрировать через адаптер, покрыть integration test.

2. **Смешение ответственности local/remote**  
   Риск: логика remote пагинации попадет в UI-компонент и усложнит переиспользование.
   Митигация: remote state полностью внешний (уже подтверждено Step1), в модалке только callbacks и render.

3. **Производительность на длинных списках**  
   Риск: текущий map-render в `SortingModal.screen.tsx` не масштабируется.
   Митигация: в универсальной версии использовать `FlatList` + keyExtractor + onEndReached.

4. **Поведенческая неоднозначность multi-select**  
   Риск: неочевидно, когда закрывать модалку и когда отдавать результат.
   Митигация: ввести явный режим submit/action для multi-select и сохранить auto-close только для single-select.

## Data Contracts & Types (Step 3)

### Базовые типы данных

```ts
type SearchItem = {
  id: string;
  label: string;
  subtitle?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  keywords?: string[]; // для локальной фильтрации
};
```

```ts
type SelectionMode = 'single' | 'multi';

type SearchableListModalValue = {
  selectedIds: string[];
};
```

### Контракт пропсов универсальной модалки

```ts
type SearchableListModalProps = {
  visible: boolean;
  onClose: () => void;

  title?: string;
  closeLabel?: string;
  searchPlaceholder?: string;
  submitLabel?: string; // используется в multi

  mode?: SelectionMode; // default: single
  items: SearchItem[];  // в local и remote всегда передается снаружи
  selectedIds?: string[];

  // Источник/поиск
  searchValue?: string; // controlled path (опционально)
  defaultSearchValue?: string; // uncontrolled local path
  onSearchChange?: (query: string) => void;

  // Remote orchestration (управляется снаружи)
  loading?: boolean;
  errorText?: string | null;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onRetry?: () => void;

  // Selection contract
  onChangeSelection?: (nextSelectedIds: string[]) => void;
  onSubmitSelection?: (payload: { selectedIds: string[]; query: string }) => void;
};
```

### Backward-compatible адаптер для SortingModal

```ts
type SortingModalProps = {
  visible: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
  title?: string;
  closeLabel?: string;
  options?: { id: string; label: string }[];
};
```

Маппинг в `SearchableListModal`:
- `mode = 'single'`
- `items = options.map(({id,label}) => ({ id, label }))`
- `search` скрыт/неактивен для sort-сценария (через проп `searchEnabled?: boolean`)
- `onChangeSelection([id])` -> `onSelect(id)` + `onClose()`

### Data flow

1. **Local mode**
   - `connected` передает полный `items`.
   - модалка хранит `query` локально (или controlled через `searchValue`).
   - фильтрация в `useMemo` по `label + keywords`.
   - `single`: select -> emit -> auto-close.
   - `multi`: toggle -> `onChangeSelection`, submit -> `onSubmitSelection`.

2. **Remote mode**
   - источник истины: внешний connected (`query`, `items`, `loading`, `hasMore`, `errorText`).
   - `onSearchChange` триггерит внешний debounce + fetch.
   - `onLoadMore` пробрасывается вниз в `FlatList`/`ScrollPaginatedFlatList`.
   - модалка не знает про cursor/page; только сигнализирует события.

### Performance budget

- Для списков > 30 элементов используем `FlatList` (или `ScrollPaginatedFlatList`).
- Исключаем `map`-рендер как в текущем `SortingModal`.
- `renderItem` мемоизируем, `keyExtractor` обязателен.
- Дебаунс поиска (рекомендация: 250-350мс) держим во внешнем connected для remote.

### Constraints & dependencies

- Новых внешних библиотек не требуется.
- Переиспользуем существующие паттерны:
  - `ModalWrapper` для UI;
  - `ModalDraftWrapper` semantics для разделения `close` vs `submit` (в multi режиме);
  - `ScrollPaginatedFlatList` (при необходимости unified load-more поведения).

## Edge Cases & Acceptance Criteria (Step 4)

### Edge cases checklist

1. **Пустой поиск в local режиме**
   - Ввод пустой строки должен показывать исходный список без потерь порядка.

2. **Нет совпадений**
   - При query без матчей показывается empty-state, а не пустой экран без пояснения.

3. **Быстрый ввод (race по query в remote)**
   - Если ответ на старый query приходит позже нового, UI не должен откатываться на устаревшие данные.
   - Источник защиты от race: внешний connected (requestId/abort/latest-only).

4. **Повторный `onLoadMore` у нижней границы**
   - При скролле на границе список не должен триггерить бесконечные дубликаты запросов.
   - Защита: внешний флаг `loading` + `hasMore=false` стопят повторные вызовы.

5. **Закрытие модалки во время remote loading**
   - Закрытие не должно приводить к warning `setState on unmounted`.
   - Внешний слой обязан безопасно игнорировать late responses после закрытия.

6. **Multi-select + close**
   - `close` не отправляет выбранные значения.
   - Только `submit` отправляет `selectedIds`.

7. **Single-select совместимость**
   - Выбор опции в single режиме сразу вызывает выбор и закрытие (как текущий `SortingModal`).

8. **Disabled items**
   - disabled-элементы не выбираются и не эмитят callbacks.

9. **Duplicate IDs в входных данных**
   - При дубликатах id поведение должно быть детерминированным (рекомендуемая защита: dev-guard лог + first-wins).

10. **Длинные списки (100+)**
    - Рендер без лагов и без критичных re-render spikes (через `FlatList`).

### Error model

- `errorText` управляется снаружи и отображается в модалке.
- `onRetry` опционален; если передан, должна быть явная CTA-кнопка retry.
- Ошибки network/timeout/5xx в модалке не бросают исключения: только визуальное состояние + retry action.

### Observability (минимум)

- Рекомендуемые события (через существующий analytics adapter):
  - `search_modal_open` (modal_id, mode, source: local|remote)
  - `search_modal_query_change` (query_length, source)
  - `search_modal_select` (item_id, mode, selected_count)
  - `search_modal_submit` (selected_count)
  - `search_modal_load_more` (source, has_more_before)
  - `search_modal_close` (reason: backdrop|close_button|submit|single_select)

### Acceptance criteria (DoD for implementation/test)

- [ ] `SortingModal` продолжает работать без изменения внешнего API (`onSelect` + auto-close).
- [ ] Универсальная модалка поддерживает `single` и `multi` режимы.
- [ ] Local поиск работает по `label/keywords`, учитывает пустой query и no-results.
- [ ] Remote orchestration полностью внешний; модалка только эмитит `onSearchChange/onLoadMore/onRetry`.
- [ ] Есть визуальные состояния: loading / empty / error / list.
- [ ] Для длинного списка используется `FlatList` (или `ScrollPaginatedFlatList`) c `keyExtractor`.
- [ ] Integration тесты покрывают:
  - single-select close semantics;
  - multi-select submit semantics;
  - local filtering;
  - remote load-more callback;
  - error + retry путь;
  - disabled item guard.

## Step-by-step Execution Plan

1. **Создать универсальный модуль `SearchableListModal` (triple split + types)**
   - `satib/components/Modal/SearchableListModal/SearchableListModal.types.ts`
   - `satib/components/Modal/SearchableListModal/SearchableListModal.connected.tsx`
   - `satib/components/Modal/SearchableListModal/SearchableListModal.screen.tsx`
   - `satib/components/Modal/SearchableListModal/SearchableListModal.styles.ts`
   - `satib/components/Modal/SearchableListModal/index.ts`
   - Реализовать:
     - контракты `SearchItem`, `SelectionMode`, `SearchableListModalProps`;
     - single/multi selection семантику;
     - input поиска;
     - визуальные состояния loading/empty/error/list;
     - list rendering через `FlatList` (или `ScrollPaginatedFlatList`).

2. **Внедрить local/remote data flow контракты**
   - В `connected`:
     - local filtering через `useMemo` по `label/keywords`;
     - controlled query (`searchValue`/`onSearchChange`) для remote path;
     - проброс `onLoadMore`, `onRetry` без внутреннего управления cursor/page.
   - Зафиксировать guard-поведение:
     - disabled item не эмитит выбор;
     - multi toggle не закрывает модалку.

3. **Собрать compat-слой для текущего SortingModal**
   - `satib/components/Modal/SortingModal/SortingModal.connected.tsx` (перевести на адаптер)
   - `satib/components/Modal/SortingModal/SortingModal.types.ts` (сохранить внешний контракт)
   - `satib/components/Modal/SortingModal/SortingModal.screen.tsx` (или удалить прямую view-логику, если станет тонким re-export)
   - Цель: внешнее API `SortingModalProps` и текущий UX в `Advertisement` остаются неизменными.

4. **Обновить публичные экспорты**
   - `satib/components/Modal/index.ts`
   - Добавить экспорты `SearchableListModal*`, не ломая текущие `SortingModal*`.

5. **Тесты и fixtures**
   - `satib/components/Modal/SearchableListModal/SearchableListModal.fixture.tsx`
   - `satib/components/Modal/SearchableListModal/SearchableListModal.integration.test.tsx`
   - Актуализировать:
     - `satib/components/Modal/SortingModal/SortingModal.integration.test.tsx`
     - при необходимости `satib/screens/advertisement-screen/Advertisement.screen.test.tsx`
   - Покрыть acceptance-сценарии:
     - single close semantics;
     - multi submit semantics;
     - local filtering;
     - remote callback wiring (`onSearchChange`, `onLoadMore`, `onRetry`);
     - disabled item guard.

6. **Инкрементальная интеграция первого remote-сценария (по выбору фичи)**
   - Подключить `SearchableListModal` в одном экране с внешним remote connected orchestration.
   - Проверить race-safe поведение (latest-only) в connected.
   - Если интеграция не делается в этом цикле: добавить отдельный backlog task.

7. **Валидация качества**
   - `ReadLints` по измененным файлам.
   - Точечные jest test runs по новым/затронутым тестам.
   - Проверка backward compatibility через существующий сценарий `Advertisement + SortingModal`.

## Test Plan

- Unit/integration:
  - `SearchableListModal.integration.test.tsx`
  - `SortingModal.integration.test.tsx` regression
  - `Advertisement.screen.test.tsx` (wiring smoke)
- Cosmos:
  - matrix fixtures для `SearchableListModal`:
    - local-default
    - local-empty
    - remote-loading
    - remote-error
    - remote-long-list
    - multi-select
- Manual:
  - проверка закрытия backdrop/close-button;
  - проверка single-select auto-close;
  - проверка multi-select submit-only;
  - проверка стабильного scroll/loadMore на длинном списке.

## Architecture Decisions (for ADR sync)

- `AD-1`: универсализация через новый `SearchableListModal`, а не расширение `SortingModal` до монолита.
- `AD-2`: remote orchestration полностью внешний (connected), UI-компонент stateless относительно network lifecycle.
- `AD-3`: backward compatibility приоритетна; `SortingModal` остается public API через adapter.

## References

- ADR: `memory-bank/decisions/adr-20260324-universal-search-modal-architecture.md`
- R&D: `memory-bank/creative/rnd-universal-search-modal.md`
- Tasks sync: `memory-bank/tasks.md` (M1-M9)
- Archive: `memory-bank/archive/2026-03-24T0215-universal-search-modal/`

## Sync Status (Post-Implementation)

- RFC execution plan M1-M9: completed and archived.
- Additional runtime safety fix applied after main build:
  - `ModalWrapper` extended with `useScrollView` flag and `SearchableListModal` uses `useScrollView={false}` to avoid nested VirtualizedList warning.
- Related follow-up runtime hygiene task archived separately:
  - `memory-bank/archive/2026-03-24T0225-runtime-hygiene-favorites-require-cycle/`

## Out of Scope

- Глобальная аналитическая шина и унификация всех существующих search-полей по приложению.
- Полная миграция всех текущих модалок выбора на новый компонент в рамках одного PR.
- Изменения `ModalWrapper` инфраструктуры, не требуемые для универсальной модалки.

