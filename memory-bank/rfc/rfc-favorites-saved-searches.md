# RFC: Favorites / Saved Searches screen states

**Task ID:** `favorites-saved-searches`  
**Date created:** 2026-03-19  
**Last synced:** 2026-03-19 19:20  
**Status:** in-progress  
**Complexity:** Level 2

---

## Summary

Нужно привести экран `Favorites` в `satib` к фактическому UX из макетов: два таба (`Избранное`, `Сохраненные поиски`), разные layouts для табов (grid/list), корректные empty-state сценарии и стабильный рендер без runtime ошибок при переключении табов.  
Основная цель — сделать поведение детерминированным и масштабируемым в текущем паттерне Triple Split + component colocation.

## Business Requirements

- Экран `Избранное` содержит два таба:
  - `Избранное`
  - `Сохраненные поиски`
- Табы отображают счетчики.
- Контент зависит от выбранного таба:
  - `Избранное`: двухколоночная сетка карточек.
  - `Сохраненные поиски`: вертикальный список карточек сохраненных параметров.
- Для обоих табов нужен отдельный empty-state.
- Для `Сохраненных поисков` в непустом состоянии должна быть CTA-кнопка очистки параметров.

## Scope & Impact Analysis

Изменения затрагивают только `satib/screens/Favorites/*` и навигационные импорты:

- `satib/screens/Favorites/index.ts`
- `satib/screens/Favorites/Favorites.connected.tsx`
- `satib/screens/Favorites/Favorites.screen.tsx`
- `satib/screens/Favorites/Favorites.types.ts`
- `satib/screens/Favorites/components/*`
- `satib/navigation/AppNavigator.tsx` (прямой импорт `Favorites.connected`)

Риски:

- Runtime ошибка `FlatList` при смене `numColumns` на лету.
- Временная рассинхронизация count в табах и фактических массивов.
- Возможные TS import issues при перемещении/добавлении компонентов.

## Data Contracts & Types

Ключевые модели:

- `FavoritesTabKey = 'favorites' | 'savedSearches'`
- `FavoriteCardVM`
- `SavedSearchVM`
- `FavoritesViewModel`

Core contracts (источник данных для экрана):

- `core/datastore/types.ts`
  - `PaymosItem { id: string; label: string; meta?: PaymosMeta }`
  - `FamousSearchQuery = string | FamousSearchQueryObject`
  - `FamousState { paymos: PaymosItem[]; searchQueries: FamousSearchQuery[]; pinnedPaymosIds: string[] }`

Дополнительно зафиксированы поля empty-state в `FavoritesViewModel`:

- `emptyFavoritesTitle`
- `emptyFavoritesSubtitle`
- `emptySavedSearchesTitle`
- `emptySavedSearchesSubtitle`

## Edge Cases & Acceptance Criteria

- [x] Переключение между табами не вызывает runtime error.
- [x] `numColumns` не меняется в рамках одного инстанса `FlatList` (разные `key`).
- [x] Если `favoriteItems.length === 0`, показывается empty-state для избранного.
- [x] Если `savedSearchItems.length === 0`, показывается empty-state для сохраненных поисков.
- [x] Счетчики табов соответствуют текущим данным.
- [x] `pnpm -C satib run type-check` проходит.
- [x] Core integration: `paymos` дедупится и ограничивается до 150 элементов (`MAX_PAYMOS`).
- [x] Core integration: `searchQueries` поддерживает both `string` и `object` формы, удаление/clear работают.

## User Flows & Diagrams

Текстовый flow:

1. Пользователь открывает `Избранное`.
2. Видит табы и активный таб.
3. Если активный таб пустой — видит соответствующий empty-state.
4. Переключает таб — рендерится отдельный layout без падений.
5. В непустом `Сохраненные поиски` доступна кнопка очистки параметров.

## Architecture Decisions

- Decision (updated): отказаться от shim re-export `satib/screens/FavoritesScreen.tsx` и использовать прямой импорт `Favorites.connected` в навигации.
  - Причина: единая политика «без лишних реэкспортов» и прозрачная трассировка импортов.
- Decision: реализовать разные рендер-ветки с разными `FlatList` ключами (`favorites-grid`, `saved-searches-list`).
  - Причина: устранение инварианта React Native про `numColumns`.
- Decision: empty-state тексты держать в Connected слое и передавать во ViewModel.
  - Причина: соответствие playbook (подготовка текста/данных в connected).

- Decision: `Saved searches` удаляются по устойчивому ключу `sourceQuery` (string или JSON.stringify(object)).
  - Причина: `FamousSearchQuery` может быть строкой или объектом; UI показывает “query”, но удалять нужно исходный элемент из store.

## R&D References

- Нет отдельных R&D документов для этой задачи (изменения локальные, без архитектурного риска уровня L3/L4).

## Execution Plan (Microtasks)

| # | Microtask | Depends on | Owner | Status |
|---|-----------|------------|-------|--------|
| M1 | Декомпозировать `Favorites` в папку с Triple Split и components | — | mobile | [x] |
| M2 | Добавить layout для `Сохраненные поиски` (list + item card + clear CTA) | M1 | mobile | [x] |
| M3 | Исправить crash `FlatList` при смене таба (`numColumns`) | M2 | mobile | [x] |
| M4 | Добавить empty-state для обоих табов | M2 | mobile | [x] |
| M5 | Проверить type-check и lint | M3, M4 | mobile | [x] |
| M6 | Добавить core typing для `famous` (`PaymosItem`, `FamousSearchQuery`) | — | mobile | [x] |
| M7 | Добавить интеграционные артефакты: Cosmos fixture + Jest integration test | M6 | mobile | [x] |

## Open Questions

- [ ] Подтвердить финальные тексты/copy для empty-state и CTA.
- [ ] Подтвердить источник данных для счетчиков (локально/сервер/store) после интеграции API.
- [ ] Нужна ли отдельная иллюстрация (asset) вместо `SymbolView` для empty-state.
- [ ] Нужны ли реальные data-contract поля для `SavedSearchCard` (category/sort/email/results) из backend, или пока мок/локальные значения.

## Test Plan / Coverage (integration)

### Jest + RNTL

- `satib/screens/Favorites/Favorites.integration.test.tsx`
  - add 151 paymos → verify limit 150
  - pin/unpin via heart toggle
  - add search queries (string + object)
  - remove one saved-search (x)
  - clear all saved-searches (CTA)

### React Cosmos

- `satib/screens/Favorites/Favorites.integration.fixture.tsx`
  - интерактивная панель сценариев + live-probes core-state

### TestIDs (stable)

- tabs: `favorites-tab-${key}` (например `favorites-tab-savedSearches`)
- like: `favorite-like-${id}`
- remove saved search: `saved-search-remove-${item.id}`
- clear all saved searches: `saved-search-clear-all`

## Coverage Checklist

- [x] Требования по двум табам отражены
- [x] Разные layout-режимы описаны
- [x] Crash-сценарий `numColumns` документирован и закрыт
- [x] Empty-state для обоих табов зафиксирован
- [x] Затронутые файлы перечислены

