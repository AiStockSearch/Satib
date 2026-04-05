# RFC: Satib Chats — UX, синхронизация, бейджи, поиск, локальный слой

**task_id:** `satib-chats-ux-sync-epic-2026-04-04`  
**Date created:** 2026-04-04  
**Last synced:** 2026-04-06 (`/reflect` **satib-integrated-ship** — Document links **PR / commits**; ранее 2026-04-05: CH-M7 + ChatDialog keyboard)  
**Status:** **approved for implementation** (§ **Resolutions** могут быть переопределены продуктом до `/build`)  
**Complexity:** Level 3–4  
**API SoT:** [Chat Service OpenAPI](https://dev.satib.uz/serverApi/chats/docs/swagger.json)

### Document links

- **task_id:** `satib-chats-ux-sync-epic-2026-04-04`
- **RFC file:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` (this file)
- **Feature hub:** `memory-bank/features/satib-chats-ux-sync-epic-2026-04-04/README.md`
- **Related ADR (эпик):** `memory-bank/decisions/adr-20260404-satib-chats-client-badges-rq-archive-semantics.md`
- **Related ADR (диалог / клавиатура + read receipt):** `memory-bank/decisions/adr-20260405-chat-dialog-keyboard-read-receipts.md` — follow-up после CH-M7 (`/reflect` `chat-dialog-composer-keyboard-read-all-2026-04-05`)
- **Related ADR (превью Details):** `memory-bank/decisions/adr-20260406-details-chat-preview-react-query-sync.md`
- **Related ADR (поставка / git-история + превью объявления в списке):** `memory-bank/decisions/adr-20260406-satib-layered-conventional-commits.md`
- **R&D:** `memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md`
- **Backend / contracts:** `memory-bank/backend-handoff-chat-service-mobile-2026-04-04.md`
- **Product brief:** — (при необходимости `brief.md` в hub)
- **Impact map:** § **Scope & Impact Analysis** (this RFC)
- **Test matrix:** § **Edge Cases & Acceptance Criteria** (this RFC)
- **Runbook:** — (после первого прод-инцидента или CH-M11)
- **Tasks / backlog:** `memory-bank/tasks.md` § **Active Tasks** — эпик `satib-chats-ux-sync-epic-2026-04-04` (**CH-M1–CH-M15**); дублирующий intake — § Backlog
- **Engineering changelog:** `memory-bank/decisionLog.md` (запись Sync RFC 2026-04-04)
- **PR / commits:** тематическая серия Conventional Commits в `satib/` на ветке `feature/bearer-auth` (**`a80fcc0`…`b395af8`**, 2026-04-06) — см. `memory-bank/reflection/reflection-satib-integrated-ship-2026-04-06.md` и ADR `memory-bank/decisions/adr-20260406-satib-layered-conventional-commits.md`
- **Archive (when done):** `memory-bank/archive/<timestamp>-satib-chats-ux-sync-epic-2026-04-04/`
- **Archive (cross-cutting: интеграционная поставка satib / git-история, 2026-04-06):** `memory-bank/archive/2026-04-06T1830-satib-integrated-ship-2026-04-06/README.md`
- **Mock / dev chats:** `memory-bank/rfc/rfc-chats-prod-mock-server-2026-03-31.md`
- **Cross-cutting UI playbook (Home / multi-source screens):** `.cursor/skills/satib-home-screen-playbook/SKILL.md` — side-queries и бейджи, event bus + guard на `invalidate`, Triple Split / connected как «пульт», границы Metro (типы без импорта `*.screen`); см. § **Связь с Home screen playbook** ниже.

---

## Summary

Довести мобильный опыт чатов Satib до **продуктово согласованного** уровня: корректное отображение «мои / чужие» сообщения, человекочитаемые заголовки в списке, действия архив / блок / важное / непрочитанное через **официальный** API, согласованные **бейджи** (таб + профиль), поиск и обновление списка (HTTP + при необходимости WS/push), опционально — **локальный слой** (MMKV) для офлайн-поиска и оптимистичных черновиков в последующих фазах.

**План реализации:** микротаски **CH-M1–CH-M15** (фазы P0–P5) в § **Execution Plan**; старт с **Sprint A** (CH-M1–M3).

---

## Business Requirements

*(источник: product intake + VAN 2026-04-04; дефолтные решения по спорным пунктам — § **Resolutions**)*

### Ценность для пользователя

1. **Доверие к переписке:** свои сообщения визуально отделены от входящих; статусы доставки/прочтения понятны, где это поддерживает API.
2. **Быстрый контекст:** в списке чатов видно **кто** (продавец / покупатель / поддержка), **о каком объявлении** речь, последний фрагмент и время — без «сырых» UUID в заголовке.
3. **Контроль диалога:** из чата или списка — архив, блок, пометки (важное / непрочитанное) согласно серверной модели per-user state.
4. **Навигация и внимание:** единая логика индикаторов на **нижнем табе «Чаты»** и в **профиле («Сообщения»)** — пользователь понимает, что есть непрочитанное / сколько осталось разобрать.
5. **Поиск:** поиск по чатам через серверный `search` (уже в контракте); поиск по тексту сообщений — либо серверный параметр к сообщениям, либо (позже) локальный индекс в MMKV для офлайн-сценария.
6. **Поддержка 24/7:** отдельный тип/канал чата (визуально и по входу), не смешивается с C2C без явного UX-решения.

### Нефункциональные требования (NFR)

- **Согласованность данных:** после действий (отправка, read, state) список чатов и экран диалога обновляются предсказуемо (RQ + инвалидация; WS/push как ускорители, не единственный SoT).
- **Безопасность:** токены и персональные данные не логировать; локальный кэш (если вводится) — осознанный scope (что кладём в MMKV, нужна ли шифровка для PII-текстов переписки — отдельное решение в step3/ADR).
- **Производительность:** списки на `FlatList` с стабильными ключами; пагинация сообщений без лишних full-refetch всего чата без нужды.
- **Доступность:** бейджи с `accessibilityLabel`; действия в меню — понятные подписи (Lingui в connected).
- **Наблюдаемость:** структурированные логи событий чата без сырого текста сообщений в production-логах (политика как в остальном satib API).

### Non-goals

- Полный **Slack-клон** (треды, каналы, workspace) — только целевой визуальный уровень («рамки / типографика») в рамках существующей дизайн-системы.
- Полная **замена** React Query на MMKV в **v1** эпика — см. § Resolutions (MMKV → CH-M15 / отдельный RFC).

### Открытые темы (вне v1 или до handoff)

- Имена и payload **WebSocket / Socket.IO** на проде vs клиент (`chatsRealtime` / `WebSocketManager`) — **handoff + CH-M11**.
- **Медиа** (upload/presign) — вне scope до отдельного контракта chat-service.
- **Чат поддержки 24/7** — отдельный backend id / маршрут; до готовности оставить UI-карточку как сейчас без фейкового `createChat`.

---

## Resolutions (дефолты для `/build`; продукт может заменить)

| Тема | Решение по умолчанию |
|------|----------------------|
| Бейдж **профиль «Сообщения»** | Оставить **число непрочитанных чатов** (`isUnread` в `GET /chats`), как сейчас. |
| Бейдж **нижний таб «Чаты»** | **Точка или число** из того же SoT: `exists unread chat` из кэша RQ ключа `DETAILS_CHATS_LIST_QUERY_KEY` / лёгкий `useQuery` внутри обёртки под `RootNavigator` (исправить баг `unreadChats` = всегда `true`). Число на табе — опционально (UX). |
| `GET /chats/messages/unread` | Подключить **после** публикации схемы 200 в OpenAPI/handoff; до этого не блокирует v1. |
| **MMKV / офлайн / локальный поиск** | **Вне v1** эпика; отдельный ADR + фаза P5/CH-M15. |
| **`isMine` при неготовом `/users/me`** | Fallback **`isMine: false`** до успешной загрузки `me.id` (минимальный риск); тест зафиксировать. |
| Кнопка **«Удалить чат»** в `ChatDialog` | Семантика продукта = **архив для пользователя**: вызов **`PATCH /chats/{id}/state` с `{ archive: true }`**, затем навигация назад и инвалидация списка. Если API недоступен (404) — сообщение «после обновления сервера». |
| **DataStore `unreadCountByChatId`** | В v1 предпочтительно **не удваивать** сервер: вариант A) убрать dispatch из `chat:message_received` в reducer (только RQ invalidate уже есть) *или* документировать B в ADR — **выбрать A в первом PR бейджа**. |

---

## Scope & Impact Analysis

*[discovered-by: step2_scan 2026-04-04]*

### Модули для переиспользования (не дублировать)

| Зона | Файлы / символы | Назначение |
|------|------------------|------------|
| HTTP чатов | `satib/api/chats/chatsApi.ts`, `chatsEndpoints.ts`, `buildChatsListQueryParams` / `buildChatsMessagesQueryParams` | Список, сообщения, send/read/delete/edit; защита от пустого `search=` на GET `/chats`. |
| Инвалидация RQ | `satib/api/chats/chatsQueriesInvalidate.ts`, `chatsQueryKeys.ts` | `invalidateChatsOnRemoteUpdate`, `invalidateDetailsAskSellerCaches`, префикс `['chats','list']`, сообщения `['chats','messages', chatId]` (подхватывает и `details-preview`). |
| Push → RQ | `satib/api/chats/useChatsQuerySyncOnChatEvents.ts`, `AppWrapper` → `ChatsQuerySyncBridge` | Слушатель шины `chat:message_received` → инвалидация списка и сообщений. |
| Redux / DataStore | `satib/core/datastore/reducer.ts` (`chat/messageReceived`), `createAppCoreRuntime.ts` | На событие шины инкрементируется `state.chat.unreadCountByChatId` — **сейчас не связан** с бейджом нижнего таба. |
| Нативный WS (MVP) | `satib/core/ws/WebSocketManager.ts` | Парсинг envelope `type: 'chat_message'` → эмит на шину `chat:message_received`. |
| Socket.IO (опционально) | `satib/api/chats/chatsRealtime.ts` | `io(serverUrl)` + события `chat.updated`, `message.created|updated|deleted` → та же инвалидация; включается `EXPO_PUBLIC_SATIB_CHAT_REALTIME=1`. **Отдельный транспорт** от `WebSocketManager`. |
| Текущий user id | `satib/api/users/useUserMeQuery.ts`, `UserMeFullResponseDto.id` | Источник для `isMine` в `ChatDialog` (AuthContext user id **не** отдаёт). |
| Навигация в чат | `satib/navigation/navigateToNestedChatDialog.ts`, `AppNavigator.tsx` (`ChatStack`: `Chats` → `ChatDialog`) | Единая точка открытия диалога из Details / списка. |
| Превью на Details | `useDetailsExistingChatForAd`, `detailsChatPreviewModel.ts`, `Details.connected` / `useDetailsAskSellerFlow` / `useDetailsListingHandlers` | RQ-ключи `DETAILS_CHATS_LIST_QUERY_KEY`, `['chats','messages', chatId, 'details-preview']`. |
| MMKV (не чаты) | `satib/core/storage/SyncStorage.ts`, `pushNotificationStaging.ts` | Паттерн MMKV уже есть; **отдельного** чат-кэша нет. |

### Связь с Home screen playbook

Канонический skill: **`.cursor/skills/satib-home-screen-playbook/SKILL.md`**. Эпик чатов не про Home, но **CH-M2** (бейдж таба) и будущие слушатели шины для чатов должны повторять те же **границы ответственности**, что и колокол уведомлений на главной:

| Паттерн из playbook | Как применить к чатам |
|---------------------|------------------------|
| **Side-query в connected** | Бейдж таба (`RootNavigator` / обёртка под tabs): отдельный лёгкий `useQuery` или хук `useChatsTabUnreadIndicator()` — **не** смешивать с логикой списка внутри `Chats.connected` и не тащить `QueryClient` в view-слой табов без необходимости. |
| **Event bus + `invalidateQueries`** | Уже есть `useChatsQuerySyncOnChatEvents`; при расширении (отдельные события `chats:*`) — guard от лишних циклов refetch, **аналогично** `notifications:invalidate` на Home (если `fetchStatus === 'fetching'` — не дублировать invalidate). |
| **Triple Split / connected = композиция** | `Chats` / `ChatDialog` уже в split; крупные правки — держать i18n и навигацию в `.connected`, списки и разметку в `.screen`. |
| **Metro / import boundary** | Типы и ключи RQ не должны импортировать `*.screen` из организмов; при выносе хука бейджа — см. чеклист skill и `memory-bank/decisions/adr-20260404-metro-import-boundary-home-chrome.md`. |
| **Adoption checklist (skill § Adoption)** | Масштаб экрана чатов **не** копировать с Home целиком; для **одного** доминирующего источника (список чатов) достаточно `data` + тонкий connected — оркестратор уровня `useHomeBackendViewModel` нужен только если появится явный multi-block dashboard. |

Связанные документы в skill: ADR home chrome / resilient loading — перекрёстные ссылки для любых global overlay vs per-list состояний, если позже усложнится hub чатов.

### Файлы с прямым UX/продуктовым воздействием

- **`satib/screens/Chats/*`** — список, фильтры, поиск (модалка + `searchQuery` → `getChats`), карточка `ChatListItem`, `ChatSupportCard` (копия 24/7 без отдельного backend-канала).
- **`satib/screens/ChatDialog/*`** — `mapMessageToVm` с захардкоженным `isMine: false`; меню действий без вызовов API state/block/archive; `SearchableListModal` для поиска по сообщениям (query в RQ).
- **`satib/navigation/RootNavigator.tsx`** — проп **`unreadChats`** без значения → в JSX это **`true` всегда** для залогиненных; бейдж таба не привязан ни к RQ, ни к `DataStore.chat`.
- **`satib/screens/Profile/Profile.connected.tsx`** — бейдж «Сообщения» = число чатов с `isUnread` по `getChats({ filter: 'all', search: '' })`; ключ **`DETAILS_CHATS_LIST_QUERY_KEY`** должен оставаться согласованным с инвалидациями.
- **`satib/theme/restyleTheme.ts`** — токены `chat*`, `chatDialog*`, `chatsHub*` (Crystal); правки Slack-like UI трогают тему/стили экранов.
- **Тесты:** `Chats.connected.test.tsx`, `ChatDialog.connected.test.tsx`, `ChatDialog.screen.test.tsx`, `chatsQueriesInvalidate.test.ts`, `useChatsQuerySyncOnChatEvents.test.tsx`, `RootNavigator.bottomTabs.test.tsx`, `Profile.connected.test.tsx`, `detailsChatPreviewModel.test.ts`, Cosmos `ChatDialog.integration.fixture.tsx`.

### Риски поломки / технический долг

1. **Два канала realtime:** Socket.IO (`chatsRealtime`) и нативный WS (`WebSocketManager`) + push; имена событий на сервере (в т.ч. `chat:stateUpdated` из OpenAPI) **не сверены** с `socket.on('chat.updated', …)` в клиенте — риск «молчаливой» UI при смене контракта.
2. **Дублирование семантики непрочитанного:** сервер (`isUnread` в списке), RQ, и локальный **DataStore** `unreadCountByChatId` (растёт от push/ws, **не очищается** при открытии чата и **не используется** в табе) — без RFC-решения легко получить рассинхрон.
3. **Ключи React Query:** список чатов зависит от `{ filter, search }`; профиль и Details завязаны на фиксированный список `all` + пустой search — при смене инвалидаций возможны **лишние** refetch или устаревший бейдж.
4. **`invalidateChatsMessagesForChat`** инвалидирует все запросы с префиксом `['chats','messages', id]` — намеренно включает `details-preview`; узкие оптимизации (см. существующий backlog) остаются актуальными.
5. **Заголовок чата / списка:** сейчас `companionId` (UUID); резолв имени потребует **`usersApi.getUserById(companionId)`** или расширения контракта чатов — доп. запросы и кэш `userByIdQueryKey`.

### Конфликты с параллельной работой

- Ветка **`feature/bearer-auth`** / Crystal Phase E: те же зоны `Chats` / `ChatDialog` / `restyleTheme` могут мержиться с hex/i18n — выносить чат-логику отдельными PR по возможности.
- Эпик **Details chat preview** уже заархивирован; новые ключи RQ для чатов согласовывать с `invalidateDetailsAskSellerCaches` и ADR `adr-20260406-details-chat-preview-react-query-sync.md`.

---

## Data Contracts & Types

*[discovered-by: step3_data 2026-04-04]*

### 1) Канонические ключи React Query (as-is + расширения)

| Ключ | Где используется | Примечание |
|------|------------------|------------|
| `['chats', 'list', { filter, search }]` | `Chats.connected`, инвалидации | `search` только непустой (см. `buildChatsListQueryParams`). |
| `DETAILS_CHATS_LIST_QUERY_KEY` = `['chats', 'list', { filter: 'all', search: '' }]` | `Profile.connected`, `useDetailsExistingChatForAd` | Должен совпадать с инвалидацией префикса `['chats','list']`. |
| `['chats', 'messages', chatId, { search }]` | `ChatDialog.connected` (`useInfiniteQuery`) | `search` влезает в ключ — смена поиска = отдельный кэш. |
| `['chats', 'messages', chatId, 'details-preview']` | `useDetailsExistingChatForAd` | Короткий limit + `order: 'desc'`; инвалидируется вместе с префиксом `['chats','messages', chatId]`. |
| `userMeQueryKey()` = `['users', 'me']` | `useUserMeQuery` | **`UserMeFullResponseDto.id`** → сравнение с `MessageDto.senderId` для `isMine`. |
| `userByIdQueryKey(companionId)` | *план:* резолв имён в списке | После введения: `['users','byId', id]`, не дублировать запросы без `staleTime`. |

**Инваридация:** `invalidateChatsMessagesForChat(qc, chatId)` бьёт по **всем** query, у которых `queryKey[0]==='chats' && [1]==='messages' && [2]===chatId` (включая `details-preview` и `{ search }`).

### 2) DTO: уже в `satib/api/chats/chatsApi.ts`

- **`ChatListItemDto`** — список; поля `companionId`, `isUnread`, `ad`, `lastMessagePreview`, … (см. код).
- **`MessageDto`** — `id`, `chatId`, `senderId`, `content`, `createdAt`, опционально `status`, `readAt`, `deliveredAt`, `attachmentUrl`.
- **`CreateMessageDto`** — `{ content, tempId }` + заголовок **`Idempotency-Key: tempId`** при POST.
- **`CreateChatDto` / `CreateChatResponseDto`** + нормализация `mergeCreateChatResponse` / `extractChatIdFromCreateChatPayload`.

### 3) DTO: к добавлению по OpenAPI (черновик для `chatsApi` + типы)

Пути (база как у существующего клиента — префикс API уже в axios):

| Метод | Путь | Назначение |
|-------|------|------------|
| `GET` | `/chats/{id}` | Чат + `messages[]` (`ChatWithMessagesResponseDto`) — опциональная замена пары list+messages для cold-open. |
| `PATCH` | `/chats/{id}/state` | Тело: частично `{ archive?, pin?, important?, markUnread? }` → `PatchChatStateResponseDto`. |
| `POST` | `/chats/bulk/state` | `{ chatIds: string[], ...flags }` → `{ updatedCount: number }`. |
| `POST` | `/chats/{id}/block` | → `{ blocked: boolean, peerUserId: string }`. |
| `DELETE` | `/chats/{id}/block` | снять блок — тот же `BlockResponseDto`. |
| `GET` | `/chats/messages/unread` | **Схема 200 в swagger пустая** — зафиксировать в handoff (например `{ totalUnread: number }` или `{ count: number }`) до типизации. |

Типы из swagger (имена сохранить для паритета с бэкендом): `ChatWithMessagesResponseDto`, `PatchChatStateResponseDto`, `BulkStateResponseDto`, `BlockResponseDto`; поля `peerUserId` / `companionId` везде трактовать как UUID строки.

### 4) Шина событий (`satib/core/events/events.types.ts`)

```ts
'chat:message_received': {
  chatId: string;
  messageId: string;
  createdAt?: string;
};
```

Источники эмита:

- **`PushRouter`** при `meta.type === 'chat_message'` (поля `meta.chatId`, payload / `eventId` → `messageId`).
- **`WebSocketManager`** при JSON `{ type: 'chat_message', chatId, messageId, createdAt? }`.

Потребители:

- **`createAppCoreRuntime`** → `dispatch(chatMessageReceived({ chatId, messageId }))` → **`DataStore`**: `chat.unreadCountByChatId`, `lastMessageIdByChatId`.
- **`useChatsQuerySyncOnChatEvents`** → `invalidateChatsOnRemoteUpdate(qc, chatId)`.

### 5) Локальное состояние (DataStore)

```ts
// satib/core/datastore/types.ts
ChatState = {
  unreadCountByChatId: Record<string, number>;
  lastMessageIdByChatId: Record<string, string>;
};
```

**Контракт на будущее (v1 бейджа):** либо убрать инкремент из reducer и полагаться только на RQ после инвалидации, либо явно **синхронизировать** с сервером (сброс по `chatId` при `focus` чата / после `markMessageRead`) — решение в step4 + ADR.

### 6) Потоки данных (data flow)

```mermaid
sequenceDiagram
  participant UI as Chats / ChatDialog
  participant RQ as React Query
  participant API as chatsApi
  participant Bus as EventBus
  participant DS as DataStore

  UI->>RQ: useQuery / useInfiniteQuery
  RQ->>API: GET /chats, GET messages
  API-->>RQ: DTO
  RQ-->>UI: mapChatToVm / mapMessageToVm

  Note over Bus,DS: push / native WS / (opt) socket.io
  Bus->>DS: chat:message_received
  Bus->>RQ: invalidate (useChatsQuerySyncOnChatEvents)
  DS->>DS: unreadCountByChatId++
```

### 7) Производительность и память

- **Список чатов:** не дергать `getUserById` на каждый ререндер; батч или `useQueries` с `enabled` только для видимых id (или один запрос, если появится bulk-профиль в API).
- **Сообщения:** infinite query с `LIMIT=50`; `staleTime: 10_000` как сейчас; при `PATCH state` достаточно инвалидации списка без полного сброса кэша приложения.
- **Два realtime-канала:** не открывать дублирующие соединения на один и тот же origin без необходимости; матрица — см. backlog step2.

### 8) MMKV / офлайн (v2, черновик схемы)

Не вводить до отдельного ADR. Ориентир:

- Ключи вида `chat:draft:{chatId}`, `chat:sync:{chatId}` (статус исходящих), опционально `chat:index:{chatId}` для полнотекстового поиска локально.
- Использовать тот же паттерн, что **`SyncStorage`** (`createMMKV` + JSON), изолированный `id` для чатов.

## Edge Cases & Acceptance Criteria

*[discovered-by: step4_edge 2026-04-04]*

### Сеть и HTTP

| Сценарий | Ожидание |
|----------|----------|
| `GET /chats` 401 / refresh failed | Не белый экран без конца: сообщение/пустое состояние по политике satib-auth; без утечки токенов в логи. |
| `GET /chats` 400 из-за `search=` пустого | **Не отправлять** пустой `search` (уже в `buildChatsListQueryParams`). |
| `GET /chats/{id}/messages` пустой массив | Диалог: пустой список + input; без падения `FlatList`. |
| Таймаут / 5xx на списке | Повтор `retry: 1` как сейчас + user-facing ошибка в модалке поиска (`Chats`) или toast по playbook. |
| Двойной tap «Отправить» | Идемпотентность: один `tempId` на попытку **или** disable кнопки на время `mutation.isPending` (RFC build). |

### Данные и nullability

| Сценарий | Ожидание |
|----------|----------|
| `ad === null` в `ChatListItemDto` | UI не падает; заголовок/превью из `lastMessagePreview` + fallback текста объявления (уже частично в `mapChatToVm`). |
| `companionId` только UUID | До резолва профиля — маскирование/«Пользователь» + подстрочник объявления; после `getUserById` — имя. |
| `lastMessageSenderId === currentUserId` и `isUnread` | Серверный `isUnread` — SoT; клиент не пересчитывает «прочитано» только по UI. |
| `/users/me` ещё не загружен | `isMine`: безопасный fallback `false` **или** не рендерить пузырь до известного `me.id` (выбрать в build; зафиксировать в тесте). |

### Синхронизация и гонки

| Сценарий | Ожидание |
|----------|----------|
| Push + Socket.IO + pull одновременно | Несколько инвалидаций подряд — допустимо; нет бесконечного refetch loop (нет `invalidate` внутри `useEffect` без deps guard). |
| `chat:message_received` без `chatId` / битый payload | `WebSocketManager` / `PushRouter` не эмитят неполное событие; reducer не получает пустой ключ. |
| Открыт диалог, пришло новое сообщение | Список и текущий чат обновляются; скролл: не прыгать наверх без необходимости (уточнить UX в build: `scrollToEnd` только если пользователь у низа). |
| Уход с экрана во время `sendMessage` | Mutation отмена по умолчанию не гарантирована; после success — инвалидация; при unmount нет crash. |

### Действия state / block (после появления API)

| Сценарий | Ожидание |
|----------|----------|
| `PATCH .../state` 403 / 404 | Toast / модалка; список не в неконсистентном локальном состоянии (откат optimistic, если введён). |
| Архив: чат исчезает из `filter=all` | Повторный `GET` согласно OpenAPI; клиентский filter не «врёт». |
| Блок: peer шлёт сообщение | Ошибка отправки с понятным текстом (409/403 по контракту). |
| «Удалить чат» в UI сейчас только закрывает экран | До wire API — либо убрать обещание, либо вызывать `archive: true` (продуктовое решение в `/generate_rfc`). |

### Поиск

| Сценарий | Ожидание |
|----------|----------|
| Пробелы в начале/конце `search` | `trim` перед запросом (список и сообщения). |
| Очистка поиска | Сброс query key / пустой `search` не уходит в query string. |
| Поиск по сообщениям: сервер не поддерживает | Graceful degradation: скрыть пункт меню или показать «недоступно» (handoff). |

### Наблюдаемость

- Логи: `chatId`, `messageId` (id только), **не** `content`.
- Метрики (опционально): отправка успех/ошибка, время до первого списка после cold start.

### Матрица тестов (минимум для эпика)

| Область | Тип | Что проверить |
|---------|-----|----------------|
| `mapMessageToVm` / connected | Unit | `isMine` при известном `me.id` и разных `senderId`. |
| `chatsQueriesInvalidate` | Unit | Инвалидация `details-preview` при bump по `chatId`. |
| `buildChatsListQueryParams` | Unit | Пустой search не попадает в params. |
| `ChatDialog` | RNTL | Рендер входящего vs исходящего пузыря по `isMine`. |
| `Chats` | RNTL | Ошибка списка в модалке поиска; навигация в диалог. |
| `Profile.connected` | RNTL | `badgeCount` при `isUnread` (уже есть паттерн). |
| `RootNavigator` / таб | Integration или RNTL | `unreadChats` не захардкожен `true` после фикса. |
| `useChatsQuerySyncOnChatEvents` | Unit | Эмит шины → `invalidateQueries` вызван. |

### Definition of Done (эпик, черновик)

- [ ] Нет регрессии Details preview чата (ключи RQ, фокус).
- [ ] Swagger-покрытые действия (state, block) либо реализованы, либо явно отложены с UX «скоро».
- [ ] Бейдж таба и профиля согласованы с одной моделью (см. backlog step2).
- [ ] `yarn test` / `pnpm test` зелёный по затронутым suites.
- [ ] Lingui для новых пользовательских строк в connected.

## Architecture decisions

**Канон:** `memory-bank/decisions/adr-20260404-satib-chats-client-badges-rq-archive-semantics.md` (Accepted).

Кратко:

- **SoT непрочитанного v1:** `isUnread` из `GET /chats` + RQ; таб и профиль согласованы.
- **DataStore:** вариант A при **CH-M3** — не дублировать unread в reducer.
- **«Удалить чат»:** `PATCH .../state` с `archive: true`.
- **Идемпотентность отправки:** `tempId` + `Idempotency-Key` без изменений.
- **Realtime:** HTTP SoT; каналы событий — только инвалидации (**CH-M11**, см. R&D).
- **UI composition:** при **CH-M2** и расширении слушателей шины — выравнивание с **satib-home-screen-playbook** (Document links): side-query для бейджа, не раздувать connected списка чатов.

---

## Execution Plan (microtasks)

Чеклист перенесён в `memory-bank/tasks.md` § **Active Tasks** — эпик **`satib-chats-ux-sync-epic-2026-04-04`** (`/microtasks`). Зависимости: **P0** можно мержить отдельными PR.

### Phase P0 — Быстрые победы (регрессии UX)

| ID | Scope | Задача | DoD |
|----|--------|--------|-----|
| **CH-M1** | mobile | `ChatDialog.connected`: `useUserMeQuery` → `mapMessageToVm(dto, myUserId)` с `isMine: senderId === myUserId`; loading/error не ломают список. | RNTL/юнит на два пузыря; скриншот необязателен. |
| **CH-M2** | mobile | `RootNavigator`: убрать `unreadChats` как boolean short-form; вычислять из RQ (`getChats` all+empty search) `some(isUnread)` или общий хук `useChatsTabUnreadIndicator()`. | Тест: бейдж false при пустом/все прочитаны; true при одном `isUnread`. |
| **CH-M3** | core | Устранить рассинхрон DataStore/RQ: **вариант A** — не диспатчить `chatMessageReceived` в reducer (только RQ invalidate уже есть) *или* документировать B в ADR. | Нет роста «фантомного» unread в сторе без UI. |

### Phase P1 — API-слой (OpenAPI)

| ID | Scope | Задача | DoD |
|----|--------|--------|-----|
| **CH-M4** | mobile | `chatsEndpoints.ts` + `chatsApi`: `patchChatState`, `bulkChatState`, `blockUser`, `unblockUser`; типы из swagger; парсинг ошибок axios. | Jest-тесты мока HTTP (паттерн `satib-api-module`). |
| **CH-M5** | docs | Расширить **`memory-bank/backend-handoff-chat-service-mobile-2026-04-04.md`**: тело **`GET /chats/messages/unread`** + таблица Socket.IO/WS событий. | Handoff актуален; ссылка в hub. |

### Phase P2 — Действия в диалоге

| ID | Scope | Задача | DoD |
|----|--------|--------|-----|
| **CH-M6** | mobile | Меню `ChatDialog`: блокировка → `POST/DELETE .../block`; «удалить» → `PATCH .../state` archive; success/error через toast/StatusModal; Lingui. | Ручной или RNTL happy-path; 404 — дружелюбный текст. |
| **CH-M7** | mobile | Пометка прочитанного: при открытии диалога вызывать **`markMessageRead`** для последнего входящего или по политике бэкенда (уточнить в handoff). | Нет лишних вызовов в цикле рендера. |

### Phase P3 — Список чатов и идентичность

| ID | Scope | Задача | DoD |
|----|--------|--------|-----|
| **CH-M8** | mobile | Заголовок строки: резолв имени через `usersApi.getUserById(companionId)` + `useQueries` / кэш `staleTime`; fallback «Пользователь» + обрезка UUID. | Нет N+1 на каждый keystroke; список стабилен при scroll. |
| **CH-M9** | mobile | (Опционально) long-press на `ChatListItem` → bottom sheet / модалка: архив, важное, непрочитанное (вызовы state API). | Согласовано с дизайном. |
| **CH-M10** | product/backend | Чат поддержки: контракт входа (adId фиктивный / отдельный POST) — до решения карточка **без** создания фейкового чата. | Запись в handoff. |

### Phase P4 — Realtime

| ID | Scope | Задача | DoD |
|----|--------|--------|-----|
| **CH-M11** | mobile + docs | Матрица: нативный WS / Push / Socket.IO — таблица событий ↔ инвалидация; правки `chatsRealtime.ts` под прод. | Документ в handoff; нет двойных коннектов без причины. |

### Phase P5 — Полировка и v2

| ID | Scope | Задача | DoD |
|----|--------|--------|-----|
| **CH-M12** | mobile | Скролл диалога: `inverted` FlatList или `scrollToEnd` при новых сообщениях — по UX; не ломать «Загрузить ещё». | QA сценарий в reflection. |
| **CH-M13** | mobile | Вложения (фото/клип): кнопки в UI disabled или скрыты до upload API. | Нет краша на tap. |
| **CH-M14** | tests | Прогон матрицы § Edge Cases — минимум тестов из step4. | `pnpm test` green по затронутым suites. |
| **CH-M15** | — | MMKV-кэш чатов: **отложено**; отдельный RFC/ADR. | — |

### Порядок внедрения (рекомендация)

1. **Sprint A:** CH-M1 → CH-M2 → CH-M3 (видимый UX + честный бейдж).  
2. **Sprint B:** CH-M4 → CH-M6 → CH-M7 (API + меню диалога).  
3. **Sprint C:** CH-M8 → CH-M11 (имена + realtime).  
4. **Sprint D:** CH-M9, CH-M12–CH-M14 по приоритету продукта; CH-M5/CH-M10 параллельно с бэкендом.

---

## R&D References

- `memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md` — сравнение push / нативный WS / Socket.IO; вывод: единая инвалидация RQ (**CH-M11**).
- `.cursor/skills/satib-home-screen-playbook/SKILL.md` — эталон **connected vs view**, side-queries (бейджи), guard на invalidate по шине, adoption checklist для масштаба экрана (**CH-M2**, границы хуков).

---

## Open Questions (остались до handoff / продукта)

- Схема **`GET /chats/messages/unread`** (см. handoff).
- Каноничный **realtime**-транспорт и имена событий на проде.
- **Чат поддержки:** контракт создания/входа.

---

## Coverage Checklist

- [x] step1_business → § Business Requirements + § Resolutions
- [x] step2_scan → § Scope & Impact Analysis
- [x] step3_data → § Data Contracts & Types
- [x] step4_edge → § Edge Cases & Acceptance Criteria
- [x] `/generate_rfc` → § Execution Plan (CH-M1–CH-M15)
- [x] `/sync_rfc` → Document links, ADR, R&D, handoff, feature hub, decisionLog; повторный sync — ссылка **satib-home-screen-playbook** + § связь с Home
- [x] `/microtasks` → `memory-bank/tasks.md` § Active Tasks (**CH-M1–CH-M15**)
- [ ] Реализация (`/build`) — микротаски
- [ ] `/reflect` + `/archive` после закрытия эпика

---

## Post-implementation

- **`/reflect`** — при необходимости уточнить ADR после фактического CH-M11 (realtime).  
- **`/archive`** — снимок в `memory-bank/archive/<timestamp>-satib-chats-ux-sync-epic-2026-04-04/`.  
- **Feature hub:** `memory-bank/features/satib-chats-ux-sync-epic-2026-04-04/README.md` (**создан** при `/sync_rfc`).
