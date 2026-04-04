# TASK ARCHIVE: Details — превью чата с продавцом + React Query sync

## METADATA

- **Task ID:** `details-existing-chat-preview-2026-04-06`
- **Complexity:** Level 2
- **Dates:** implementation 2026-04-04–06; reflect 2026-04-06; **archive 2026-04-06**
- **Archive path:** `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/`

## SUMMARY

На экране **Details** показывается превью существующего чата по объявлению: список чатов (`filter=all`) → строка с `ad.id` → `getMessages` с запасом по `limit`, клиентская сортировка по `createdAt`, отображение последних 4 строк. Кэш TanStack Query обновляется при **фокусе** Details (`invalidateDetailsAskSellerCaches`), при **push** (`chat:message_received` → `useChatsQuerySyncOnChatEvents` в `AppWrapper`), и при **WebSocket** (`chatsRealtime` через общий `invalidateChatsOnRemoteUpdate`). Организм **ListingDetailsAskSection** колокирован с подкомпонентами, отдельными Cosmos-фикстурами и RNTL. Чистая логика строк — **`detailsChatPreviewModel.ts`** + Jest.

## PROBLEM

Превью переписки теряло актуальность: после отправки сообщения и возврата с экрана чата оставался режим compose или устаревший текст; последнее сообщение могло не попадать в список из-за порядка API; push/WS не инвалидировали React Query.

## REQUIREMENTS

- Найти чат по `itemId` / `ad.id` в списке чатов.
- Показать до 4 последних сообщений с корректными ролями и статусами read/sent.
- Обновлять данные при возврате на Details, при событиях чата из шины и при realtime (если включено).
- Сохранить ADR A: строки UI для `ListingDetailsContent` из connected (`ListingDetailsUiCopy`).
- Тесты: Jest на модель превью и на фикстуры Ask-секции; при необходимости — см. снимки.

## IMPLEMENTATION

- **`satib/api/chats/`:** `chatsQueryKeys.ts`, `chatsQueriesInvalidate.ts`, `useChatsQuerySyncOnChatEvents.ts`, рефактор `chatsRealtime.ts`, экспорты в `index.ts`; доработки `chatsApi` + тесты query params / normalize.
- **`satib/wrapper/AppWrapper.tsx`:** `ChatsQuerySyncBridge`.
- **`satib/screens/Details/hooks/`:** `useDetailsExistingChatForAd.ts`, `detailsChatPreviewModel.ts`, `buildDetailsOverlayMode.ts`, правки `useDetailsAskSellerFlow`, `useDetailsListingHandlers`, `index.ts`.
- **`satib/screens/Details/`:** `Details.connected.tsx`, `Details.screen.tsx`, `Details.types.ts`, `Details.screen.test.tsx`.
- **`satib/components/Organisms/ListingDetailsContent/`:** папка `ListingDetailsAskSection/*` (Compose, PreviewPanel, Row, Footer, стили, shared fixture data, shell), правки `ListingDetailsContent.*`, Hero/Main при необходимости.
- **`satib/navigation/`:** уточнения nested chat dialog.
- Смежные коммиты в той же ветке: modals, Policy VM, Reviews utils, theme, locales, tracing/idempotency (см. git history).

## TESTING

- **Unit:** `satib/screens/Details/hooks/detailsChatPreviewModel.test.ts` — сортировка, slice последних N, fallback из `lastMessagePreview`, исходящее read.
- **API:** `chatsQueriesInvalidate.test.ts`, `useChatsQuerySyncOnChatEvents.test.tsx`, `chatsApi.queryParams.test.ts`, `chatsApi.createChat.normalize.test.ts`.
- **RNTL / fixtures:** `ListingDetailsAskSection*.test.tsx`, `listingDetailsAskComponentFixtures.test.tsx`, `ListingDetailsAskSection.fixture.test.tsx`; Cosmos — default export object в `*.fixture.tsx`.
- **Команды (ориентир):** `pnpm test -- detailsChatPreviewModel`, `pnpm test -- ListingDetailsAskSection`, `pnpm test -- chatsQueriesInvalidate`.

## LESSONS LEARNED

- Глобальный мост EventBus → QueryClient согласуется с паттерном уведомлений; pure-модель снимает необходимость мокать весь хук для логики списка.
- Для «последние N» при кривом API — сортировка на клиенте + увеличенный `limit`.

## IMPACT

- **UX:** карточка объявления показывает актуальную переписку до входа в чат; синхронизация после push при доставке meta в `PushRouter`.
- **DX:** общие ключи запросов и хелперы инвалидации для WS и push.
- **Риски / follow-up:** см. Backlog в `tasks.md` (`[discovered-by: reflect|archive]`).

## RELATED FLOW / RFC

- Смежный продуктовый RFC: `memory-bank/rfc/rfc-details-reviews-product-polish-2026-04-06.md` (Details / ask seller); отдельный **task_id** у этой задачи — чат-превью и транспорт кэша.
- Отдельного flow-check файла под задачу нет.

## SNAPSHOTS (immutable copies)

| Файл | Описание |
|------|----------|
| `reflection-details-existing-chat-preview-2026-04-06-snapshot.md` | Reflection |
| `adr-20260406-details-chat-preview-react-query-sync-snapshot.md` | ADR |
| `rnd-details-chat-preview-invalidation-2026-04-06-snapshot.md` | R&D |
| `cursor-update-proposal-details-existing-chat-preview-2026-04-06-snapshot.md` | Cursor proposal |
| `tasks-2026-04-06-details-chat-preview-snapshot.md` | Фрагмент `tasks.md` на момент архива |
| `progress-2026-04-06-details-chat-preview-snapshot.md` | Фрагмент `progress.md` на момент архива |

## REFERENCES (канонические пути)

- Reflection: `memory-bank/reflection/reflection-details-existing-chat-preview-2026-04-06.md`
- ADR: `memory-bank/decisions/adr-20260406-details-chat-preview-react-query-sync.md`
- R&D: `memory-bank/creative/rnd-details-chat-preview-invalidation-2026-04-06.md`
- Cursor proposal: `memory-bank/reflection/cursor-update-proposal-details-existing-chat-preview-2026-04-06.md`
