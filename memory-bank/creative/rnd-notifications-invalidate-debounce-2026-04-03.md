# R&D: Схлопывание частых `notifications:invalidate` для React Query

## Goal

Выбрать способ уменьшить шторм `invalidateQueries` при частых эмитах `notifications:invalidate` (пуши, синхронизация), не ломая согласованность feed / unread-count.

## Approaches Compared

### Approach 1: Per-screen listener + guard по `getQueryState().fetchStatus`

- **Description:** На каждом экране с бейджем/лентой — слушатель шины; перед `invalidateQueries` проверять `fetching`.
- **Stack:** TanStack Query + существующий `useEventBusListener`.
- **Trade-offs:** Просто добавить на новый экран; но **множество подписчиков** на одно событие (RC-03), guard не помогает между завершёнными запросами при спаме эмитов.

### Approach 2: Центральный listener + debounce (leading/trailing)

- **Description:** Один хук под `AppCoreProvider`; при каждом событии сбрасывать таймер; по истечении **T ms** без новых событий — один вызов `invalidateNotificationListQueries`.
- **Stack:** `setTimeout` + cleanup on unmount; константа **400 ms** (компромисс отзывчивость / нагрузка).
- **Trade-offs:** Предсказуемое схлопывание пачек; задержка до **T** для «последнего» обновления; нужен монтаж в корне приложения.

### Approach 3: Throttle (не чаще 1 раза в T ms, leading edge)

- **Description:** Первый эмит сразу инвалидирует, последующие в окне игнорируются.
- **Trade-offs:** Быстрая первая реакция; середина «пачки» может не отразиться до следующего окна; хуже совпадает с моделью «после затишья подтянуть актуальное».

## Comparison

| Criteria | Per-screen + guard | Central debounce | Throttle |
|----------|-------------------|------------------|----------|
| Дубли подписок | Высокие | Низкие | Низкие |
| Защита от спама эмитов | Частичная | Сильная | Средняя |
| Задержка UI | Минимальная | До T ms | Переменная |
| Покрытие всех продюсеров шины | Да (если на каждом экране) | Да (одна точка) | Да |

## Recommendation

**Approach 2 (центральный debounce 400 ms)** — соответствует backlog **A5** RFC, закрывает EC-04, упрощает RC-03. Per-screen код удалить для этой ответственности; специальные случаи (например rehydrate модалки пуша) оставить отдельными узкими слушателями только если продукт требует.

## References

- `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md` § A5, EC-04
- ADR: `memory-bank/decisions/adr-20260403-notifications-query-invalidate-debounce.md`
