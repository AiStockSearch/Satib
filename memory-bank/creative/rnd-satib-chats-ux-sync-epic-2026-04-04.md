# R&D: Satib Chats epic — realtime-транспорты и бейджи

**task_id:** `satib-chats-ux-sync-epic-2026-04-04`  
**Связано:** RFC `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md`, ADR `memory-bank/decisions/adr-20260404-satib-chats-client-badges-rq-archive-semantics.md`

## Вопрос

Как согласовать три пути доставки событий чата на клиенте без двойных инвалидаций и рассинхрона с HTTP?

## Варианты

| Канал | Клиент | Событие → шина |
|--------|--------|----------------|
| Push | `PushRouter` | `chat_message` → `chat:message_received` |
| Нативный WS | `WebSocketManager` | JSON `type: chat_message` → `chat:message_received` |
| Socket.IO | `chatsRealtime.ts` | `chat.updated`, `message.*` → `invalidateChatsOnRemoteUpdate` |

## Вывод (для реализации)

- **SoT данных:** HTTP + RQ после инвалидации; все каналы только **триггерят** refetch (**CH-M11**).
- Зафиксировать в **backend-handoff** фактические имена Socket.IO (в swagger упоминается `chat:stateUpdated`) и решить, нужен ли Socket.IO при уже работающем push/native WS на стенде.
- Дублирующие коннекты на один origin избегать без явной необходимости.

## Статус

Исследование зафиксировано для микротаски **CH-M11**; детальная таблица — в handoff по мере ответов бэкенда.
