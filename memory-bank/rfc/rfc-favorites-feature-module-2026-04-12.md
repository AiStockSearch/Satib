# RFC: Satib — доменный модуль избранного (`features/favorites`)

**Task ID:** `favorites-feature-module-2026-04-12`  
**Дата:** 2026-04-12  
**Статус:** draft · **FF-0…FF-4** ✅ (domain + `createFavoriteRemoteSync` внутри `createFavoritesModule`)  
**Уровень:** 3 (новая граница слоя + миграция нескольких экранов + таб badge)

---

## Document links

| Документ | Назначение |
|----------|------------|
| [Design (superpowers)](../../docs/superpowers/specs/2026-04-12-favorites-feature-module-design.md) | Детальный дизайн слоёв, API, миграция, чек-лист |
| [Feature hub](../features/favorites-feature-module-2026-04-12/README.md) | Ссылки и статус очереди |
| [Tasks / очередь FF-*](../tasks.md) | Исполняемые таски (**§ План — Favorites: доменный модуль**) |
| [RFC: add-to-favorites (hybrid)](./rfc-add-to-favorites-2026-04-09.md) | Текущий канон local-first + API |
| [RFC: favorites + saved searches](./rfc-favorites-saved-searches.md) | Экран Favorites (часть вне домена избранного-ad) |
| [RFC: event bus](./rfc-core-infra-event-bus.md) | Инфраструктура событий |
| [RFC: bottom tab bar](./rfc-bottom-tab-bar.md) | Контекст табов и badge |
| [Archive: follow-up list/session + UX Favorites (2026-04-13)](../archive/2026-04-13T1200-favorites-server-list-local-so-2026-04-13/README.md) | Задача **`favorites-server-list-local-so-2026-04-13`** (immutable snapshot) |

---

## Summary

Ввести **`satib/features/favorites`** как **толстый доменный модуль** с фабрикой (`createFavoritesModule`) и React-хуками. Вся бизнес-логика toggle / merge paymo для таба / очередь remote sync / типизированная работа с event bus — **внутри модуля**. Экраны и UI-kit остаются тонкими: connected вызывает хуки и обрабатывает UX-ошибки (Alert, фокус, Lingui).

**UI SoT:** локальное (Famous pinned + paymos). **Сервер:** обновление и reconcile без отката сердечка при сетевой ошибке.

---

## Goals

1. Единая точка входа для операций избранного из экранов и организмов.
2. Явные **порты** (store, api, eventBus, queryClient) для тестируемости.
3. **Badge** на табе «Избранное» = локальное количество закреплённых id (v1).
4. Сохранение совместимости с существующими именами событий `favorites:remote_sync_*`, пока не понадобится версия v2 шины.

---

## Non-goals

- Рефакторинг домена **сохранённых поисков** в этот модуль.
- Обязательный серверный total для бейджа в v1.
- Замена `FamousContext` целиком — модуль **использует** текущий store/reducer как источник данных.

---

## Architecture (кратко)

См. разделы 3–7 в [design doc](../../docs/superpowers/specs/2026-04-12-favorites-feature-module-design.md).

Ключевое правило: **модуль не импортирует экраны и навигацию**; обратное — экраны импортируют только публичный API `@/features/favorites`.

---

## Risks & mitigations

| Риск | Митигация |
|------|-----------|
| Big-bang миграция | Строгая очередь FF-0…FF-10, один крупный потребитель за прогон. |
| Циклические импорты core ↔ features | Порты инжектятся сверху; `core/favorites` остаётся низкоуровневой реализацией до слияния или тонкий re-export. |
| Дублирование `favoriteRemoteSync` | FF-4: делегирование существующему `createFavoriteRemoteSync`, не копипаста. |

---

## Test plan (матрица)

- Domain unit tests (merge/pin правила, id trim).
- Hook tests с подменёнными портами.
- Регрессия: `favoriteRemoteSync`, `useHybridFavorite` (до замены), Favorites remote sync alert, Home/Subcategories recommendation favorite.

---

## Acceptance (эпик закрыт)

- Все сценарии из чек-листа design doc отмечены.
- Нет прямых вызовов `togglePinnedPaymosId` / `mergePaymos` из `screens/*` вне модуля и `FamousContext`.
- Документы **Document links** актуальны.
