# Cursor Update Proposal — `details-existing-chat-preview-2026-04-06`

## New Rules Recommended

- В **carelink-playbook** или **file-structure**: для секций организма с 3+ подкомпонентами — **обязательная** colocation папки + **отдельный `.fixture.tsx` default export object** на каждый подкомпонент, если он показывается в Cosmos отдельно (уже частично в `rn-conventional-commits` SKILL § DoD).
- Явно зафиксировать паттерн **«EventBus → QueryClient bridge»** рядом с описанием `useDebouncedNotificationQueryInvalidation` в `systemPatterns.md` (чаты vs уведомления).

## Template Improvements

- Snippet **Details side-query hook**: `useQuery` + `useFocusEffect` + `invalidateQueries` с комментарием про predicate vs точечный `chatId`.
- Шаблон **`*Model.ts` + `*.test.ts`** рядом с экранным хуком для pure-логики списков/превью.

## Discovered Patterns

- **Общий query key файл** (`chatsQueryKeys.ts`) предотвращает расхождение Details и Chats list.
- **`listingDetailsAskFixtureShared`** — разделение данных фикстур и сценариев Cosmos.

## Fixes Needed

- В **satib-notifications** skill при желании добавить cross-link: при добавлении новых `eventBus` → `invalidateQueries` мостов — документировать порядок провайдеров в `AppWrapper` (Auth → Core → bridges).

## Tool Recommendations

- Нет новых инструментов; сохранить `pnpm test -- ListingDetailsAskSection` и выборочно `detailsChatPreviewModel` в CI при изменении `satib/api/chats`.
