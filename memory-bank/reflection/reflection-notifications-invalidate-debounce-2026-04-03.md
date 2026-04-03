# Reflection — `notifications-invalidate-debounce-2026-04-03`

**Task ID:** `notifications-invalidate-debounce-2026-04-03`  
**Связь с эпиком:** backlog **A5** из `notifications-global-state-push-ux-2026-04-03`  
**Дата reflection:** 2026-04-03  

## Summary

Реализована централизованная **debounced** инвалидация React Query по событию **`notifications:invalidate`**: helper `invalidateNotificationListQueries`, хук `useDebouncedNotificationQueryInvalidation` (400 ms), мост в `AppWrapper`. Убраны дублирующие подписки с **Home**, **Chats**, **Notifications.connected**; экран ленты использует общий helper для ручного invalidate. Добавлены unit-тесты на helper и хук; обновлены connected-тесты Home/Chats. Follow-up того же спринта: гигиена типов **`NotificationsScreenCopy`** и **`copy` в deps `useMemo(viewProps)`** в `Notifications.connected` (`notifications-screen-copy-types`).

## What Went Well

- Единая функция инвалидации **feed + unread** согласует ключи с `@/api/notification` и явно **не** трогает settings.
- Debounce с **сбросом таймера** на каждом событии просто тестируется fake timers.
- Вынесение моста в **AppWrapper** рядом с `AppCoreProvider` совпадает с ADR по EventBus.

## Challenges

- Тесты/Cosmos **без** `AppCoreProvider` не получают инвалидацию по шине — нужно помнить при отладке.
- RFC и инвентаризация эпика описывали **per-screen** слушатели; документацию пришлось синхронизировать постфактум.
- Обнаружен **битый тип** `HomeCopy` в `Notifications.types` (импорт из несуществующего экспорта) — исправлен отдельным микрокоммитом.

## Lessons Learned

- **`useMemo` для пропсов экрана** должен включать объекты вроде **`copy`**, иначе смена локали не обновит дочерний view.
- Пересечения типов между фичами (`NotificationsCopy & HomeCopy`) без реального общего модуля — источник скрытых ошибок; лучше **явный** `NotificationsScreenCopy` с `sectionLabels`.

## Process Improvements

- При закрытии backlog-пункта эпика сразу обновлять **строку Status** в каноническом RFC и таблицы «as-is», чтобы handoff не ссылался на устаревшие файлы.

## Technical Improvements

- Константа **`NOTIFICATION_QUERY_INVALIDATE_DEBOUNCE_MS`** в одном месте; при нагрузочных замерах можно подстроить.
- Экспорт **`invalidateNotificationListQueries`** из barrel `api/notification` для повторного использования.

## Business Insight / New Units

Пользователь получает **стабильнее** обновление счётчика и ленты при серии уведомлений без лишней нагрузки на сеть и UI-поток; продуктовый сценарий «много пушей подряд» менее вероятен к деградации (ANR/лишние запросы).

## New Ideas & Opportunities

- Метрики: время от эмита до refetch, число схлопнутых событий за сессию (опционально).
- Backlog RFC уже содержит **MMKV max/TTL** для очереди пушей — ортогонально этой задаче.

## Risks & Vulnerabilities

| Риск | Статус |
|------|--------|
| Задержка до 400 ms для «последнего» обновления | Принято; мониторинг при жалобах |
| Нет инвалидации без CoreProvider | Документировано в ADR / progress |
| Гонки invalidate vs мутации read/dismiss | Прежний паттерн `onSettled` / RQ; не ухудшено |

## Document links (feature lifecycle)

- **RFC (эпик):** `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md`
- **ADR (эта задача):** `memory-bank/decisions/adr-20260403-notifications-query-invalidate-debounce.md`
- **R&D:** `memory-bank/creative/rnd-notifications-invalidate-debounce-2026-04-03.md`
- **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-notifications-invalidate-debounce-2026-04-03.md`
- **Feature hub:** `memory-bank/features/notifications-invalidate-debounce-2026-04-03/README.md`
- **Код:** `satib/api/notification/notificationQueriesInvalidate.ts`, `useDebouncedNotificationQueryInvalidation.ts`, `satib/wrapper/AppWrapper.tsx`

## Next Steps

- Опционально **`/archive`** снимок, если политика требует отдельную папку для A5 (эпик уже в архиве; достаточно ссылок в RFC + hub).
- **`/van`** — следующая фича из backlog.
