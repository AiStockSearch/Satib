# RFC: Уведомления — глобальное состояние, пуш, EventBus и UX (модалки / авторизация / восстановление)

**Task ID:** `notifications-global-state-push-ux-2026-04-03`  
**Date created:** 2026-04-03  
**Last synced:** 2026-04-03 (`/sync_rfc`)  
**Status:** `draft` (ожидается явный аппрув перед `/build`)  
**Complexity:** Level 3 (эпик: core + API + UX; несколько фаз)  
**Phase:** RFC синхронизирован с `memory-bank/tasks.md` — микротаски **A1–C4** в Active Tasks.  
**Owner:** mobile (satib)  
**Last updated:** 2026-04-03 (`/sync_rfc`)  
**Связанные документы:**  
- `memory-bank/rfc/rfc-notifications-backend-integration-2026-03-25.md` (feed, unread-count, invalidate)  
- `memory-bank/rfc/rfc-core-infra-event-bus.md`  
- ADR локальных toggles: `memory-bank/decisions/adr-20260326-notifications-settings-local-toggle-storage.md`

---

## Business Requirements

**Источник:** `/step1_business`, 2026-04-03.  
**Связь с backlog:** отдельная задача `notifications-settings-api` (GET/PATCH `/notification/settings`) не отменяет этот эпик — каналы настроек и **inbox/push** разные срезы notification-service.

### Ценность

- Пользователь **не пропускает** важные события: актуальный счётчик, лента и (в целевом виде) быстрый доступ с главного экрана.
- Продукт **снижает трение**: после входа восстанавливается контекст последнего уведомления без ручного поиска.
- Поддерживаем **доверие и compliance**: нет утечки приватного текста уведомлений до авторизации.

### Пользовательские сценарии (бизнес)

1. **Авторизованный пользователь** получает пуш → счётчик и/или лента обновляются; может открыть inbox и отметить прочитанным/скрыть.
2. **С главного экрана** может увидеть призыв «перейти к уведомлению» (целевой UX) и попасть в inbox или к элементу.
3. **Неавторизованный** получает пуш → **не** видит персонализированный текст в приложении до входа; после успешного входа может увидеть отложенный сценарий (intent).
4. **Перезапуск приложения** → состояние непрочитанных согласуется с сервером; локальная очередь id (если есть) только помогает UX, не заменяет бэкенд.

### Нефункциональные требования (NFR)

| Область | Требование |
|---------|------------|
| **Приватность** | Не показывать содержимое уведомления неавторизованному пользователю; минимизировать PII в логах (redaction). |
| **Согласованность** | Сервер — финальный арбитр для read/dismiss и счётчика; локальные оптимизации с ограниченным временем жизни. |
| **Производительность** | Избегать лишних параллельных запросов при invalidate; допускается debounce/ guard (как на Home). |
| **Сопровождаемость** | Слойная архитектура + один фасад; тест-кейсы из § матрицы не выкидывать при рефакторинге. |
| **Доступность** | Модалки/переходы не блокируют критичные flow без явного закрытия (уточняется в UX). |

### Неизвестности (частично закрыты в `/step3_data`)

- **Поля пуша** — см. § Data Contracts → «Мост Expo»; финальный контракт — **backend-handoff** (обязательные ключи в `data`).
- **batch/sync по id** — по умолчанию **не нужен**, если достаточно `GET /notification/feed` + `unread-count` + инвалидация; отдельный endpoint — только при требовании продукт/бэк.
- Политика для **гостя** и **MVP UI** — остаются продуктовыми (§ вопросы ниже).

### Вопросы к продукту (не более двух)

1. **MVP:** в первой поставке делаем только **надёжную синхронизацию** (фасад + RQ + invalidate + auth gate без карусели), или сразу **модалку на Home** с «перейти к сообщению» и **pending intent после логина**?
2. **Карусель «следующее»** по нескольким непрочитанным из локальной очереди — это **must-have первой версии** или откладываем до тех пор, пока не будет стабильного пуш-payload и метрик?

---

## Summary

Зафиксировать целевую модель: как **пуш**, **серверный счётчик**, **локальный кэш/React Query** и **EventBus** согласуются без лишних запросов и без рассинхрона; как вести себя при **неавторизованном** пользователе; как **восстанавливать** очередь непрочитанных после перезапуска и **дырах** в доставке; какие **тест-кейсы** обязательны, чтобы не «забыть» сценарии при реализации.

Текущая база в коде (as-is, не выдумывать):

- `PushRouter` при `type === 'notification'` эмитит **`notifications:invalidate`** (`satib/core/push/PushRouter.ts`).
- `Home.connected` на `notifications:invalidate` делает **`invalidateQueries(notificationUnreadCountQueryKey)`** с защитой от повторного refetch, если запрос уже в полёте.
- `Notifications.connected` на тот же ивент инвалидирует feed через `getNotificationsInvalidateHandler`.
- Отдельно: **`uiEventBus`** для UI-событий (например `notifications:settings:category_toggles_changed`).

Этот RFC **расширяет** требования к будущему слою: опциональная **оптимистичная** подстройка счётчика/ленты без дозапроса, **отложенная модалка** после логина, **персистентная очередь** id для «карусели» и сверки с бэком.

**Принцип реализации:** это **слойная (layered) архитектура** с **глобальным видом** на подсистему уведомлений: снаружи один узкий публичный API (фасад/hooks для экранов), внутри — чёткое разделение ответственности и зависимостей **только внутрь** (к presentation и «composition» не протаскивать HTTP и сырые DTO).

---

## Scope & Impact Analysis

**Источник:** `/step2_scan`, 2026-04-03.

### As-is (инвентаризация)

| Зона | Файлы / модули | Наблюдение |
|------|----------------|------------|
| Expo → приложение | `satib/core/notifications/PushNotificationsRuntime.tsx`, `pushNotifications.ts`, `utils/notificationsBootstrap.ts` | Регистрация foreground handler (баннеры). **Push token** регистрируется на бэк **только при `isSignedIn`**. Слушатель **tap** (`onNotificationResponse`): извлекает `actionUrl`/`url`/`deeplink` из data → `Linking.openURL`. **Нет** `onNotificationReceived` → **нет** эмита в шину при доставке в foreground. |
| Ядро + маршрут пуша | `satib/core/application/createAppCoreRuntime.ts`, `satib/core/push/PushRouter.ts` | На `push:received` вызывается `PushRouter.route`; ветка `notification` эмитит **`notifications:invalidate`**. Покрыто `PushRouter.test.ts`. |
| Шина событий | `satib/core/events/events.types.ts`, `AppCoreProvider.tsx` | `push:received`, `notifications:invalidate` типизированы; `useEventBusListener` жрёт **тот же** `eventBus`, что передан в `AppCoreProvider`. |
| Порядок провайдеров | `satib/wrapper/AppWrapper.tsx` | `eventBus` создаётся в `AppWrapper` и передаётся в `AppCoreProvider`. **`PushNotificationsRuntime` рендерится до `AppCoreProvider` и не получает `eventBus` пропом** — снаружи нет общего контекста EventBus для Expo listeners. |
| Home | `satib/screens/Home/Home.connected.tsx` | `useNotificationUnreadCountQuery`, `useEventBusListener('notifications:invalidate')` + guard по `getQueryState` (`fetching`). |
| Inbox | `satib/screens/Notifications/Notifications.connected.tsx`, `hooks/notificationsInvalidate.ts` | Инвалидация feed + unread через явные ключи, согласованные с `useNotificationFeedQuery` / `useNotificationUnreadCountQuery`. |
| API слой | `satib/api/notification/*` | Feed, unread, read/dismiss/read-all, push-token. Эндпоинты **settings** — вне этого скана (отдельная задача). |
| Локальные настройки категорий | `satib/screens/NotificationsSettings/*`, `uiEventBus` | Канал `notifications:settings:category_toggles_changed`; **не** путать с `notifications:invalidate`. |

### Критичные пробелы и риски поломки

1. **`push:received` в рантайме:** в коде **не найден** продакшен-emiter `eventBus.emit('push:received', …)` из Expo (только тесты и документация RFC/ADR). Следствие: цепочка **пуш → PushRouter → notifications:invalidate → обновление счётчика** может **не выполняться** автоматически при полученном уведомлении, пока не добавлен **мост** (нормализация payload → `push:received`) и доступ к **тому же** экземпляру `EventBus`.
2. **Разрыв провайдеров:** `PushNotificationsRuntime` вне `AppCoreProvider` — для моста нужен либо **проп `eventBus`** с `AppWrapper`, либо **лёгкий `EventBusContext`** выше `PushNotificationsRuntime`, либо перемещение runtime внутрь дерева, где уже есть доступ к шине (без циклов).
3. **Тесты vs прод:** `Home.connected.test.tsx` мокает `notificationUnreadCountQueryKey` как `['notifications','unread-count']` — **намеренно** для изоляции, но при копировании ключей в новый код легко **рассинхронить** с каноном `['notification','unreadCount']` из `useNotificationUnreadCountQuery.ts` / `notificationsInvalidate.ts`.
4. **Счётчик только на Home:** другие экраны с «колокольчиком» (напр. `Chats.screen` — иконка bell) **не** подключены к `useNotificationUnreadCountQuery`; при продуктовом требовании «везде актуальный badge» — второй точечный impact.
5. **`disableCoreProvider`:** при `true` дерево без `AppCoreProvider`, но `PushNotificationsRuntime` всё равно монтируется — слушатели EventBus для invalidate **не живут**; для Cosmos/тестов это осознанно, но глобальный фасад должен учитывать режим без core.

### Переиспользуемые модули (не дублировать)

- `getNotificationsInvalidateHandler` + ключи query — единая точка инвалидации feed/unread.
- `PushRouter` — расширять типы/meta, а не плодить второй роутер.
- `notificationUnreadCountQueryKey` / `notificationFeedQueryKey` — импорт из `@/api/notification`, не дублировать строковые ключи в фасаде.
- `useEventBusListener` — подписка на экранах; глобальные реакции на пуш лучше **одна** в composition-слое фасада, чтобы не умножать подписки.

### Конфликты / техдолг, всплывшие при скане

- Реализовать **Bridge:** Expo notification received / response → нормализованный `push:received` + тот же `EventBus`.
- Спроектировать **фасад** (`features/notifications` или `core/notifications/facade`) без нарушения правила «нет deep-import экранов в core internals».
- Intent queue + auth: точка входа **`AuthProvider` / post-login** и **logout** (`tokenManager` / `auth:unauthorized` уже чистит сессию) — нужно явное **обнуление** notification queries + persisted intent (список файлов уточнится в `/build`).

---

## Data Contracts & Data Flow

**Источник:** `/step3_data`, 2026-04-03.

### Серверные типы (уже в репозитории)

| Артефакт | Где | Назначение |
|----------|-----|------------|
| `NotificationDto`, `NotificationFeedResponseDto`, `UnreadCountDto`, `MutationResultDto` | `satib/api/notification/notification.types.ts` | Лента, счётчик, ответы read/dismiss/read-all |
| `notificationApi.*` | `satib/api/notification/notificationApi.ts` | HTTP через `createAuthenticatedAxiosClient` |
| **Settings inbox-каналов** (`GET/PATCH /notification/settings`) | *не в коде* | Отдельная задача `notifications-settings-api`; типы брать из OpenAPI, **не** путать с `NotificationSettingsDto` в `users.types.ts` (это users-service / `GET /me`) |

### Ключи React Query (канон — не дублировать строки)

| Query | `queryKey` (факт) | Файл |
|-------|-------------------|------|
| Unread count | `['notification', 'unreadCount']` | `useNotificationUnreadCountQuery.ts` |
| Feed (infinite) | `['notification', 'feed', { onlyUnread, limit }]` | `useNotificationFeedQuery.ts` |

Инвалидация из `getNotificationsInvalidateHandler` должна оставаться **в ногу** с этими ключами (уже так).

### Шина: `push:received` (`AppEventMap`)

Текущая форма (`satib/core/events/events.types.ts`):

```ts
'push:received': {
  type: 'chat_message' | 'notification' | 'search_update' | string;
  chatId: string;       // обязателен в типе
  eventId?: string;
  createdAt?: string;
  payload?: Record<string, unknown>;
};
```

**Замечание для моста:** ветка `PushRouter` для `type === 'notification'` **не использует** `chatId`, но тип требует строку. Рекомендация для эмиттера: передавать **`chatId: ''`** или согласованный sentinel **`'__global__'`** (зафиксировать одно значение в коде моста + комментарий). Расширение типа на `chatId?: string` возможно в отдельном ADR, если бэкенд откажется от фиктивного поля.

**Рекомендуемые ключи в `payload` для inbox-пуша** (согласовать с бэком; на клиенте читать опционально):

- `notificationId?: string` — для будущего `setQueryData` / deep link;
- `type` или `kind` — дублирование логического типа, если data отличается от корневого `type` в meta.

### Мост Expo → `push:received` (целевая функция нормализации)

Вход: `Notifications.Notification` / `NotificationResponse` + `content.data` (object).

Выход: `AppEventMap['push:received']` или `null`, если событие не для нашей логики.

Правила (черновик):

1. Определить `type` из `data.type` / `data.kind` / дефолт `'notification'` для продуктовых пушей.
2. Не класть в `payload` токены, email, телефон; в логах — только ключи и маски.
3. Для `type === 'notification'` после эмита достаточно **`notifications:invalidate`** (текущий `PushRouter`).

**Отдельно:** `onNotificationResponse` (тап) уже читает `actionUrl`/`url`/`deeplink` — это **навигация**, не замена `push:received` для счётчика.

### Локальное хранилище: intent / очередь id (целевая схема, не реализовано)

| Поле | Тип | Назначение |
|------|-----|------------|
| `schemaVersion` | `number` | Миграции схемы |
| `pendingNotificationIds` | `string[]` | Очередь для карусели (порядок FIFO/LIFO — решение domain) |
| `lastPushReceivedAt` | `string` (ISO) | Диагностика и reconciliation |
| `deferredModalAfterAuth` | `boolean` | Показать превью после login |

**Ключ хранилища:** вынести в константу (паттерн как `notificationsSettingsStorage` / `STORAGE_KEYS`), префикс например `@satib/notifications/intent.v1` — **не** смешивать с ключами категорий `notificationsSettings.*`.

**Чувствительные данные:** не персистить **title/body** из пуша для гостя; хранить максимум **id** и флаги. Текст превью — только после загрузки с API при `isSignedIn`.

### Потоки данных (кратко)

1. **Cold start / foreground:** `tokenManager` hydrate → при `isSignedIn` RQ может запросить unread + feed по месту использования; кэш живёт в `QueryClient`.
2. **Пуш доставлен (после моста):** `emit('push:received', meta)` → `PushRouter` → `notifications:invalidate` → подписчики инвалидируют unread/feed; Home guard от лишнего параллельного refetch.
3. **Мутации read/dismiss/read-all:** ответы с `unreadCount` могут обновить кэш счётчика (уже в мутациях — проверить при рефакторе фасада).
4. **Logout:** сброс session + `queryClient.removeQueries` / `invalidate` по префиксу `notification` + очистка локального intent (один хук/реактор, чтобы не размазать).

### Разделение доменов данных

| Источник | Данные |
|----------|--------|
| **notification-service** | Feed, unread-count, read/dismiss, push-token, (будущие) `GET/PATCH /notification/settings` |
| **users-service** | `NotificationSettingsDto` в профиле — **другой контракт**; синхронизация с экраном настроек только по явному продуктовому решению |

### Производительность и частота запросов

- `useNotificationUnreadCountQuery`: `staleTime: 30_000` — частые invalidate не должны штормить сеть, если добавить **debounce** на уровне моста (опционально, при спаме пушей).
- Feed: infinite query, курсор — не тянуть полный список для reconciliation; сверка очереди id — **O(n)** по длине очереди + lookup в загруженных страницах или отдельный GET по id, если появится endpoint.

### Остаётся на бэкенд-handoff

- Обязательный минимум полей в **FCM/APNs data** для типа inbox.
- Нужен ли **GET по одному `notificationId`** для модалки без полной ленты (если продукт требует).

---

## Цели и границы

### Goals

1. **Единая модель правды:** сервер (`GET /notification/unread-count`, `GET /notification/feed`) остаётся источником; локальное состояние — **кэш** (React Query) + при необходимости **очередь** непрочитанных id/версий.
2. **Пуш → UI:** минимум сетевых вызовов; при наличии payload в пуш — возможность обновить кэш через **`setQueryData`** / merge без полного refetch (см. риски).
3. **Экран входа:** при открытии ленты/хедера — отображение согласовано с кэшем; при необходимости фоновый refetch.
4. **Авторизация:** если пользователь не авторизован — не показывать модалку «последнее уведомление»; после успешного входа — **восстановить намерение** (pending modal / deep link).
5. **Восстановление и зазоры:** если из N пушей дошёл не весь набор — при следующем заходе **feed + unread-count** подтягивают правду; локально сохранённые id используются для UX (карусель «следующее»), но **read/dismiss** валидируются по бэку.

### Non-goals (в этом RFC)

- Полная спецификация UI-копирайта модалок (только поведение и состояния).
- Замена notification-service контрактами из другого сервиса.

---

## Риски: EventEmitter + «без дозапросов»

| Риск | Описание | Митигация |
|------|----------|-----------|
| **Рассинхрон счётчика** | Локально `+1` по пушу, а сервер уже иначе (прочитано с другого устройства, read-all) | Не доверять локальному счётчику долго: после `setQueryData` планировать **фоновый** `invalidate` или debounced refetch; на фокусе экрана — refetch |
| **Двойная инвалидация** | Пуш + открытие экрана одновременно → два refetch | Уже частично: guard `fetchStatus === 'fetching'` на Home; распространить паттерн |
| **Потеря данных** | Только EventBus без подписчиков (экран не смонтирован) | Критичные обновления — в **QueryClient** (глобальный кэш), а не только в локальном `useState` |
| **Гонки** | `invalidate` приходит во время мутации `markRead` | Serialise в UI или отмена устаревших обновлений; `onSettled` → invalidate |
| **Утечки уведомлений в неавторизованной зоне** | Показ модалки с текстом до токена | **Gate:** модалка и запросы счётчика/ленты только при `isSignedIn`; иначе — сохранить **intent** (id, payload hash) в защищённом/очищаемом хранилище |
| **Сложность отладки** | События без структуры логов | События с payload: `{ reason: 'push' \| 'foreground' \| 'manual' }`, redaction PII |
| **Раздувание EventMap** | Слишком много типов событий | Расширять `AppEventMap` осознанно; альтернатива — один `notifications:state` с payload union (см. ADR при реализации) |

**Вывод:** «Без дозапросов» допустимо как **оптимизация** (обновление из payload пуша + `setQueryData`), но **периодическая сверка с сервером** обязательна при lifecycle (foreground, focus экрана, pull-to-refresh).

---

## Слоистая архитектура и глобальный вид

Цель — не расползание логики по экранам, а **единая вертикаль «уведомления»** с глобально доступным, но **узким** входом.

### Уровни (сверху вниз — зависимости направлены вниз)

| Слой | Ответственность | Примеры в satib (целевое размещение) |
|------|-----------------|-------------------------------------|
| **Presentation** | View / connected: только props, колбэки, навигация; без знания URL и сырого axios | `Notifications.screen`, `Home.connected` получают уже готовый VM |
| **Composition / Application (flow)** | Сборка: auth gate, intent очереди, подписка на EventBus, вызов хуков RQ, маршрутизация модалки | отдельные hooks `useNotificationsShell` / `useNotificationInboxIntent` или модуль рядом с `core`/`features` |
| **Domain** | Правила без React: merge очереди с feed, reconciliation id, «можно ли показать превью» | чистые функции + типы VM (без импорта `@/api/...` из domain) |
| **Data** | API-клиент, DTO→domain маппинг, persistence ключей очереди | `satib/api/notification/*`, адаптеры хранилища для intent/очереди |

**Глобальный вид:** один **фасад** (например `satib/features/notifications` или расширение `core/notifications`): экспорт только публичных хуков и типов для VM; экраны **не** импортируют внутренности чужих слоёв (deep-import запрещён по playbook).

### Инфраструктура врезается через границы

- **EventBus / PushRouter** — триггеры на границе **Data → Composition**: доставляют сигнал «пересчитай / инвалидация», но не держат бизнес-правил.
- **React Query** — кэш в слое **Data + Composition**; domain получает уже нормализованные структуры или чистые входы для merge.
- **Локальная очередь / intent** — адаптер в **Data**; сценарии «после логина» — в **Composition**.

### Развёртка по потоку (стык с пушем и UI)

1. **Transport:** пуш → `PushRouter` (расширение payload: `notificationId` при наличии на бэке).
2. **Сигнал:** `notifications:invalidate` (+ при необходимости узкий `notifications:push_preview` для UI-карты без PII).
3. **Серверное состояние:** RQ — `unread-count`, feed (infinite).
4. **Локальная очередь (опционально):** персист `id`, `receivedAt`, флаги для карусели и reconciliation с GET feed.
5. **Модалка Home:** подписка на **intent store** + **VM с фасада**; без авторизации — только очередь intent, без показа приватного текста.

### DoD по слоям (кратко)

- Domain-модуль **без** `react`, **без** прямых вызовов API.
- Любой новый экран для уведомлений подключается через **тот же фасад**, а не дублирует `notificationApi`.
- Тесты: domain — table-driven; composition — RNTL + мок фасада; data — jest против мок-HTTP.

---

## Сценарии (для тест-кейсов и приёмки)

### A. Пуш и счётчик

- **A1.** Авторизован, приложение на переднем плане: приходит пуш `notification` → эмит `notifications:invalidate` → unread-count обновляется (refetch или merge).
- **A2.** То же, но запрос unread-count уже в полёте → второй invalidate не создаёт лишний параллельный запрос (guard).
- **A3.** (Целево) В пуш-пayload есть `notificationId`: без полного refetch обновляется кэш (если реализовано) → затем фоновая сверка.

### B. Экран «Уведомления»

- **B1.** Заход на экран с холодного кэша → загрузка feed, отображение секций.
- **B2.** Заход после пуша → лента согласована с сервером после invalidate/refetch.
- **B3.** Прокрутка, read, dismiss → мутации → optimistic или invalidate + список визуально «прочитан».

### C. Главный экран и модалка «перейти к сообщению»

- **C1.** На Home показывается превью/кнопка; тап ведёт на экран уведомлений / к конкретному id (когда появится маршрут).
- **C2.** Модалка не перекрывает критичную навигацию; закрытие не теряет данные в ленте.

### D. Авторизация

- **D1.** Не авторизован: пуш получен → **не** показываем модалку с персональным контентом; счётчик не запрашиваем (или public policy явно).
- **D2.** Пользователь авторизуется после пуша → из **pending intent** восстанавливается модалка с последним событием (или список «непрочитанных превью»).
- **D3.** Logout → очистка intent + инвалидация notification queries.

### E. Восстановление и «дыры» (15 из 16)

- **E1.** После перезапуска: восстановить из хранилища список id последних полученных пушей; сверить с GET feed — удалить несуществующие, добавить недостающие с сервера.
- **E2.** Карусель «next» в модалке: локально перебираем очередь; при каждом «прочитано» — отправка на сервер; если сервер 404 — убрать из очереди.
- **E3.** Состояние «прочитано» в списке совпадает с сервером после синхронизации.

---

## Матрица тест-кейсов (обязательный минимум)

| ID | Условие | Действие | Ожидание |
|----|---------|----------|----------|
| TC-A1 | Signed in, Home смонтирован | Emit `notifications:invalidate` | `unread-count` refetch или обновление кэша без дублирующего параллельного запроса при `fetching` |
| TC-A2 | RQ unread в `fetching` | Повторный invalidate | Нет второго запроса (guard) |
| TC-B1 | Signed in | Navigate Notifications | Feed query выполняется, секции отображаются |
| TC-B2 | После invalidate | Открыть Notifications | Данные актуальны |
| TC-D1 | Signed out | Push / intent | Нет модалки с приватным текстом; intent сохраняется опционально |
| TC-D2 | Signed out → login success | — | Pending intent открывает модалку (когда реализовано) |
| TC-E1 | Локальная очередь id ≠ сервер | Открыть feed | Сверка: лишние id удалены, новые подтянуты |

Юнит-тесты: `PushRouter`, `getNotificationsInvalidateHandler`, хуки unread-count (моки QueryClient).  
Интеграция: Home.connected (уже есть сценарий invalidate в тестах), расширить при появлении модалки/intent.

---

## Edge Cases, Race Conditions & Acceptance Criteria

**Источник:** `/step4_edge`, 2026-04-03.

### Граничные сценарии (продукт + клиент)

| ID | Ситуация | Ожидаемое поведение |
|----|-----------|---------------------|
| EC-01 | Пуш при **signed out** | Мост не показывает приватный текст; опционально только id в intent-store (§ Data); **не** дергать authenticated unread/feed до входа (или явная политика «silent»). |
| EC-02 | Пуш при **фоне / killed** → пользователь открывает приложение | После `isSignedIn` и появления навигации: либо refetch по focus, либо уже доставленный cold-handling из notification response (существующий `Linking` путь). |
| EC-03 | **`data` пустой / не объект** | Нормализатор моста возвращает `null` или `type: 'notification'` с пустым payload **без** throw; опционально один `invalidate` — решение в ADR (не спамить при каждом системном пуш). |
| EC-04 | **Спам пушей** за секунды | Debounce или collapse invalidate (например max 1 refetch/2s на unread) — проверить отсутствие ANR/лишней нагрузки. |
| EC-05 | **Офлайн** при invalidate | RQ retry (уже `retry: 1`); UI не «ломается»: счётчик показывает stale + при сети догоняет. |
| EC-06 | **401** на unread/feed | Цепочка refresh в `axiosClient`; при провале — `auth:unauthorized`; notification state не блокирует logout. |
| EC-07 | **read/dismiss** по id отсутствующему на сервере (404) | Элемент убрать из локальной очереди intent; лента обновить после refetch; не бесконечный retry. |
| EC-08 | **deep link / actionUrl** конфликтует с модалкой intent | Приоритет: безопасная деградация (один экран назначения); не двойное открытие одного и того же — зафиксировать в composition-слое. |
| EC-09 | **`disableCoreProvider`** (Cosmos/тесты) | Мост не падает при отсутствии `AppCoreProvider`; либо не монтировать мост, либо no-op — не RedBox в фикстурах. |
| EC-10 | **Смена аккаунта** (logout → login другой) | Сброс RQ notification-ключей + очистка intent; не показывать предыдущему пользователю чужие id. |

### Гонки и конкурентность

| ID | Ситуация | Митигация |
|----|-----------|-----------|
| RC-01 | `notifications:invalidate` во время **markRead** | После мутации `onSettled` → invalidate; либо serial queue на уровне фасада для «inbox mutations». |
| RC-02 | Двойной тап «прочитать» / dismiss | Идемпотентность API (как в RFC backend) + disable кнопки на время pending mutation. |
| RC-03 | Несколько подписчиков на **один** invalidate | Не плодить дублирующие подписки: централизовать global invalidate в фасаде или оставить текущую модель с явными ключами и guard на fetch. |
| RC-04 | **Hydrate intent** параллельно первому **feed** | Одна точка «reconciliation» после первого успешного feed (single-flight). |

### Наблюдаемость (без утечек)

- Логируемые поля: `event` (например `notification.bridge`, `notification.invalidate`), `reason` (`push` \| `foreground` \| `tap`), `hasNotificationId` (**boolean**), `type`, **не** title/body/token.
- Ошибки моста: `safeExecute` / try-catch с Crashlytics **без** сырого payload в attributes.

### Критерии приёмки (Definition of Done — эпик)

- [ ] Мост Expo → `push:received` / `notifications:invalidate` работает в **prod**-дереве с тем же `EventBus`, что `AppCoreProvider`.
- [ ] Все строковые **queryKey** для notification импортируются из `@/api/notification`, дубликатов в экранах нет.
- [ ] Матрица TC-A\*–TC-E\* + строки **TC-F\*** / **EC\*** ниже покрыты тестами или явно отложены в backlog с `discovered-by: step4_edge`.
- [ ] Logout очищает notification cache + локальный intent (когда intent реализован).
- [ ] Документ backend-handoff обновлён по полям пуша (см. § Открытые вопросы).

### Расширение матрицы тест-кейсов (edge)

| ID | Условие | Действие | Ожидание |
|----|---------|----------|----------|
| TC-F1 | Signed in + сеть отключена | Emit invalidate (или мок моста) | Нет crash; при восстановлении сети данные догоняются |
| TC-F2 | Мутация read в полёте + invalidate | Инвалид + complete mutation | Конечное состояние списка соответствует серверу после refetch |
| TC-F3 | `push:received` с `type: notification`, `payload` garbage | `PushRouter.route` | Не throw; либо invalidate, либо skip по правилу моста |
| TC-F4 | Logout | — | `notification` queries сброшены или не показывают данные прошлой сессии |

---

## Открытые вопросы (бэкенд / продукт — после `/step3_data`)

1. **Пуш data:** закрепить обязательные ключи для inbox (`notificationId`, `type`, …) — см. § Data Contracts.
2. **Один элемент без ленты:** нужен ли **`GET /notification/{id}`** (или эквивалент) для модалки превью.
3. **Гость:** только политика UX (см. § Business Requirements — вопросы к продукту).

---

## Implementation Plan (Execution Plan / Microtasks)

**Сгенерировано:** `/generate_rfc`, 2026-04-03.  
**Блокер на весь эпик:** явное **одобрение** этого плана стейкхолдерами (mobile lead + при необходимости продукт/бэк). До аппрува **продакшен-код по эпику не вливаем** (workflow VAN/RFC).

**Принцип разбиения:** **Phase A** закрывает критичный пробел § Scope (мост пуша → `push:received`). **Phase B** зависит от ответов в § Business Requirements (Q1/Q2) и § Открытые вопросы. **Phase C** — контракты, ADR, logout/hygiene.

### Мermaid — зависимости фаз

```mermaid
flowchart LR
  A1[A1 EventBus в runtime] --> A2[A2 Нормализатор payload]
  A2 --> A3[A3 onNotificationReceived]
  A3 --> A4[A4 Sentinel chatId]
  A3 --> A5[A5 Debounce опц.]
  A3 --> A6[A6 Тесты PushRouter/мост]
  A6 --> A7[A7 Интеграция smoke]
  A7 --> MVP[MVP: пуш обновляет счётчик]
  MVP --> B1[Phase B опционально]
  MVP --> C[Phase C контракты/ADR]
```

### Phase A — MVP (пуш → `push:received` → invalidate → RQ)

| ID | Задача | Файлы (ориентир) | DoD |
|----|--------|-------------------|-----|
| **A1** | Прокинуть **тот же** `EventBus`, что у `AppCoreProvider`, в компонент/хук push-runtime | `satib/wrapper/AppWrapper.tsx`, `satib/core/notifications/PushNotificationsRuntime.tsx` | Из `PushNotificationsRuntime` доступен `emit('push:received', …)` без второго инстанса `EventBus`. |
| **A2** | Чистая функция **`normalizeExpoPushToPushReceivedMeta`** (имя финализировать): вход `unknown` data + контекст платформы → `AppEventMap['push:received'] \| null` | `satib/core/notifications/` новый `expoPushNormalize.ts` (+ colocated `*.test.ts`) | Table-driven: пустой data, не-object, тип notification/chat, без throw; логи без PII. |
| **A3** | Подключить **`addNotificationListeners({ onNotificationReceived })`** (foreground delivery) → нормализация → `eventBus.emit` | `pushNotifications.ts` / `PushNotificationsRuntime.tsx` | При signed-in продуктовом пуш срабатывает цепочка до `notifications:invalidate` (ручной E2E или unit с мок EventBus). |
| **A4** | Зафиксировать **sentinel `chatId`** для не-chat пушей (`''` или `'__global__'`) в одном константном месте | рядом с A2 | Комментарий со ссылкой на § Data Contracts; не размножать магические строки. |
| **A5** | (Опционально) **Debounce/collapse** частых invalidate для unread | helper + использование в A3 или в подписчике | EC-04: нет заметного шторма запросов при спаме (порог задокументировать). |
| **A6** | Тесты: расширить **`PushRouter.test`**, покрыть нормализатор | `PushRouter.test.ts`, `expoPushNormalize.test.ts` | `pnpm test` таргетно зелёный. |
| **A7** | Smoke: «эмит `push:received` с тем же контрактом, что прод» → слушатель **`notifications:invalidate`** (уже есть на Home/Notifications) | при необходимости интеграция в `AppCoreProvider.reactors` или отдельный тест | Доказана сквозная доставка события. |

**Out of Phase A:** UI-модалка Home, карусель, persist intent — перенос в Phase B.

### Phase B — Продукт / post-MVP (после Q1/Q2 и стабильного payload)

| ID | Задача | Файлы (ориентир) | DoD |
|----|--------|-------------------|-----|
| **B1** | Адаптер **intent-store** (только id + метаданные, без body) + ключ storage | `satib/core/notifications/intentStorage.ts` или `features/notifications/data` | EC-01, EC-10; перезапуск не теряет очередь id без утечки PII. |
| **B2** | **Post-login** восстановление pending: композиция в `AuthContext` или отдельный `useNotificationAuthReconciliation` | `navigation/auth` / фасад | D2; не показывать контент до `isSignedIn`. |
| **B3** | **Home:** CTA/модалка «перейти к уведомлению» | `Home.connected`, организмы | C1–C2; навигация в `Notifications` (+ опц. param id при расширении `RootStackParamList`). |
| **B4** | **Карусель «next»** + domain reconciliation | `features/notifications/domain/*` | E2, TC-E1; 404 вычищает очередь. |

### Phase C — Контракты, гигиена, наблюдаемость

| ID | Задача | DoD |
|----|--------|-----|
| **C1** | Документ **backend-handoff**: таблица полей FCM/APNs `data` | Закрыть backlog `step3_data`; согласовано с бэком. |
| **C2** | **ADR:** мост пуша (prop vs `EventBusContext`); опционально `chatId?: string` в `AppEventMap` | `memory-bank/decisions/adr-YYYYMMDD-notifications-expo-push-bridge.md`. |
| **C3** | **Logout / смена сессии:** `queryClient.removeQueries` по префиксу `notification` + очистка intent | TC-F4; DoD § Edge Cases. |
| **C4** | Логи моста: структура из § Edge «Наблюдаемость» | Нет title/body/token в attrs/log fields. |

### Отдельные эпики (не смешивать в одном PR без декомпозиции)

| Эпик | Связь |
|------|--------|
| **`notifications-settings-api`** | `GET/PATCH /notification/settings` — каналы email/sms/inApp; см. `tasks.md` active task. |
| **Badge на Chats** | Только при отдельном продуктовом запросе (§ Scope). |

### Рекомендация по `/sync_rfc`

**Выполнено:** 2026-04-03 — микротаски **Phase A–C** перенесены в `memory-bank/tasks.md` → секция **Active Tasks** для `notifications-global-state-push-ux-2026-04-03`. Дублирующая backlog-строка про bridge (`step2_scan`) закрыта как свёрнутая в Phase A.

---

## Architecture Decisions (ссылки; ADR при `/build`)

| Решение | Статус | Артефакт |
|---------|--------|----------|
| Expo → `push:received` через один `EventBus` (prop vs context) | Pending | `memory-bank/decisions/adr-YYYYMMDD-notifications-expo-push-bridge.md` (см. Phase **C2**) |
| `chatId` optional vs sentinel для non-chat пушей | Pending | тот же ADR или amend `events.types` |
| Intent persistence только по id (без body) | Pending | ADR после Phase B |

Существующие связи: **ADR-20260318-pushrouter-mock-serialization** (`push:received` JSON-safe), **RFC core-infra-event-bus**.

---

## R&D / смежные RFC

- `memory-bank/rfc/rfc-notifications-backend-integration-2026-03-25.md` — feed, unread, инвалидация.
- `memory-bank/rfc/rfc-core-infra-event-bus.md` — EventBus.
- `memory-bank/decisions/adr-20260326-notifications-settings-local-toggle-storage.md` — только гранулярные toggles настроек, не inbox.

---

## Coverage Checklist (`/sync_rfc`)

- [x] **step1_business** — отражено в § Business Requirements  
- [x] **step2_scan** — § Scope & Impact; backlog bridge → Active Phase A  
- [x] **step3_data** — § Data Contracts & Data Flow  
- [x] **step4_edge** — § Edge Cases & Acceptance Criteria  
- [x] **generate_rfc** — § Implementation Plan (Phase A/B/C)  
- [x] **microtasks** — дублированы в `memory-bank/tasks.md` Active Tasks (чекбоксы A1–C4)  
- [ ] **stakeholder approval** — перед мержем кода  
- [ ] **ADR после реализации** — Phase C2  

---

## Связь с реализацией

- Этот документ — **единый источник правды** для эпика `notifications-global-state-push-ux-2026-04-03`.  
- **До аппрува:** правки только в RFC / микротасках, без изменения продакшен-кода satib по сути эпика.  
- **После реализации:** **ADR** (мост, фасад, опционально `chatId`), **reflection**, **archive** по playbook; не править `memory-bank/archive/**` ретроспективно.  
- Пересечение с **`notifications-settings-api`**: разные PR или жёсткое разделение коммитов по файлам.
