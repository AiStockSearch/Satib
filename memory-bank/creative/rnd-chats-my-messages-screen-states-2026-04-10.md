# R&D: Состояния экрана «Мои сообщения» (Chats hub)

**Date:** 2026-04-10  
**Task:** `chats-my-messages-screen-states-2026-04-10`  
**Status:** final  
**Triggered by:** /rnd  

## Research Question

Какие **различимые состояния UI и данных** имеет экран **«Мои сообщения»** (`satib/screens/Chats`) в текущей реализации Satib, чтобы использовать их в тестовой матрице, RFC follow-up и продуктовой спецификации?

## Constraints (non-negotiable)

- Stack: React Native (Satib) + TypeScript; навигация **только** React Navigation (`ChatStack` → `Chats`).
- Источник списка: React Query + `chatsApi.getChats({ filter, search })` (`Chats.connected.tsx`).
- Слой View — «тупой»: `ChatsView` не получает `isLoading` / `isError` (ошибка/лоадер хаба не вынесены в UI списка).
- Связанный эпик: `satib-chats-ux-sync-epic-2026-04-04` (RFC/R&D: `memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md`); ADR по read-receipts: `memory-bank/decisions/adr-20260405-chat-dialog-keyboard-read-receipts.md`.
- Existing ADRs **не** задают отдельный empty/loading для хаба чатов — противоречий нет.

## Options

### Option 1 — Код как единственный источник правды (SoT)

Описать состояния строго по `Chats.connected.tsx`, `Chats.screen.tsx`, `ChatListItem`, модалкам и мапперу `mapChatToVm`. Плюс: соответствие продакшену. Минус: без скриншотов легко пропустить ожидания продукта (например, желаемый empty copy).

### Option 2 — Только продукт/макет

Список состояний из дизайна и скриншотов без привязки к коду. Плюс: UX-язык. Минус: расхождение с фактическим поведением (в коде нет отдельного empty state на хабе).

### Option 3 — Гибрид (код + gap-лист)

Зафиксировать **фактические** состояния из кода и отдельным блоком — **продуктовые/UX пробелы** (что пользователь видит при ошибке/первой загрузке без открытия поиска). Рекомендуется для `/sync_rfc`, Maestro и RNTL.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | N/A | N/A | N/A |
| Go/RN compatibility | N/A | N/A | N/A |
| Performance | N/A | N/A | N/A |
| Maintainability | Высокая (легко сверять с PR) | Низкая (дрейф от кода) | Высокая |
| Docker/CI impact | N/A | N/A | N/A |
| Time to implement | Низкая | Средняя | Низкая |

## Recommendation

**Option 3** is recommended.

Rationale: матрица состояний для чат-хаба должна отражать **реальный рендер** (иначе тесты и сценарии ложные), но продукту нужен явный **gap-лист**, где UX ещё не доведён — например, отсутствие `ListEmptyComponent` и индикатора загрузки на основном списке при том, что ошибка загрузки показывается в модалке поиска.

## Матрица состояний (факт по коду)

Ниже — различимые состояния **экрана хаба** и связанных модалок. Tab bar и активная вкладка «Сообщения» относятся к оболочке приложения, не к `ChatsView`, но в E2E их стоит учитывать.

### A. Оболочка экрана (`ChatsView`)

| ID | Состояние | Где в коде / условие |
|----|-----------|----------------------|
| A1 | Хром светлой шапки: назад, заголовок «Мои сообщения» | `AppHeader variant='light'`, `useChatsCopy().title` |
| A2 | Колокольчик уведомлений **без** бейджа | `notificationUnreadCount === 0` → `badge` не передаётся |
| A3 | Колокольчик **с точкой** (есть непрочитанные в inbox) | `notificationUnreadCount > 0` → `badge: 'dot'` |
| A4 | Строка фильтра: подпись текущего фильтра + chevron | `filterLabel` из `all` / `unread` / `important` / `archived` |
| A5 | Кнопка поиска (лупа) | `testID='chats-search'` |
| A6 | Список **пустой** (нет строк чатов) | `chats=[]` — рендерится только header списка + отступы; **отдельного empty copy нет** |
| A7 | Список **не пустой** | `FlatList` с `ChatListItem` + `ItemSeparator` |
| A8 | Плавающий отступ снизу под tab bar | `ListFooterComponent` высотой `TAB_BAR_HEIGHT + vs(20)` |

### B. Закреплённый блок поддержки (всегда в header списка)

| ID | Состояние | Примечание |
|----|-----------|------------|
| B1 | Карточка «Чат-поддержка» с градиентом, иконкой, title/subtitle | `ChatSupportCard`, `testID='chats-support-card'`; **не** зависит от наличия чатов |

### C. Строка чата (`ChatListItem` + `mapChatToVm`)

| ID | Состояние | Условие / поля VM |
|----|-----------|-------------------|
| C1 | Слева **превью объявления** (обложка) | `productThumbUri` задан (`dto.ad.imageUrl`) |
| C2 | Слева **аватар-буква** (инициал из имени) | Нет thumb; `avatarLetter` из `rowTitle` |
| C3 | Слева **иконка person** (fallback без буквы) | Ветка `ChatListItem` при отсутствии `avatarLetter` и без thumb (редко при текущем маппере) |
| C4 | **Время** справа сверху (`HH:mm`) | `formatTimeHHmm(lastMessageAt ?? lastActivityAt)`; пусто при невалидной дате |
| C5 | **Непрочитано**: зелёный бейдж с числом | `unreadCount` из `dto.isUnread ? 1 : 0` |
| C6 | **Закреплён**: иконка pin | `isPinned` ← `Boolean(dto.pinnedAt)` |
| C7 | Имя собеседника (caption) | `item.title` |
| C8 | Строка объявления: заголовок ± цена | `productText`: `adTitle` + ` · value currency` при наличии цены |
| C9 | Превью последнего сообщения (до 2 строк) | `previewText` из `dto.lastMessagePreview`; может быть пустой строкой |
| C10 | Заголовок объявления fallback | `fallbackAdTitle` из copy при отсутствии title в DTO |

### D. Модалка фильтра (`SearchableListModal`, filter)

| ID | Состояние |
|----|-----------|
| D1 | Закрыта / открыта | `filterVisible` |
| D2 | Режим single-select, поиск в модалке **выключен** | `searchEnabled={false}` |
| D3 | Четыре опции: все / непрочитанные / важные / архив | `filterItems` |
| D4 | Текущий фильтр предвыбран | `selectedIds={[filter]}` |

### E. Модалка поиска по чатам (`SearchableListModal`, search)

| ID | Состояние | Условие |
|----|-----------|---------|
| E1 | Закрыта / открыта | `searchVisible` |
| E2 | Поле поиска активно, строка **пустая** | `searchQuery === ''` — в списке только чаты как пункты |
| E3 | Строка поиска **не пустая** | Первый пункт — «Очистить поиск» (`id: '__clear__'`) + остальные |
| E4 | **Загрузка** в модалке | `loading={chatsQuery.isFetching && !chatsQuery.isError}` |
| E5 | **Ошибка загрузки списка чатов** | `chatsQuery.isError` → `errorText` = «Не удалось загрузить чаты» |
| E6 | Submit выбора → переход в `ChatDialog` | `onSubmitSearchSelection` |

### F. Данные и запрос (Connected, влияние на хаб)

| ID | Состояние | Поведение на хабе |
|----|-----------|-------------------|
| F1 | Первая загрузка / refetch | Список = `data ?? []` — возможен **пустой экран без спиннера** до прихода данных |
| F2 | Ошибка `getChats` | На хабе **нет** явного error UI; список пустой или устаревший кэш RQ |
| F3 | Успех, данные есть | Строки по `filter` + `searchQuery` |
| F4 | Смена фильтра | Новый `queryKey`, перезапрос |
| F5 | `searchQuery` меняется из модалки | Уходит в API и в `queryKey` — список на хабе фильтруется сервером/client contract API |

### G. Опционально: realtime (`EXPO_PUBLIC_SATIB_CHAT_REALTIME=1`)

| ID | Состояние |
|----|-----------|
| G1 | Socket подключён в фоне | Инвалидация React Query; **отдельного визуального состояния «live» на хабе нет** |

## Gap-лист (продукт / UX vs текущий код)

1. **Нет `ListEmptyComponent`** при нуле чатов — пользователь видит только карточку поддержки и пустоту (как на референс-скриншоте).
2. **Нет индикатора загрузки/скелетона** на основном списке при `isPending` / первом fetch.
3. **Ошибка списка** surfaced в UI в основном через **модалку поиска** (`errorText`), а не на хабе — если пользователь не открывает поиск, ошибка может быть неочевидна.
4. **Unread badge** в строке — бинарный (`1` или нет), не число непрочитанных из API (если бэкенд отдаёт count > 1, UI всё равно покажет `1`).

## Recommendation (повтор)

Использовать **Option 3**: эту матрицу как чеклист для **RNTL** (`Chats.connected.test`, view-тесты), **Maestro** (фильтр, поиск, переход в диалог) и при планировании UX-доработок хаба (empty/loading/error).

## Impact on RFC / ADR

- Feeds into RFC: при обновлении `memory-bank/rfc/rfc-satib-chats-ux-sync-epic-2026-04-04.md` (или successor) — секция **Screen states / Test matrix** для хаба «Мои сообщения».
- Creates/updates ADR: **NO** (документ-инвентаризация).
- Contradicts existing ADR: **NO**.

## References

- `satib/screens/Chats/Chats.connected.tsx`
- `satib/screens/Chats/Chats.screen.tsx`
- `satib/screens/Chats/Chats.types.ts`
- `satib/screens/Chats/domain/chatListVmMapper.ts`
- `satib/screens/Chats/components/ChatListItem.tsx`
- `satib/screens/Chats/components/ChatSupportCard.tsx`
- `satib/components/Molecules/ChatListRowMetaRight/ChatListRowMetaRight.tsx`
- `satib/screens/Chats/__tests__/Chats.connected.test.tsx`
- `memory-bank/creative/rnd-satib-chats-ux-sync-epic-2026-04-04.md`
