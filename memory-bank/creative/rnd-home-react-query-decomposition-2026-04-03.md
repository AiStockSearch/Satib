# R&D — декомпозиция Home view-model и стратегия кэша (2026-04-03)

## Problem

Сделать Home устойчивым к частичным сбоям и смене `market`/`locale` без дублирования query keys и без монолитного хука на сотни строк.

## Options Considered

### A. Один `useQueries` на весь экран

- **Плюсы:** один вызов, общий `isFetching`.
- **Минусы:** сложнее независимый retry/placeholder по блокам; смешение ответственности.

### B. Отдельные `useQuery` / `useInfiniteQuery` в подхуках (выбрано)

- **Плюсы:** независимые статусы, тестируемость, явные ключи в одном месте на блок.
- **Минусы:** нужен тонкий агрегатор и дисциплина зависимостей.

### C. Zustand/Context для server state

- **Плюсы:** гибкая синхронизация.
- **Минусы:** дублирование источника правды с React Query; не выбрано для server cache.

## Evaluation

Критерии: тестируемость, инвалидация при смене market, соответствие паттернам проекта (TanStack Query в satib).

## Recommendation

Использовать **вариант B**: подхуки data + агрегатор `useHomeBackendViewModel` на чистой композиции. Инвалидация при смене market — через `queryKey`, включающий `market` (и при необходимости `locale`).

## Implementation Notes

- `notificationUnreadCountQueryKey` — инвалидация через event bus, не смешивать с home keys без нужды.
- Для infinite feed — `fetchNextPage` только из `useHomeAdsData`, не дублировать в screen.
