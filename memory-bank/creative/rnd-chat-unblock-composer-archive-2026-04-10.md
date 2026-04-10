# R&D: разблокировка чата, скрытие композера, архив после блокировки

**Date:** 2026-04-10  
**Task:** `chat-unblock-composer-archive-2026-04-10` (follow-up к `satib-chats-ux-sync-epic-2026-04-04`, CH-M4/CH-M6)  
**Status:** final  
**Triggered by:** /rnd  

## Research Question

Как на клиенте Satib корректно поддержать **разблокировку** собеседника в чате, **скрывать поле ввода**, когда текущий пользователь **заблокировал** контрагента, и согласовать это с **архивированием** чата и меню «Действия с чатом», если серверный контракт блокировки уже есть в OpenAPI chats-service?

## Constraints (non-negotiable)

- **Mobile:** React Native (Satib), TypeScript; навигация только **React Navigation**; строки — **Lingui** в Connected; UI-слой без прямых вызовов API.
- **API (факт):** в `satib/api/chats` уже реализованы **`blockUser`** → `POST /chats/{id}/block` и **`unblockUser`** → `DELETE /chats/{id}/block` (см. `chatsApi.stateBlock.test.ts`). Контракт ответа: **`BlockResponseDto`**: `{ blocked: boolean, peerUserId: string }` ([swagger chats-service](https://dev.satib.uz/serverApi/chats/docs/swagger.json), путь `/serverApi/chats/{id}/block`).
- **Архив:** канонично **`PATCH /chats/{id}/state`** с `{ "archive": true }` (рекомендация swagger; legacy `PATCH .../archive` помечен как deprecated).
- **Текущий UI:** `ChatDialog.connected` — меню всегда показывает «Заблокировать пользователя»; композер **всегда** рендерится (`ChatDialog.screen.tsx` → `ChatDialogComposer`); после блокировки успех — `StatusModal`, без переключения пункта меню на «Разблокировать».
- **OpenAPI gap:** в схеме **`ChatListItemDto`** и **`ChatWithMessagesResponseDto`** в приложенном swagger **нет** поля «текущий пользователь заблокировал peer в этом чате». Состояние блокировки явно возвращает только мутация block/unblock (`BlockResponseDto`).
- **Existing ADRs:** **ADR-20260405** (KAV только вокруг композера, read-all) — **не противоречит** скрытию композера: при `composerVisible=false` композер не монтируется или не показывается, KAV остаётся у нижней зоны только если композер есть; нужно избежать «пустого» KAV без композера (уточнить в `/build`: условный рендер обёртки).
- **Противоречий ADR нет.**

## Options

### Option 1 — Только клиентский кэш (React Query + навигация)

**Идея:** после успешного `blockUser` писать в `queryClient` флаг `blockedByMe` для `chatId` (отдельный ключ, например `['chats', 'meta', chatId]` или поле в кэше списка); после `unblockUser` — сбрасывать. При открытии диалога из списка — прокидывать в `route.params` опциональный `blockedByMe` из строки списка **если** когда-нибудь появится в DTO.

**Плюсы:** быстро закрывает UX в рамках одной сессии после блокировки на этом устройстве.  
**Минусы:** холодный заход (другой девайс, переустановка, очистка кэша) — **неизвестно**, заблокирован ли peer; пользователь видит композер до первой ошибки отправки (403).

### Option 2 — Расширение контракта бэкенда (рекомендуемый SoT)

**Идея:** добавить в **`ChatListItemDto`** (и при необходимости в агрегат чата с сообщениями, если клиент перейдёт на `GET /chats/{id}`) поле вроде **`blockedByMe: boolean`** (или `iBlockedPeer: boolean`), отражающее строку в `chat_user_blocks` для пары (текущий пользователь → peer в этом чате). Клиент: маппинг в VM, меню «Заблокировать» / «Разблокировать», `composerEnabled = !blockedByMe` (для сценария «я заблокировал»).

**Плюсы:** единый источник правды; список чатов и диалог согласованы; нет «ложного» композера после рестарта.  
**Минусы:** требует изменения chats-service + деплой; клиент ждёт контракт (handoff + версионирование optional field для backward compatibility).

### Option 3 — Отдельный GET «статус блокировки»

**Идея:** новый endpoint `GET /chats/{id}/block` → `{ blocked, peerUserId }`. Клиент вызывает при фокусе `ChatDialog`.

**Плюсы:** не раздувает список чатов, если блокировка редка.  
**Минусы:** **сейчас в swagger отсутствует**; дополнительный запрос на каждый вход в диалог; дублирование смысла с Option 2.

## Trade-offs

| Criterion | Option 1 (cache only) | Option 2 (DTO field) | Option 3 (GET status) |
|-----------|----------------------|----------------------|------------------------|
| Security | Нейтрально | Нейтрально | Нейтрально |
| Go/RN compatibility | Полностью на клиенте | Клиент + Go chats-service | Клиент + новый route |
| Performance | Нет лишних запросов | Данные в уже загружаемом списке | +1 RTT на экран |
| Maintainability | Риск рассинхрона и багрепортов «после блока вижу input» | Явная модель | Средняя (ещё один контракт) |
| Docker/CI impact | Нет | Миграция/релиз сервиса | Релиз сервиса |
| Time to implement | Низкая | Средняя (координация) | Средняя |

## Recommendation

1. **Целевое состояние (Option 2):** добавить **`blockedByMe`** (имя уточнить с бэкендом) в **`ChatListItemDto`** и документировать в **backend-handoff**; клиент маппит в `mapChatToVm` / params навигации в `ChatDialog`. Меню: один id с динамическим лейблом или два id с взаимоисключающей видимостью; действия — существующие **`chatsApi.blockUser` / `unblockUser`**. После unblock — **`invalidateChatsOnRemoteUpdate`** + сброс локального флага.

2. **Переходный слой (Option 1) до бэкенда:**  
   - на успех **`blockUser`**: `setQueryData` для ключа метаданных чата + скрыть композер;  
   - на успех **`unblockUser`**: очистить флаг;  
   - опционально: при известном 403 теле «заблокирован» различать «меня заблокировали» (оставить/скрыть композер по продукту) vs «я кого-то заблокировал» — **уточнить с бэкендом коды/тексты**.

3. **Композер:** передать в View флаг `composerVisible` / `showComposer` (или `composerDisabled` с подписью-плейсхолдером в зоне списка — продукт). Соответствие **ADR-20260405**: оборачивать в KAV **только** если композер рендерится.

4. **Архив после блокировки:** swagger **не** требует автоматической связки block + archive. Варианты:  
   - **A)** вторичная кнопка в success-модалке после блокировки: «В архив» → существующий `patchChatState(archive: true)`;  
   - **B)** автоматический вызов archive после успешного block — только по явному решению продукта (риск: пользователь хотел только блок без скрытия из «Всех»).  
   Рекомендация R&D: **A** (явный выбор), пока продукт не зафиксирует B.

5. **Option 3** не вводить, если принят Option 2 на списке; если список тяжёлый — backend может отдать `blockedByMe` только в `GET /chats/{id}` при миграции клиента на полный агрегат.

## Impact on RFC / ADR

- **Feeds into:** `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` — новый follow-up микротаск (например **CH-M16**: unblock + composer guard + опциональный archive CTA) и/или § Open Questions по полю блокировки в DTO.
- **Creates/updates ADR:** по желанию после `/build` — короткий ADR «источник правды для chat block state» (client cache vs server field).
- **Contradicts existing ADR:** **NO**.

## References

- OpenAPI: `https://dev.satib.uz/serverApi/chats/docs/swagger.json` — `POST|DELETE .../chats/{id}/block`, `BlockResponseDto`, `PATCH .../chats/{id}/state`.
- Клиент: `satib/api/chats/chatsApi.ts` (`blockUser`, `unblockUser`, `patchChatState`), `satib/screens/ChatDialog/ChatDialog.connected.tsx`, `ChatDialog.screen.tsx`.
- Эпик: `memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md`, `memory-bank/tasks.md` (CH-M4, CH-M6).
- Связанный R&D (состояния хаба): `memory-bank/creative/rnd-chats-my-messages-screen-states-2026-04-10.md`.
