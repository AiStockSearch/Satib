# R&D: ChatDialog — посимвольный поиск по сообщениям (локальный чат), без мигания фона, переход к сообщению

**Date:** 2026-04-10  
**Task:** `chat-dialog-messages-incremental-search-2026-04-10`  
**Status:** final  
**Triggered by:** /rnd  

## Research Question

Как в `satib/screens/ChatDialog` реализовать **посимвольный** поиск по тексту сообщений с **немедленным** списком совпадений, **стабильным** фоном (лента чата за модалкой не «мигает»), и **переходом к выбранному сообщению** по тапу — в рамках React Navigation, React Query и текущего `chatsApi.getMessages`?

## Constraints (non-negotiable)

- Stack: React Native (Satib) + TypeScript; навигация **только** React Navigation.
- Данные чата: `@tanstack/react-query` + `chatsApi.getMessages(chatId, { order, limit, cursor, search? })` (`satib/api/chats/chatsApi.ts`).
- Разметка списка/клавиатуры: **ADR-20260405** — `FlatList` отдельно от `KeyboardAvoidingView` вокруг композера; решение по поиску **не** должно ломать этот контракт (`memory-bank/decisions/adr-20260405-chat-dialog-keyboard-read-receipts.md`).
- Связанный эпик чатов: `satib-chats-ux-sync-epic-2026-04-04` (`memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md`) — противоречий по поиску нет; CH-M14 закрыл RNTL модалки поиска, UX результата можно расширять отдельной задачей.

### As-is (корневая причина «мигания»)

В `ChatDialog.connected.tsx` состояние `messagesSearch` участвует в:

1. **`queryKey`:** `['chats', 'messages', chatId, { search: messagesSearch }]` — при **каждом** изменении строки меняется ключ кэша → новый запрос / смена данных / возможные `isFetching`/`isPlaceholderData` у ленты.
2. **Параметр API:** `search: messagesSearch || undefined` — сервер возвращает **отфильтрованную** выборку, тогда как фон должен оставаться полной лентой.
3. **Подсветка:** `messagesSearchQuery` прокидывается в `ChatDialogMessagesList` → `ChatDialogMessageRow` (`splitByQuery`) — это желаемое поведение, но оно сейчас связано с перезагрузкой данных.

Итог: фон «мелькает», потому что **источник правды по списку сообщений на экране переключается** между полной историей и ответом поиска на каждый символ.

## Options

### Option 1 — Локальная выдача по уже загруженным сообщениям (декуплинг `search` от основного `queryKey`)

**Идея:** основной `useInfiniteQuery` для ленты **никогда** не включает `search` в `queryKey` и **не** передаёт `search` в `getMessages` для экрана чата. Строка поиска живёт в локальном `useState` и используется для:

- **`useMemo`:** отфильтровать `flatMessages` по подстроке (нормализация как в `chatDialogSearchHighlight.ts`: регистр/пробелы) → массив совпадений для UI модалки (превью текста, время, id).
- **Подсветка в ленте:** тот же query пробрасывается в `messagesSearchQuery` — обновляется только React-состояние, **данные кэша те же**, список не перезапрашивается.

**Модалка:** вместо единственной строки «Очистить поиск» при непустом запросе — `FlatList`/`ScrollView` результатов внутри bottom sheet (или расширение `SearchableListModal` / отдельный `ChatMessagesSearchSheet` в `components/Modal` или `screens/ChatDialog/components/`). Тап по результату:

- закрыть поиск;
- вызвать **scroll-to-message** (см. ниже).

**Плюсы:** нулевая сетевая нагрузка на символ; фон стабилен; мгновенная выдача по загруженному хвосту истории.  
**Минусы:** не найдёт совпадения в сообщениях, которые ещё **не подгружены** пагинацией (`load more`).

### Option 2 — Два параллельных контура данных: «полная лента» + debounced server search только для модалки

**Идея:** как в Option 1, основной infinite query **без** `search`. Дополнительно: `useQuery` или `useInfiniteQuery` с ключом вида `['chats', 'messages', chatId, 'search', debouncedQ]` и `enabled: debouncedQ.length >= N`, `staleTime` умеренный — результаты **только** для списка в модалке, не подменяя `messages` основного `ChatDialogView`.

**Плюсы:** можно искать глубже по серверу, если контракт `search` покрывает всю историю.  
**Минусы:** задержка, гонки запросов, расхождение «превью в модалке» vs «что реально в ленте» до догрузки страниц; сложнее тестировать.

### Option 3 — Оставить серверный поиск в основном запросе, но debounce + skeleton discipline

**Идея:** не менять архитектуру ключа; ввести debounce 300–500 ms и держать предыдущие данные видимыми (`placeholderData: keepPreviousData` в v5 / `placeholderData` в v4 TanStack).

**Плюсы:** минимальные изменения в разделении данных.  
**Минусы:** при всё же смене ключа возможны скачки; список на фоне **по-прежнему** меняется на отфильтрованный — это **не** соответствует ожиданию «фон не мелькает и остаётся полным чатом»; debounce ухудшает ощущение «посимвольно».

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | N/A (тот же API при догрузке) | N/A | N/A |
| Go/RN compatibility | Полностью на клиенте для v1 | Нужен стабильный контракт `search` на бэке | Зависит от бэка |
| Performance | Лучшая для ввода (O(n) по загруженным) | Сеть + кэш; debounce снижает шторм | Меньше запросов, но фон меняется |
| Maintainability | Явное разделение: лента vs поиск | Два query-контура + гонки | Проще файл, хуже UX |
| Docker/CI impact | N/A | N/A | N/A |
| Time to implement | Средний (+ UI списка результатов + scroll) | Выше | Низкий, но UX промах |

## Scroll-to-message (общий для Option 1 и 2)

- Сейчас `listRef` живёт **внутри** `ChatDialogView` (`ChatDialog.screen.tsx`); для jump из Connected нужен один из паттернов:
  - **`useImperativeHandle`** на обёртке списка + ref, прокинутый из View наружу (через props/ref);
  - или поднять `listRef` на уровень View и передать callback `scrollToMessageId(id)` из Connected в View.
- API: найти `index = messages.findIndex(m => m.id === id)`; `flatListRef.scrollToIndex({ index, viewPosition: 0.4 })`.
- Обязательно: **`onScrollToIndexFailed`** (высоты строк нефиксированы) — отложенный retry или приблизительный `scrollToOffset` после измерения / догрузки страниц (`fetchNextPage` до появления id).
- Важно: существующий `useEffect` по `tailMessageId` вызывает `scrollToEnd` — при открытии поиска и jump нужно **не конфликтовать** (например, временно подавлять auto-scroll, если был явный jump).

## Recommendation

**Option 1** is recommended as **v1**.

Rationale: запрос пользователя («посимвольно», «все подходящие», «фон не мелькает», локальный чат) напрямую конфликтует с текущей привязкой `messagesSearch` к `queryKey` и серверному `search`. Снятие `search` с основного infinite query устраняет мигание и даёт мгновенный список совпадений по уже загруженным сообщениям. Серверный поиск (Option 2) имеет смысл как **v2 / optional** после продуктового решения: нужен ли поиск по всей истории вне загруженных страниц и как бэкенд семантически возвращает совпадения (cursor vs полный список).

**Option 3** не рекомендуется как ответ на требование стабильного полного фона.

## Impact on RFC / ADR

- Feeds into: follow-up к `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` (новый микро-таск: поиск в диалоге — UX + тесты) или отдельный короткий RFC «ChatDialog message search v2».
- ADR: **не требуется** для v1, если не меняется контракт API; при введении Option 2 — мини-ADR «dual query vs single debounced search».
- Contradicts existing ADR: **NO**.

## References

- `satib/screens/ChatDialog/ChatDialog.connected.tsx` — `useInfiniteQuery` + `SearchableListModal`
- `satib/screens/ChatDialog/components/ChatDialogMessagesList/ChatDialogMessagesList.tsx` — `FlatList` + ref
- `satib/screens/ChatDialog/chatDialogSearchHighlight.ts` — нормализация/подсветка
- `memory-bank/decisions/adr-20260405-chat-dialog-keyboard-read-receipts.md`
- `memory-bank/creative/rnd-chats-my-messages-screen-states-2026-04-10.md` (контекст хаба чатов)
