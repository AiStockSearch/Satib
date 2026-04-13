# Feature hub: Favorites domain module (`favorites-feature-module-2026-04-12`)

**Статус:** **FF-0…FF-10 ✅** (2026-04-12) — эпик закрыт.  
**Цель:** модуль `satib/features/favorites` (домен + `createFavoritesModule` + React-хуки), local-first UI, единый remote sync, бейдж таба из локального count.

## Document links

| Документ | Назначение |
|----------|------------|
| [RFC](../../rfc/rfc-favorites-feature-module-2026-04-12.md) | Контракт эпика, риски, тест-план |
| [Design spec](../../../docs/superpowers/specs/2026-04-12-favorites-feature-module-design.md) | Слои, публичный API, чек-лист |
| [Tasks / FF-queue](../../tasks.md) | **§ План — Favorites: доменный модуль `satib/features/favorites`** |
| [RFC add-to-favorites (hybrid)](../../rfc/rfc-add-to-favorites-2026-04-09.md) | Предыдущий канон поведения |
| [ADR-20260413 — list ∩ pin](../../decisions/adr-20260413-favorites-list-local-pinned-source-of-truth.md) | Экран «Избранное»: отображение серверных строк только при наличии id в **`pinnedPaymosIds`** |
| [Reflection 2026-04-13](../../reflection/reflection-favorites-server-list-local-so-2026-04-13.md) | Follow-up: Swagger list/bulk, сессия, **`test:favorites`**, UX снятия ♡ |
| [Archive (follow-up list/session, 2026-04-13)](../../archive/2026-04-13T1200-favorites-server-list-local-so-2026-04-13/README.md) | Иммутабельный снапшот задачи **`favorites-server-list-local-so-2026-04-13`** |

## Инвентаризация потребителей — актуально после FF-10

Источник: `rg` по `satib/**/*.ts(x)` для избранного, Famous, синка.

### Экраны и хуки (production)

| Consumer | Файлы | Команды / синк |
|----------|--------|----------------|
| **Home** | `satib/screens/Home/Home.connected.tsx` | `useFavoriteCommands().toggleFavoriteFromListingCard` |
| **HomeSubcategories** | `satib/screens/HomeSubcategories/HomeSubcategories.connected.tsx` | то же |
| **Favorites** | `satib/screens/Favorites/Favorites.connected.tsx` | `togglePinnedWithRemoteSync`; шина `favorites:remote_sync_failed` → Alert; `reconcilePinnedFavoritesWithServer` в `useFocusEffect` |
| **Details (основное)** | `useDetailsScreenData` → `useHybridFavorite.ts` | `toggleFavoriteFromHybridDetails` (+ `skipEnqueue` при local-only), `flushFavoriteRemoteSyncNow` на unmount |
| **Details (похожие)** | `satib/screens/Details/Details.connected.tsx` | `toggleFavoriteFromSimilarRow` / fallback `togglePinnedWithRemoteSync`; optimistic UI + те же bus-события для similar ids |

### Публичный API модуля

| Назначение | Вход |
|------------|------|
| Barrel | `@/features/favorites` — домен, типы, `createFavoritesModule`, хуки |
| Исключение цикла | `FavoriteRemoteSyncContext` импортирует **`@/features/favorites/createFavoritesModule`** (не barrel) |
| Remote sync в приложении | `FavoriteRemoteSyncProvider` создаёт **один** `createFavoritesModule({ dataStore, eventBus, queryClient, api: favoritesApi })`, в контекст — `enqueue` / `flushNow` / `dispose` |

### Core / инфра

| Назначение | Файлы |
|------------|--------|
| Dispatch Famous | `satib/core/react/contexts/FamousContext.tsx`, `satib/core/datastore/actions.ts`, `reducer.ts` |
| Очередь синка + emit | `satib/core/favorites/favoriteRemoteSync.ts`; провайдер — `FavoriteRemoteSyncContext.tsx` |
| Типы событий | `satib/core/events/events.types.ts` |
| Reconcile | `satib/wrapper/AppWrapper.tsx` → `FavoritePinnedServerReconcileOnAuth`, `FavoriteReconcileEventBridge`; `reconcilePinnedFavoritesWithServer.ts` |

### Bottom tabs (FF-6)

| Назначение | Файлы |
|------------|--------|
| Бейдж «Избранное» | `AppBottomTabs.connected.tsx` — `useFavoritePinnedCount` → `favoritesIconBadge` (count / «99+», Lingui `plural` a11y) |
| Бейдж «Чаты» | `chatsIconBadge` (`kind: 'dot'`) |
| UI | `AppBottomTabs.view.tsx`, `AppBottomTabsTabButton.tsx`, `AppBottomTabs.types.ts` (`AppBottomTabsIconBadge`) |

### Удалённые shim (FF-9)

Раньше: `screens/_shared/homeSectionItemToPaymosItem.ts` и re-export в `Home/utils`, `HomeSubcategories/utils`.  
**Сейчас:** канон только **`buildPaymosItemFromListingCard`** и команды в **`useFavoriteCommands`** из `@/features/favorites`.

### Тесты (точки регрессии)

- `satib/features/favorites/**/*.test.ts(x)`
- `satib/screens/Home/__tests__/Home.connected.test.tsx` (мок `@/features/favorites`)
- `satib/screens/HomeSubcategories/__tests__/Home.connected.test.tsx`
- `satib/screens/Favorites/__tests__/Favorites.connected.remoteSyncAlert.test.tsx`, `Favorites.integration.test.tsx`
- `satib/screens/Details/hooks/__tests__/useHybridFavorite.test.tsx`
- `satib/components/AppBottomTabs/AppBottomTabs.*.badge.test.tsx`

## Execution queue

См. **`memory-bank/tasks.md`** — очередь **FF-0…FF-10** отмечена выполненной.

### Код модуля (итог)

| Файл | Назначение |
|------|------------|
| `satib/features/favorites/index.ts` | Публичный barrel |
| `satib/features/favorites/favoritesPorts.types.ts` | Порты фабрики |
| `satib/features/favorites/createFavoritesModule.ts` | `createFavoriteRemoteSync` + `remoteSync` / `dispose` |
| `satib/features/favorites/domain/*.ts` | Домен + TDT |
| `satib/features/favorites/react/*.ts(x)` | `useFavoriteCommands`, `useFavoritePinnedCount`, `useFavoriteIsPinned` + тесты |
