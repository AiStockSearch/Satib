# ADR-20260406: Details chat preview — React Query sync (focus, push, WS)

## Status

Accepted

## Context

На экране объявления (Details) нужно показывать превью существующего чата с продавцом (последние 3–4 сообщения) и не оставлять устаревший UI после: (1) отправки первого сообщения и возврата из чата, (2) входящих сообщений по push или WebSocket. При этом уже есть Redux-слушатель `chat:message_received` в `createAppCoreRuntime` и опциональный `chatsRealtime` socket, но кэш TanStack Query не обновлялся автоматически. Отдельно список чатов и сообщения могли отдаваться в разном порядке, из-за чего «последнее» сообщение визуально терялось.

## Decision

1. **Инвалидация React Query** на `chat:message_received` через хук `useChatsQuerySyncOnChatEvents` в `AppWrapper` (аналогично debounced bridge для уведомлений): инвалидируются `['chats','list']` и `['chats','messages', chatId]` (покрывает ключи с суффиксом `details-preview`).
2. **При фокусе Details** — `invalidateDetailsAskSellerCaches`: список чатов с ключом `DETAILS_CHATS_LIST_QUERY_KEY` и все запросы сообщений с маркером `details-preview` в query key (predicate).
3. **Общий модуль** `chatsQueriesInvalidate.ts` + `chatsQueryKeys.ts`; realtime socket handlers вызывают тот же хелпер, что и push-path.
4. **Превью строк** строить в **`buildDetailsChatPreviewLines`** (pure): сортировка по `createdAt`, отображаемый хвост — последние N после `getMessages` с увеличенным `limit`.

## Alternatives Considered

### Option A: Только инвалидация в `useDetailsExistingChatForAd` (без глобального моста)

- **Pros:** Меньше глобальных подписок; все в одном хуке экрана.
- **Cons:** Push при пользователе не на Details не обновит кэш заранее; при возврате на Details возможен flash до refetch. Отклонено для консистентности с уведомлениями и чат-листом.

### Option B: Только `refetchOnWindowFocus` / уменьшение `staleTime` глобально

- **Pros:** Минимум кода.
- **Cons:** В React Native фокус окна не эквивалентен фокусу экрана; не решает push в фоне. Отклонено.

### Option C: Подписка на event bus внутри каждого экрана, где нужен чат

- **Pros:** Явная локальность.
- **Cons:** Дублирование и риск забыть экран. Отклонено в пользу одного моста + `useFocusEffect` на Details.

## Consequences

- **Positive:** Единое поведение WS / push / возврат на Details; тестируемая бизнес-логика превью без мока навигации.
- **Negative:** Глобальный мост увеличивает связность AppWrapper с доменом chats (как уже с notifications).
- **Risks:** Predicate-инвалидация может задеть несколько preview-query; при росте сценариев — сузить по `chatId`.

## References

- Код: `satib/api/chats/chatsQueriesInvalidate.ts`, `chatsQueryKeys.ts`, `useChatsQuerySyncOnChatEvents.ts`, `chatsRealtime.ts`, `satib/wrapper/AppWrapper.tsx`, `satib/screens/Details/hooks/useDetailsExistingChatForAd.ts`, `detailsChatPreviewModel.ts`
- Связанный паттерн: `memory-bank/decisions/adr-20260403-notifications-query-invalidate-debounce.md`
- Runtime: `satib/core/application/createAppCoreRuntime.ts` (`chat:message_received` → Redux)
