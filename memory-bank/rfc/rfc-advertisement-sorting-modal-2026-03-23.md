# RFC: SortingModal для экрана объявлений (`Advertisement`)

**Task ID**: `advertisement-sorting-modal`  
**Phase**: RESULT (post-implementation sync)  
**Last updated**: 2026-03-23  
**Status**: in-progress (M1-M6 implemented; M7 manual QA pending)

---

## Problem / Goal

На экране `Advertisement` был триггер фильтра/сортировки без реального UX-потока выбора.  
Нужно было добавить отдельное модальное окно сортировки в едином modal-паттерне проекта:

- открыть модалку по нажатию на фильтр;
- показать список сортировок в соответствии с макетом;
- закрывать модалку по `Закрыть`, backdrop и после выбора пункта;
- сохранить переиспользуемость через `components/Modal/*` и общий экспорт.

---

## Non-goals

- Реализация серверной сортировки и API-контракта.
- Полная бизнес-логика client-side сортировки всех объявлений.
- Унификация всех существующих фильтр-баров в проекте в рамках этой задачи.

---

## User flow

```mermaid
flowchart TD
  A[Экран Advertisement] --> B[Тап по кнопке фильтра]
  B --> C[Открыть SortingModal]
  C --> D{Действие пользователя}
  D -->|Тап по опции| E[onSelect(optionId)]
  E --> F[onClose]
  D -->|Тап Закрыть| F
  D -->|Тап по backdrop| F
  F --> G[Возврат на Advertisement]
```

---

## State machine

```mermaid
stateDiagram-v2
  [*] --> closed
  closed --> open: OPEN_MODAL
  open --> open: SELECT_OPTION / onSelect(id)
  open --> closed: CLOSE_MODAL
  open --> closed: SELECT_OPTION + AUTO_CLOSE
```

Состояния:
- `closed` — модалка скрыта.
- `open` — модалка видима, доступен выбор опции.

События:
- `OPEN_MODAL` (`onPressFilter`).
- `SELECT_OPTION(id)` (проброс выбора наверх).
- `CLOSE_MODAL` (кнопка `Закрыть`, backdrop, или auto-close после выбора).

---

## Execution plan

1. Добавить новую модалку `SortingModal` в `components/Modal` по triple split (`connected/screen/styles/types/index`).
2. Подключить модалку в общий экспорт `components/Modal/index.ts`.
3. Интегрировать в `Advertisement.connected` через `useModalVisible`.
4. Встроить модалку в `Advertisement.screen` и прокинуть callbacks.
5. Добавить integration-тест новой модалки (select + close).
6. Проверить типы и линтер на измененных файлах.

---

## Integration points

- `satib/components/Modal/SortingModal/SortingModal.connected.tsx`
  - локализация дефолтных labels (`Новые`, `Старые`, `Положительные`, `Отрицательные`, `С фото`);
  - auto-close после выбора.
- `satib/components/Modal/SortingModal/SortingModal.screen.tsx`
  - presentation-only слой через `ModalWrapper` (`bottomSheet`).
- `satib/components/Modal/SortingModal/SortingModal.styles.ts`
  - pixel-pass под референс.
- `satib/components/Modal/SortingModal/SortingModal.integration.test.tsx`
  - проверка `onSelect + onClose`, отдельная проверка close-кнопки.
- `satib/components/Modal/index.ts`
  - публичный экспорт `SortingModal`.
- `satib/screens/advertisement-screen/Advertisement.connected.tsx`
  - `useModalVisible` + `onPressFilter -> showSortingModal`.
- `satib/screens/advertisement-screen/Advertisement.screen.tsx`
  - рендер `<SortingModal />` рядом с основным контентом.
- `satib/types/advertisementScreen.types.ts`
  - расширение view-contract для modal-пропсов.

---

## Error model

- Если `onSelect` не передан, используется noop, падения нет.
- Если `onClose` не передан на view-слое, применяется безопасный noop.
- Неверный `optionId` не ломает UI, так как список опций контролируется props.

---

## Logging / Observability

В текущем scope структурированное логирование не добавлялось.  
Рекомендуемые события для следующего шага:

- `advertisement_sort_modal_open`
- `advertisement_sort_modal_select` (`optionId`)
- `advertisement_sort_modal_close` (`source: button|backdrop|select`)

Без передачи чувствительных пользовательских данных.

---

## Test plan

- Jest integration:
  - `SortingModalConnected`: выбор пункта вызывает `onSelect(id)` и `onClose()`;
  - `SortingModalConnected`: `Закрыть` вызывает только `onClose()`.
- Regression check:
  - `Advertisement.connected` тесты проходят после добавления modal-состояния.
- Manual QA:
  - открыть модалку по кнопке фильтра на `Advertisement`;
  - проверить соответствие визуалу и корректное закрытие на iOS/Android;
  - проверить, что выбор пункта закрывает модалку и не блокирует UI.

---

## Open questions

- Нужна ли сортировка только визуального списка (client-side) или через backend query params?
- Нужно ли сохранять выбранный sort в persistent state (например, DataStore/Effector) между открытиями экрана?
- Требуется ли отображать текущую выбранную сортировку в `filterLabel` после выбора?

---

## Implementation sync (2026-03-23, `/build` + `/sync_rfc`)

Выполнено по microtasks:

- ✅ `M1`: введен `AdvertisementSortKey` + mapping `optionId -> sortKey`.
- ✅ `M2`: в `AdvertisementItemModel` добавлены optional поля `createdAt`, `score`, `hasPhoto`.
- ✅ `M3`: реализован pure helper `sortAdvertisements` + unit tests.
- ✅ `M4`: сортировка подключена в `Advertisement.connected` (state + derived list).
- ✅ `M5`: `filterLabel` теперь отображает выбранную сортировку (`Сортировать по: ...`).
- ✅ `M6`: обновлены/добавлены таргетные тесты для flow смены сортировки.
- 🟡 `M7`: manual QA iOS/Android остается открытым.
