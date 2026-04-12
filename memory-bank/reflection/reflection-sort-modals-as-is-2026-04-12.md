# Reflection (as-is): sort UI — три узла перед унификацией

**Date:** 2026-04-12  
**Task:** `satib-feature-sort-unification-2026-04-12` (фаза FS-1)  
**Status:** draft — зафиксировано текущее поведение для последующих FS-2+

## 1. `SortingModal` (пакет `satib/components/Modal/SortingModal/`)

**Публичный вход:** `SortingModalConnected` (экспорт как `SortingModal`).

**Фактический рендер:** обёртка над **`SearchableListModalConnected`** (`searchEnabled={false}`, single-select). Заголовок по умолчанию Lingui «Сортировать по»; опции либо снаружи (`props.options`), либо дефолтный набор (новые/старые/положительные/отрицательные/с фото) — для HomeSubcategories всегда передаются **свои** опции из `useHomeCustomText`.

**Состояния loading/error/empty:** в **Connected-пути** не прокидываются из HomeSubcategories (используются дефолты); тип **`SortingModalProps`** всё ещё допускает `isLoading` / `errorText` — **потенциальный мёртвый API** относительно SearchableListModal (проверить при FS-3).

**Потребитель:** `HomeSubcategories.connected.tsx` — локальный `useState` видимости и `selectedSortId`, сброс по константе reset id.

**Риск миграции:** дублирование концепции «список опций в модалке» с **AdvertisementSortModal** и с **SearchableListModal**; `SortingModal.screen.tsx` не участвует в production Connected — путаница для контрибьюторов.

## 2. `AdvertisementSortModal` (`satib/components/Modal/AdvertisementSortModal/`)

**Публичный вход:** `AdvertisementSortModal` → `AdvertisementSortModalConnected` (Lingui title «Сортировка») → `AdvertisementSortModalScreen`.

**UI:** собственный bottom sheet (`ModalWrapper`), список **`Pressable`** + **`SymbolView`** (иконка по `optionId` в `getOptionIconName`). Подсветка выбранной строки.

**Данные:** `options` и `selectedId` снаружи; источник опций — **`useAdvertisementSortLabels`** в **`useAdvertisementScreenViewModel`**. Выбор — **`useAdvertisementSortingAndResetHandler`** (в т.ч. reset, закрытие, связь с другими модалками).

**Риск миграции:** жёсткая таблица иконок по id; нет общего типа `leading` с `ModalOptionRow`; дублирует шапку/закрытие с другими модалками. Переход на общий канон потребует сохранения **testID** (`advertisement-sort-modal-option-*`).

## 3. `SortSelectWithSearch` (`satib/components/Molecules/SortSelectWithSearch/`)

**UX:** не модалка — **локальный дропдаун** (`useState` expanded), поле поиска, фильтрация опций по подстроке, иконка сортировки + chevron.

**Потребитель:** `Payments.screen.tsx` — пропсы из Connected: `title`, `value`, `options`, `selectedId`, `onSelect`.

**Данные:** опции собираются в **`Payments.connected.tsx`** (`useMemo` + Lingui); `selectedSortId` держится в state; производные — `order` для API и локальная сортировка по сумме.

**Риск миграции:** замена на bottom sheet изменит **testID** и иерархию для RNTL (`Payments.screen.test.tsx` мокает компонент); нужен триггер-ряд как у текущего «value» + сохранение доступности.

## Выводы для FS-2 / FS-3

1. Целевой «один список» вероятно = **`SearchableListModal`** item pipeline **или** явное решение вернуть **`SortingModalScreen`** + `ModalOptionRow` с `leading` — зафиксировать в FS-3, не ломая HomeSubcategories testID (`sorting-modal-option-*`).
2. **Feature/sort** должен поставлять **нормализованные опции** (id + label + optional leading metadata), не Lingui macros.
3. **Payments** потеряет встроенный поиск по опциям при простой замене на модалку без поиска — при необходимости включить `searchEnabled` в общем компоненте только для payments surface.
