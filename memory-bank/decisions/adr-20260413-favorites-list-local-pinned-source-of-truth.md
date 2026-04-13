# ADR-20260413 — Favorites list: локальный `pinned` как фильтр к серверному списку

**Status:** Accepted  
**Date:** 2026-04-13  
**Context:** `satib/screens/Favorites/Favorites.connected.tsx`, `satib/api/ads/favoritesApi.ts`, `FAVORITES_LIST_QUERY_KEY`  
**Supersedes:** —  
**Related:** `memory-bank/rfc/rfc-favorites-feature-module-2026-04-12.md`, `memory-bank/rfc/rfc-add-to-favorites-2026-04-09.md`

## Context

Экран «Избранное» объединяет:

1. Ответ **`listFavorites()`** (React Query).
2. Локальный **хвост** из `paymos` для id, которые в **`pinnedPaymosIds`**, но ещё не пришли в ответе списка.

После тапа «снять из избранного» **`togglePinnedWithRemoteSync`** немедленно убирает id из **`pinnedPaymosIds`**, а кэш списка остаётся прежним до refetch / успешного `remove`. В результате карточки оставались в сетке, **`mapFavoriteAdDtoToCard`** всегда выставлял **`isLiked: true`** — UX «сердечки не сбрасываются».

## Decision

На табе «Избранное» **серверные DTO показываем только если** `String(dto.id)` присутствует в текущем **`pinnedPaymosIds`**.

Множество **`serverIds`** для вычисления хвоста (`paymos` без дубликатов с API) строится по **полному** массиву `favoritesListQuery.data`, а не по отфильтрованным строкам.

## Alternatives considered

1. **Только правка `isLiked`** через пересечение с `pinned`, без фильтра строк — сердечко опустошается, но счётчик вкладки и плотность сетки остаются «как до снятия» до refetch.
2. **`invalidateQueries` после каждого toggle** — лишняя нагрузка и задержка; не решает окно до ответа сети без оптимистики.
3. **`setQueryData` на списке в `favoriteRemoteSync` после успешного `remove`** — хорошо для глобальной консистентности кэша; может дополнить решение (см. Backlog в reflection).

## Consequences

**Плюсы:**

- Мгновенное согласование UI с **local-first** политикой модуля избранного.
- Счётчик вкладки и бейдж логически следуют за длиной видимого списка.

**Минусы / trade-offs:**

- Кратковременно возможна ситуация «в ответе API есть id, в pin ещё нет» (до reconcile) — карточка скрыта; снимается после выравнивания pin со сервером.

## Implementation notes

- Код: `Favorites.connected.tsx` — `serverDtos`, `serverIds`, отфильтрованные `serverRows`.
- Тесты: `pnpm test:favorites`; `Favorites.integration.test.tsx` (сценарий unpin).
