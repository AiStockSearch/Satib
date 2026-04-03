# ADR-20260403: Централизованная debounced-инвалидация React Query по `notifications:invalidate`

## Status

Accepted

## Context

После эпика `notifications-global-state-push-ux-2026-04-03` несколько экранов (**Home**, **Chats**, **Notifications**) независимо подписывались на шину **`notifications:invalidate`** и вызывали `invalidateQueries` для счётчика и/или ленты. При серии пушей или частых эмитах это давало **шторм инвалидаций** и лишние параллельные refetch (см. RFC § EC-04, RC-03). Backlog **A5** предусматривал схлопывание частых invalidate.

Связанное решение по мосту пуша: [adr-20260403-notifications-expo-push-bridge.md](./adr-20260403-notifications-expo-push-bridge.md).

## Decision

Ввести **один** подписчик на `notifications:invalidate` в composition-слое приложения: хук **`useDebouncedNotificationQueryInvalidation`** (debounce **400 ms**, константа `NOTIFICATION_QUERY_INVALIDATE_DEBOUNCE_MS`), смонтированный в **`AppWrapper`** внутри **`AppCoreProvider`** как `NotificationQueryInvalidationBridge`. Инвалидация выполняется через **`invalidateNotificationListQueries`**: префикс `['notification','feed']` и ключ **`notificationUnreadCountQueryKey()`**. Ключ **`['notification','settings']` не инвалидируется** здесь.

Per-screen подписки на то же событие для этой цели **удалены**; ручной сброс кэша с экрана ленты по-прежнему может использовать тот же helper (`notificationsInvalidate.ts`).

## Alternatives Considered

### Option 1: Оставить подписчики на экранах + guard `fetchStatus === 'fetching'`

- **Description:** Как на раннем Home: не инвалидировать, если запрос уже в полёте.
- **Pros:** Локальная логика рядом с UI.
- **Cons:** N подписчиков → N проверок; при открытых нескольких зонах всё равно дубли; не решает шторм при быстрых последовательных эмитах после завершения fetch.

### Option 2: Throttle (не чаще 1 раза в T мс)

- **Description:** Жёсткий потолок частоты flush.
- **Pros:** Предсказимая верхняя граница вызовов.
- **Cons:** Первый эмит может задержаться до окна; для «пачки» пушей debounce естественнее схлопывает в одну волну после затишья.

### Option 3: Только debounce в `PushRouter` / мосте (до шины)

- **Description:** Эмитить реже на источнике.
- **Pros:** Меньше событий на шине.
- **Cons:** Другие продюсеры `notifications:invalidate` (не только пуш) остаются без защиты; смешение транспорта и политики кэша.

## Consequences

- **Positive:** Одна точка подписки; меньше дублирующих `invalidateQueries`; EC-04 закрывается для типичного спама событий; ключи инвалидации согласованы с API-слоем.
- **Negative:** При `disableCoreProvider` или тестах **без** `AppCoreProvider` событие шины **не** приводит к инвалидации — осознанный компромисс (Cosmos/изолированные тесты).
- **Risks:** Очень редкий сценарий «нужен мгновенный refetch без задержки 400 ms» — при появлении продуктового требования можно ввести отдельное событие или уменьшить debounce с метриками.

## References

- RFC: `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md` (A5, EC-04, RC-03)
- Код: `satib/api/notification/notificationQueriesInvalidate.ts`, `useDebouncedNotificationQueryInvalidation.ts`, `satib/wrapper/AppWrapper.tsx`
- Тесты: `notificationQueriesInvalidate.test.ts`, `useDebouncedNotificationQueryInvalidation.test.tsx`
- Reflection: `memory-bank/reflection/reflection-notifications-invalidate-debounce-2026-04-03.md`
- R&D: `memory-bank/creative/rnd-notifications-invalidate-debounce-2026-04-03.md`
