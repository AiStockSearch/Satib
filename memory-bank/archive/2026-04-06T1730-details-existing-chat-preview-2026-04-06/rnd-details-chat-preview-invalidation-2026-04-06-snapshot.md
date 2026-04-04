# R&D — Details chat preview: синхронизация данных и тестируемость

**Task:** `details-existing-chat-preview-2026-04-06`  
**Date:** 2026-04-06

## Problem

Нужно обновлять превью переписки на карточке объявления при нескольких триггерах (фокус экрана, push, WS) и корректно отображать последние сообщения при неидеальном порядке ответа API. Хук с `useQuery` ×2 и `useFocusEffect` сложно покрывать unit-тестами без хрупких моков.

## Options Evaluated

### 1) Только инвалидации в экранном хуке

- **Criteria:** простота, локальность.
- **Trade-off:** push/WS не обновляют кэш, если экран не смонтирован; дублирование при добавлении второго экрана с чатами.

### 2) Глобальный мост EventBus → QueryClient + focus invalidate на Details

- **Criteria:** консистентность с notifications bridge, предсказуемый refetch при любом событии чата.
- **Trade-off:** ещё одна подписка в `AppWrapper`; нужно следить за лишними refetch (частично решается `staleTime` и узкими ключами в будущем).

### 3) Оптимистичные `setQueryData` вместо invalidate

- **Criteria:** меньше запросов, мгновенный UI.
- **Trade-off:** нужен полный DTO сообщения в событии; риск рассинхрона с сервером; больше кода. Отложено.

## Recommendation

**Вариант 2** для транспорта событий + **pure `buildDetailsChatPreviewLines`** для отображаемого среза (сортировка + `limit` с запасом). Оптимистичные обновления — только если появится стабильный payload в push/WS с полным message object.

## Implementation Notes

- Ключ превью: `['chats','messages', chatId, 'details-preview']` — префиксная инвалидация `['chats','messages', chatId]` покрывает превью и полный диалог.
- `DETAILS_CHATS_LIST_QUERY_KEY` общий с лентой Chats при `filter=all`, пустой search — важно не размножать ключи.

## Follow-ups

- Сузить predicate инвалидации при фокусе до текущего `chatId` после получения строки из списка (или двухфазный invalidate: list → then messages).
