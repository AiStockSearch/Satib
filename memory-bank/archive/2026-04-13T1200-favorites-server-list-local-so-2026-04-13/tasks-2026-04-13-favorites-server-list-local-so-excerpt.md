# tasks.md excerpt — `favorites-server-list-local-so-2026-04-13` (snapshot)

Снято из `memory-bank/tasks.md` на момент архивации (§ Reflect complete + статус).

## Reflect complete (2026-04-13) — `favorites-server-list-local-so-2026-04-13`

**Level:** 2 · **task_id:** `favorites-server-list-local-so-2026-04-13`

- **Summary:** поверх закрытого эпика **`favorites-feature-module-2026-04-12`** — интеграция Swagger **list/bulk**, reconcile + сессия logout, **`test:favorites`**, smoke **`scx-w6`** с **`AuthProvider`**, исправление UX: снятие ♡ на экране «Избранное» (пересечение списка API с **`pinnedPaymosIds`** в **`Favorites.connected`**).
- **Reflection:** `memory-bank/reflection/reflection-favorites-server-list-local-so-2026-04-13.md`
- **ADR:** `memory-bank/decisions/adr-20260413-favorites-list-local-pinned-source-of-truth.md`
- **R&D:** `memory-bank/creative/rnd-favorites-list-server-vs-local-2026-04-13.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-favorites-server-list-local-so-2026-04-13.md`

## Ключевые пути кода (результат)

- `satib/api/ads/favoritesApi.ts`, `favoritesQueryKeys.ts`, `adsEndpoints.ts`, `favoritesApi.test.ts`
- `satib/core/favorites/*` (reconcile, cleanup, remote sync tests)
- `satib/screens/Favorites/Favorites.connected.tsx`
- `satib/cosmos/scx-w6-favorites-screen.fixture.test.tsx`
- `satib/package.json` → `test:favorites`
