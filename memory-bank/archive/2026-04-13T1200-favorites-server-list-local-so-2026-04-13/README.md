# TASK ARCHIVE: Favorites — Swagger list/bulk, сессия, UX снятия ♡ на экране «Избранное»

## METADATA

- **Task ID:** `favorites-server-list-local-so-2026-04-13`
- **Dates:** 2026-04-12–2026-04-13 (implementation → `/reflect` → `/archive`)
- **Complexity:** Level 2 (интеграция API + сессия + UX-фикс поверх эпика `favorites-feature-module-2026-04-12`)
- **Archive path:** `memory-bank/archive/2026-04-13T1200-favorites-server-list-local-so-2026-04-13/`
- **Родительский эпик:** `favorites-feature-module-2026-04-12` (RFC `memory-bank/rfc/rfc-favorites-feature-module-2026-04-12.md`)

## SUMMARY

Интеграция **GET/POST** избранного по Swagger (`listFavorites`, `bulkCheck`, ключ **`FAVORITES_LIST_QUERY_KEY`**), **reconcile** закреплённых id чанками, **очистка при logout** (`FavoriteAuthSessionCleanup`, `famousResetFavoritesLocal`, `queryClient.clear`, `remoteSync.dispose`), тестовый контур **`pnpm test:favorites`** и правка smoke **`scx-w6-favorites-screen.fixture.test.tsx`** под **`AuthProvider`**. Исправлен баг: на экране «Избранное» карточки из кэша списка не убирались при снятии pin — в **`Favorites.connected`** серверные DTO фильтруются по **`pinnedPaymosIds`**, множество id для «хвоста» paymos строится по полному **`favoritesListQuery.data`**.

## PROBLEM

1. Нужна серверная лента избранного и сверка с локальным pin после входа.
2. При выходе из аккаунта — не оставлять кэш запросов и локальное избранное «висящим».
3. После тапа ♡ на табе «Избранное» UI не обновлялся (кэш `list` + `isLiked: true` в маппере DTO).

## REQUIREMENTS

- API-слой и RQ для списка и bulk-check; reconcile без ломания существующего debounce sync.
- Logout: сброс famous-избранного, инвалидация/очистка queries, dispose sync.
- Регрессия избранного одной командой Jest.
- Снятие избранного на экране Favorites отражается сразу (local-first).

## IMPLEMENTATION

- **`satib/api/ads/`:** endpoints, `favoritesApi` (`listFavorites`, `bulkCheck`, …), `favoritesQueryKeys`, тесты.
- **`satib/core/favorites/`:** `reconcilePinnedFavoritesWithServer` (чанки), `FavoritePinnedServerReconcileOnAuth`, `FavoriteAuthSessionCleanup`, `favoriteRemoteSync` (`dispose` / chain tail), экспорты в `index.ts`.
- **`satib/core/datastore/`:** действие сброса famous для избранного при logout (и тест).
- **`satib/wrapper/AppWrapper.tsx`:** монтирование cleanup рядом с sync provider.
- **`satib/screens/Favorites/Favorites.connected.tsx`:** merge списка = **filter(serverDtos, pinned)** + tail; интеграционные/connected тесты обновлены.
- **`satib/cosmos/scx-w6-favorites-screen.fixture.test.tsx`:** `AuthProvider`, моки API и навигации.
- **`satib/package.json`:** **`test:favorites`**.

## TESTING

- **Jest + RNTL:** `pnpm test:favorites` — **23** suites, **55** tests (API favorites, `core/favorites`, `features/favorites`, `screens/Favorites`, scx-w6, `useHybridFavorite`).
- **Интеграция:** `Favorites.integration.test.tsx` — сценарий unpin / счётчики.
- Полный **`pnpm test`** в `satib` вне scope: известны несвязанные падения (`useModalChrome` и др.).

## LESSONS LEARNED

- При merge **RQ list + локальный pin** видимость строк должна явно зависеть от **pin**, иначе UI отстаёт от DataStore.
- Экраны с **`useAuth`** в fixture-тестах требуют **`AuthProvider`** (и при необходимости моков `listFavorites`/`bulkCheck`).

## IMPACT

- **Пользователь:** корректное снятие избранного на экране списка и согласованные счётчики.
- **Данные:** logout очищает избранное и кэш запросов, снижая риск «чужих» данных на устройстве.
- **DX:** быстрый таргетный прогон **`pnpm test:favorites`**.

## RELATED FLOW

- Избранное / saved searches: **`memory-bank/rfc/rfc-favorites-saved-searches.md`**, **`memory-bank/rfc/rfc-add-to-favorites-2026-04-09.md`**.

## REFERENCES

- **Reflection (канон):** `memory-bank/reflection/reflection-favorites-server-list-local-so-2026-04-13.md`
- **ADR (канон):** `memory-bank/decisions/adr-20260413-favorites-list-local-pinned-source-of-truth.md`
- **R&D (канон):** `memory-bank/creative/rnd-favorites-list-server-vs-local-2026-04-13.md`
- **Cursor proposal (канон):** `memory-bank/reflection/cursor-update-proposal-favorites-server-list-local-so-2026-04-13.md`
- **Снапшоты в этой папке:** `reflection-favorites-server-list-local-so-2026-04-13-snapshot.md`, `adr-20260413-favorites-list-local-pinned-source-of-truth-snapshot.md`, `rnd-favorites-list-server-vs-local-2026-04-13-snapshot.md`, `cursor-update-proposal-favorites-server-list-local-so-2026-04-13-snapshot.md`, `tasks-2026-04-13-favorites-server-list-local-so-excerpt.md`, `progress-2026-04-13-favorites-server-list-local-so-excerpt.md`
