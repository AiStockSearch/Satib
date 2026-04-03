# ADR: Expo push bridge — передача `EventBus` (prop) vs React Context

**Дата:** 2026-04-03  
**Статус:** Accepted  
**Контекст:** эпик `notifications-global-state-push-ux-2026-04-03`, Phase **C2**; компонент `PushNotificationsRuntime`, нормализация `expoPushNormalize`, маршрутизация `PushRouter`.

## Контекст

Нужно доставить событие `push:received` в общий `EventBus`, с которым уже работают `AppCoreProvider` / `PushRouter`, без второго «тихого» инстанса EventBus.

Обсуждались варианты:

1. **Prop-drilling:** родитель (`AppWrapper`) создаёт один `EventBus` и передаёт его в `PushNotificationsRuntime` как `eventBus={eventBus}`.
2. **React Context** для `EventBus`: отдельный провайдер или расширение `AppCoreProvider`, `useEventBus()` в рантайме пушей.

## Решение

Оставить **явную передачу `eventBus` пропом** из `AppWrapper` в `PushNotificationsRuntime`.

## Обоснование

- **Один инстанс на дерево** виден в композиции корня приложения; проще отлаживать и проверять в код-ревью, чем искать провайдер.
- **Тесты:** проще передать мок `EventBus` без обёртки контекстом.
- **Порядок провайдеров:** `PushNotificationsRuntime` монтируется рядом с `AppCoreProvider`, оба получают тот же `eventBus` — дублирования контекста не требуется.

## Последствия

- Новые подписчики на push должны использовать **тот же** `EventBus`, что создаётся в `AppWrapper` (не создавать `new EventBus()` внутри фич).
- Если позже появится глобальный `useEventBus()` из Context, миграция возможна без смены контракта событий — отдельный ADR.

## Связь с типами

Поле `chatId` в `AppEventMap['push:received']` остаётся обязательным; для нечатовых пушей используется sentinel `PUSH_NON_CHAT_CHAT_ID` (`pushNotificationConstants.ts`).

## Ссылки

- RFC: `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md`  
- Handoff payload: `memory-bank/backend-handoff-notifications-push-2026-04-03.md`
