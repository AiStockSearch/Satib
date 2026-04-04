# Backend handoff: Chat Service ↔ Satib Mobile (2026-04-04)

**RFC / эпик:** `satib-chats-ux-sync-epic-2026-04-04`  
**OpenAPI:** https://dev.satib.uz/serverApi/chats/docs/swagger.json

## Цель для мобильного клиента

Реализовать state/block/unread и согласовать realtime так, чтобы RQ-инвалидации совпадали с фактическим поведением сервера.

## Запросы к бэкенду (TBD / уточнить)

1. **`GET /chats/messages/unread`** — задокументировать тело ответа 200 (сейчас в swagger схема пустая). Предложение: `{ "count": number }` или `{ "totalUnread": number }`.
2. **WebSocket vs Socket.IO:** какой транспорт каноничен для продакшена? Список событий и payload (в т.ч. `chat:stateUpdated` из описания `PATCH .../state`).
3. **Чат поддержки 24/7:** фиксированный `adId`, отдельный endpoint создания, или системный пользователь — чтобы клиент не создавал фейковые C2C-чаты.

## Уже согласовано в OpenAPI (ориентир для клиента)

- `GET /chats` — фильтры `all|archived|unread|important`, query `search`.
- `PATCH /chats/{id}/state` — `archive`, `pin`, `important`, `markUnread`.
- `POST /chats/bulk/state`, `POST|DELETE /chats/{id}/block`.
- Сообщения: `POST/GET .../chats/{id}/messages`, `PATCH /messages/{id}/read`.

## Контакт с мобильной реализацией

- API-модуль: `satib/api/chats/*`
- Инвалидация: `satib/api/chats/chatsQueriesInvalidate.ts`
- Мост push/RQ: `satib/api/chats/useChatsQuerySyncOnChatEvents.ts`
