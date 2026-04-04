# ADR-20260404: Satib Chats (mobile) — бейджи, RQ vs DataStore, семантика «удалить»

## Status

Accepted (дизайн эпика; реализация — микротаски **CH-M1–CH-M15** в RFC)

## Context

В приложении одновременно существуют: (1) TanStack Query для списка чатов и сообщений, (2) глобальная инвалидация по `chat:message_received` (**ADR-20260406**), (3) Redux DataStore, куда диспатчится `chat/messageReceived` и растёт `unreadCountByChatId` без использования в UI таба, (4) нижний таб «Чаты» с пропом `unreadChats` в JSX short-form (**всегда `true`** при signed-in). Параллельно в `ChatDialog` сообщения пользователя отображаются как чужие из-за захардкоженного `isMine: false`. В меню диалога действие «Удалить чат» не вызывает API.

OpenAPI chat-service описывает `PATCH /chats/{id}/state` с `archive` и прочие флаги per-user.

**RFC:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md`  
**Связано:** `memory-bank/decisions/adr-20260406-details-chat-preview-react-query-sync.md`

## Decision

1. **Источник правды для «есть непрочитанное» в UI v1:** поле **`isUnread`** в ответе **`GET /chats`** после refetch RQ. Профиль («Сообщения») и нижний таб используют **согласованный** кэш (тот же семейство ключей, что и `DETAILS_CHATS_LIST_QUERY_KEY` / `filter: 'all', search: ''` для индикатора таба).
2. **DataStore `unreadCountByChatId`:** при внедрении **CH-M2–CH-M3** убрать дублирование — **вариант A:** не диспатчить `chatMessageReceived` в reducer (оставить только инвалидацию RQ через `useChatsQuerySyncOnChatEvents`). Если стор понадобится для других фич — отдельный ADR и явный сброс по `chatId`.
3. **Кнопка «Удалить чат» в UI:** продуктовая семантика = **архив для текущего пользователя** → **`PATCH /chats/{id}/state`** с **`{ archive: true }`**, затем `goBack` + инвалидация списка. Текст в UI можно оставить «Удалить», если так задизайнено, но вызов — archive.
4. **`isMine`:** сравнение `MessageDto.senderId` с **`UserMeFullResponseDto.id`** из **`useUserMeQuery`**. Пока `me` не загружен — **`isMine: false`** (минимальный риск); покрыть тестом.
5. **`GET /chats/messages/unread`:** не блокирует v1; типизировать после публикации схемы 200 (см. `backend-handoff-chat-service-mobile-2026-04-04.md`).
6. **Локальный MMKV-кэш чатов:** вне **v1** эпика (**CH-M15** / отдельный RFC).

## Alternatives Considered

- **Таб-бейдж только из DataStore:** проще wiring, но расходится с сервером и не очищается при read — отклонено.
- **Оставить инкремент DataStore и таб из стора:** возможно после явной модели сброса; до этого — дублирование и баги — отклонено для v1.

## Consequences

- **Positive:** один визуальный смысл бейджа; меньше скрытого состояния; действия диалога согласованы с OpenAPI.
- **Negative:** `RootNavigator` должен жить под `QueryClientProvider` и использовать хук/обёртку для чтения кэша (уже так в `App.main.tsx`).
- **Follow-up:** матрица realtime-транспортов (**CH-M11**) и handoff по схемам WS — не дублировать противоречивые подписки.
