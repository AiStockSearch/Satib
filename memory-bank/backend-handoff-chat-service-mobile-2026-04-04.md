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

### Клиент (обновление 2026-04-06, CH-M4 / CH-M6)

В `chatsApi` добавлены вызовы (пути как в OpenAPI выше):

- `patchChatState(chatId, { archive?, pin?, important?, markUnread? })` → `PATCH /chats/{id}/state`
- `bulkChatState({ chatIds, ...flags })` → `POST /chats/bulk/state`
- `blockUser(chatId)` → `POST /chats/{id}/block` (тело `{}`)
- `unblockUser(chatId)` → `DELETE /chats/{id}/block`

UI `ChatDialog`: «Удалить чат» → **`patchChatState(..., { archive: true })`** + инвалидация RQ + назад; «Заблокировать» → **`blockUser`**. Хелпер **`isChatActionNotSupportedHttpStatus`** — `404`/`501` → дружелюбный текст пользователю.

Авто-пометка прочитанного при открытии (**CH-M7**): `markMessageRead` для **последнего входящего** сообщения (относительно `useUserMeQuery`), без вызова в render; при ошибке — повтор возможен после смены id.

Список чатов (**CH-M8**): для каждого уникального `companionId` в текущей выдаче `GET /chats` — параллельный **`GET /users/{id}`** через React Query (`userByIdQueryKey`, `staleTime` 5 min, общий кэш с Details и др.). Заголовок строки — `buildProfileDisplayName` профиля; до загрузки UUID показывается усечённый id; при ошибке запроса — локализованное «Пользователь».
