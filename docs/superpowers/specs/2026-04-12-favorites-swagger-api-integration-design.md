# Design: интеграция Swagger API избранного + жизненный цикл сессии

**Дата:** 2026-04-12  
**Связано с:** [2026-04-12-favorites-feature-module-design.md](./2026-04-12-favorites-feature-module-design.md) (`favorites-feature-module-2026-04-12`), Swagger `https://dev.satib.uz/serverApi/ads/docs/swagger.json`

---

## 1. Цель

1. Выровнять HTTP-клиент с актуальным контрактом **Ads: Favorites** в Swagger.
2. Сохранить **гибрид C**: бейдж и сердечко — **local-first** (`pinnedPaymosIds` / Famous); список на экране «Избранное» — **серверный GET** при заходе/refresh + **локальный хвост** для id, которых ещё нет в ответе API.
3. Задать политику **сессии**: после входа избранное и связанные данные **прогреты в React Query**; при выходе — **полный сброс кэша запросов** и **очистка локальных id избранного** в DataStore.

---

## 2. Контракт Swagger (релевантные пути)

Префикс `/serverApi` на клиенте обычно уже в `baseUrl`; ниже — суффиксы от корня ads API.

| Метод | Путь | Назначение |
|--------|------|------------|
| `POST` | `/ads/favorites/check` | Пакетная проверка: тело `{ ad_ids: string[] }`, ответ `{ favorites: string[] }` — подмножество id, которые **в избранном** на сервере. |
| `GET` | `/ads/favorites` | Список карточек (`FavoriteAdDto[]`), только **видимые** объявления. |
| `GET` | `/ads/favorites/check/{adId}` | Одиночная проверка (legacy); можно не использовать, если везде перейти на bulk. |
| `POST` / `DELETE` | `/ads/favorites/{adId}` | Добавление / удаление (уже используются в `favoritesApi`). |

---

## 3. Слой API (`satib/api/ads`)

- Добавить **`bulkCheck({ ad_ids })`** → `POST .../check` и типы DTO из Swagger.
- Добавить **`listFavorites()`** → `GET .../favorites`, тип ответа `FavoriteAdDto[]` (или общий тип с ads, если совпадает).
- Пути вынести в **`adsEndpoints.ts`**.
- **`check(adId)`** для обратной совместимости с `favoriteRemoteSync` / тестами: реализовать как **обёртку** `bulkCheck({ ad_ids: [adId] })` → `isFavorite: result.favorites.includes(adId)` (один HTTP-контракт, без дублирования GET).

---

## 4. Сверка и модуль избранного

- **`reconcilePinnedFavoritesWithServer`**: заменить N параллельных GET на **чанки одного POST** `bulkCheck` (размер чанка согласовать с бэкендом, ориентир 50–100). Для каждого `adId` в чанке: `isFavorite = response.favorites.includes(adId)` → `applyFavoriteServerTruth`.
- Порт **`FavoritesApiPort`**: расширить `bulkCheck` / `list`; `check` оставить как alias (см. выше).
- **`favoriteRemoteSync`**: `reconcileAfterFailure` продолжает вызывать `check(adId)` — под капотом bulk.

---

## 5. Экран «Избранное» (гибрид C)

- **React Query:** ключ списка, например `['ads','favorites','list']`, загрузка на **фокус вкладки** и **pull-to-refresh** (в дополнение к существующему `useFocusEffect` reconcile).
- **VM списка:** **merge** — карточки из `listFavorites()` в порядке сервера; затем (или согласованно с продуктом) добавить **локальные** pinned id, которых **нет** в ответе, из `paymos` через существующий `mapPaymosToFavorite`.
- **Заблокированные / скрытые на сервере:** в GET не попадают; локальный хвост по-прежнему может их показывать до следующей сверки — поведение согласовать с продуктом при необходимости.

---

## 6. Жизненный цикл сессии (утверждено)

### 6.1 После входа / при готовой авторизации

- **Прогрев кэша:** после `signIn` (и наличия токена) выполнить **`queryClient.prefetchQuery`** для `listFavorites`, чтобы при первом открытии вкладки данные уже были в кэше.
- **Сверка:** расширить или дополнить существующий **`FavoritePinnedServerReconcileOnAuth`**: после входа вызывать **`reconcilePinnedFavoritesWithServer`** на базе **bulk** (как в §4). При необходимости вторым шагом **слить** карточки из ответа GET в `paymos` для полноты превью (опционально v2 — не блокер для первого PR, если merge VM строится из list + локального хвоста).

### 6.2 При выходе (signed-in → signed-out)

Утверждён вариант **C — максимальный сброс запросов:**

- Вызвать **`queryClient.clear()`** при переходе в signed-out (единый «холодный» кэш для следующего пользователя).
- **DataStore (MMKV):** `queryClient.clear()` **не** очищает персистентное состояние. Обязательно отдельным действием **сбросить избранное в Famous**: как минимум **`pinnedPaymosIds: []`**; рекомендуется также **`paymos: []`** для этого слайса, чтобы не оставлять метаданные объявлений прошлого пользователя (либо отдельный reducer `famous/resetForSession` — одна точка для смены пользователя).
- **Очередь remote sync:** при logout сбросить таймеры/цепочку (если провайдер не размонтируется) — явный **`dispose` / reset** в паре с событием выхода или в том же эффекте, что и `clear()` (деталь реализации в плане).

**Согласование с существующими мостами:** `NotificationSessionCleanup` уже делает `removeQueries` по корню уведомлений — после введения **`queryClient.clear()`** это станет избыточным для уведомлений при logout, но **не вредно**; можно оставить для ясности или упростить позже.

---

## 7. Тестирование

- Unit: маппинг **bulkCheck** → ожидаемые вызовы `applyFavoriteServerTruth`.
- Unit / integration: при эффекте «signed-out» вызываются **`clear`** и dispatch сброса Famous (мок `QueryClient` + store).
- Регрессия: `favoriteRemoteSync`, экран Favorites, Details hybrid — зелёные после изменений.

---

## 8. Non-goals (эта спека)

- Смена глобальной политики кэша для **всех** фич без обсуждения (здесь зафиксировано только требование заказчика: **`clear()` при logout**).
- Пагинация GET `/favorites`, пока в Swagger нет параметров — при появлении — отдельная задача.

---

## 9. Самопроверка

- Гибрид C и local-first для UI переключателя не противоречат модульной спеки от 2026-04-12.
- Swagger bulk + list учтены; add/delete сохраняются.
- Logout: **C = `queryClient.clear()`** + явная очистка Famous зафиксированы.

---

## 10. Следующий шаг

План реализации (микрозадачи, файлы, порядок PR) — отдельно через `/plan` или writing-plans после ревью этого файла.
