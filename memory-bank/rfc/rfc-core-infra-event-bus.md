# RFC: Core infra — MMKV, EventBus, Logger, Storage adapters, Contexts

**Task ID**: `core-infra-event-bus`  
**Phase**: IDEA → PLAN → RESULT  
**Last updated**: 2026-03-18

## Summary

Цель RFC — зафиксировать core-инфраструктуру: типизированный `EventBus`, `Logger`, адаптеры хранилищ (MMKV/Async/SecureStore) и единую state-machine `DataStore` + React-провайдеры для settings/chat/notifications/search/famous. Это основа для маршрутизации push/web-socket событий и детерминированного обновления контекстов.

---

## Business Requirements

- Иметь единую точку обработки событий (push и ws) через типизированный `EventBus`.
- Обновлять React-обёртку приложения через единую state-machine `DataStore` (deterministic update).
- Кэшировать несекретные данные быстро и предсказуемо через MMKV/SyncStorage, секреты — через SecureStore/TokenManager.
- Обеспечить observability через единый `Logger` и обязательный try/catch.

## Scope & Impact Analysis

Создаём core layer (в `satib/core/...`):
- `Logger`, `EventBus`
- storage adapters: `SyncStorage` (MMKV) + опционально Async/Secure
- `DataStore` state-machine + persistence controller
- `AppCoreProvider` + React Context providers (Settings/Chat/Notifications/Search/Famous)
- `PushRouter` и `WebSocketManager` (MVP skeleton)

## Data Contracts & Types

- EventBus events (черновой contract, payload без секретов):
  - `push:received` (meta)
  - domain events: `chat:message_received`, `settings:invalidate`, `notifications:invalidate`, `search:invalidate`
  - auth integration: `auth:unauthorized`
- SyncStorage:
  - get/set string/boolean/json
  - TTL для JSON: expiresAt + invalidation (policy TBD)
- DataStore:
  - `getSnapshot()`, `subscribe()`, `dispatch(action)`, `hydrate()`

## Edge Cases & Acceptance Criteria

- Push/web-socket события приводят к корректным dispatch в DataStore.
- React providers unsubscribe при размонтировании.
- TTL JSON не вызывает лавину side-effects (только invalidate).

## User Flows & Diagrams

См. в RFC блок `Event routing (push → domain)` и описание state-machine + React providers.

## Architecture Decisions

- Custom `DataStore` + pure reducer (см. Step 3).
- React subscription через `useSyncExternalStore` (см. Step 3).
- Persist через injected controller (см. Step 3).
- EventBus без внешних зависимостей (см. Step 3).
- Fix пул ws-соединений 3–4 (см. Step 3).
- ADR: `memory-bank/decisions/adr-20260318-core-infra-datastore-eventbus.md`
- ADR: `memory-bank/decisions/adr-20260318-famous-payload-model.md`
- ADR: `memory-bank/decisions/adr-20260318-pushrouter-mock-serialization.md`

## R&D References

none

## Execution Plan (Microtasks)

- M1. Logger (redaction + safeExecute)
- M2. EventBus (typed emitter + once)
- M3. SyncStorage/MMKV adapter + TTL JSON
- M4. DataStore state-machine + persistence controller
- M5. AppCoreProvider + hooks + React providers slices
- M6. FamousContext + reducer/actions + persist->MMKV
- M7. PushRouter integration (EventBus -> DataStore dispatch)
- M8. WebSocketManager skeleton (ws -> EventBus -> DataStore)

## Open Questions

- Refresh endpoint/контракт (TokenManager) будет уточнён позже (в отдельном ADR под backend contract).
- `Search` (`famous.searchQueries`): пока без hard cap; дедуп/сортировка уточняются, удаление пользователем не предусмотрено.
- `Paymos`: лимит зафиксирован \(MAX\_PAYMOS = 150\).
- `PushRouter`: общий формат payload позже, но MVP stub контракт зафиксирован (JSON-safe meta + `chatId`).

## Coverage Checklist

- step1_business: done
- step2_scan/architecture: done (Step 2)
- step3 decisions: done (Step 3)
- step4 plan: done (Step 4)

---

## Step 1 — Business requirements

### Problem statement (business)

Нужно иметь централизованный механизм обработки событий (в первую очередь push), чтобы:

- пользовательские “контексты” (settings/chat/notifications/search) обновлялись своевременно,
- кеширование было быстрым и устойчивым,
- при этом секреты никогда не попадали в незащищённые стораже и логи.

### Goals (business)

- Единая точка входа событий: push обрабатывается в одном месте.
- Быстрое обновление UX: доменные срезы реагируют на push без ожидания полного refetch.
- Управляемое кеширование: синхронный кэш для несекретных данных + асинхронные флаги при необходимости.
- Наблюдаемость: единый логгер для отладки проблем и диагностики.

### User stories

- Как пользователь, я получаю изменения в чатах/уведомлениях практически сразу после push.
- Как разработчик/поддержка, мы можем понять причины force-logout/инвалидизаций по логам, не рискуя утечкой секретов.

### Functional requirements (MVP)

- Есть один типизированный `EventBus`, который маршрутизирует события в нужные доменные контексты.
- Есть `Logger` с политикой redaction (не логируем токены и секреты).
- Есть `SyncStorage` (MMKV adapter) для несекретных данных (и TTL для JSON по необходимости).
- PushRouter переводит raw push payload в доменные события (chat/settings/notifications/search).
- Все подписки на события имеют корректный cleanup (unsubscription).

### Acceptance criteria

- Push для chat инициирует обновление slice в `DataStore` (state-machine) и затем обновляет `ChatContext` через подписку, без прямых зависимостей UI от push провайдера.
- При refresh-fail/unauthorized сессия корректно завершается через event `auth:unauthorized`.
- Нет “подвисших” обработчиков: при размонтировании React providers unsubscribe вызывается.

---

## Step 2 — Technical approach (architecture)

### Target structure (satib)

Предлагаемая структура (без Expo Router, только RN Navigation):

- `satib/core/logger/Logger.ts` (+ `ConsoleLogger.ts`)
- `satib/core/events/EventBus.ts` (+ `events.types.ts`)
- `satib/core/storage/SyncStorage.ts` (MMKV adapter)
- `satib/core/storage/AsyncStorageAdapter.ts` (опционально)
- `satib/core/storage/SecureStorageAdapter.ts` (обёртка над `expo-secure-store`)
- `satib/core/datastore/DataStore.ts` (state-machine + subscribe/dispatch)
- `satib/core/datastore/reducer.ts` (pure reducer)
- `satib/core/datastore/actions.ts` (action creators)
- `satib/core/react/AppCoreProvider.tsx` (инициализация runtime + провайдеры)
- `satib/core/react/contexts/*` (Settings/Chat/Notifications/Search/Famous)
- `satib/core/push/PushRouter.ts` (raw push -> domain events)
- `satib/core/ws/WebSocketManager.ts` (пул соединений, ws -> EventBus)

### Runtime graph (кто кого создаёт)

- `AppCoreProvider` создаёт runtime инстансы:
  - `logger`
  - `eventBus`
  - `syncStorage` (MMKV)
  - `secureStorage` (SecureStore)
  - `dataStore` (hydrate из syncStorage)
  - `pushRouter`, `webSocketManager`
- Затем поднимает React Contexts, которые подписываются на `dataStore`.

### Data model (State slices)

Минимальный `State` (скелет):

- `settings: { ... }`
- `chat: { unreadCountByChatId: Record<string, number>; lastMessageIdByChatId: Record<string,string> }`
- `notifications: { badgeCount: number }`
- `famous: { paymos: PaymosItem[]; searchQueries: string[]; pinnedPaymosIds: string[] }`

### Actions (пример)

- `settings/merge(payload)`
- `chat/messageReceived({ chatId, messageId })`
- `notifications/setBadgeCount(n)`
- `famous/addSearchQuery(query)`
- `famous/togglePinnedPaymosId(paymosId)`

### Persistence policy

Persist не “пишет весь state всегда”.

- `famous` — MMKV (sync) и лимит для `paymos` (MAX_PAYMOS=150), searchQueries без user-delete
- `famous.searchQueries` — MMKV (sync)
- `settings` — MMKV или AsyncStorage (по объёму/частоте; MVP: MMKV)
- `chat/notifications` — MMKV (derived counters/ids)
- `secureStorage` — только секреты (TokenManager)

### React Context contracts

Каждый контекст отдаёт:

- `state` (slice)
- `actions` (методы, которые внутри вызывают `dataStore.dispatch`)

Provider обеспечивает:

- подписку на `dataStore.subscribe`
- `useMemo` на `state/actions`
- cleanup (unsubscribe)

### Reactors (EventBus -> DataStore)

В `AppCoreProvider` подключаются реакторы:

- `eventBus.on('chat:message_received', payload => dispatch(chat/messageReceived(payload)))`
- `eventBus.on('settings:invalidate', payload => dispatch(settings/invalidate(payload)))` (MVP может быть noop)
- `eventBus.on('auth:unauthorized', () => dispatch(auth/forceLogout))` (интеграция с AuthProvider)
- `eventBus.on('push:received', meta => pushRouter.route(meta))`
- `webSocketManager` эмитит доменные события в `eventBus` (ws -> domain)

### Open questions (carry to Step 3/4)

- По `Search` (searchQueries): пока нет hard cap, уточним дедуп/сортировку (MVP допускает дедуп по exact match, без user-delete).
- “Помеченные списки” трактуем в MVP как `pinnedPaymosIds` (пины элементов Paymos).
- Политика при ошибке persist (лог + continue vs rollback).
- Схемы push/ws payload и правила маршрутизации: MVP теперь имеет JSON-safe stub payload с `chatId` (остальные поля уточняются позже).

---

## Step 3 — Trade-offs & decisions (выбор архитектуры)

### 1) Где держим state-machine

Варианты:

- A) `Redux/RTK` (не используется в текущем проекте)
- B) `Zustand/other` (добавление абстракций поверх RN)
- C) Custom `DataStore` + pure reducer (рекомендуется)

Решение: **C** — чистый `DataStore` (subscribe/dispatch/hydrate) + pure reducer.

Причины:

- нет текущей зависимости на Redux/Zustand,
- удобно сделать state-machine полностью независимой от React,
- проще тестировать (reduce + event routing).

### 2) Как подписываем React на DataStore

Варианты:

- A) отдельные Context для каждого slice + `useEffect` subscription
- B) один Context с selector’ами + `useSyncExternalStore` (рекомендуется)

Решение: **B** для производительности и уменьшения лишних ререндеров.

### 3) Где/как делаем persistence после `dispatch`

Варианты:

- A) Persist внутри DataStore после каждого dispatch (проще, но смешивает домен/IO)
- B) Persist через injected `PersistenceController` (рекомендуется)
- C) Persist только “снаружи” в провайдерах (увеличивает связанность)

Решение: **B** — DataStore остаётся тестируемым, а IO изолировано.

### 4) MMKV vs AsyncStorage vs SecureStore

Решение (MVP):

- `famous/search` — **MMKV** (быстро, маленькие структуры)
- редкие “большие” несекретные данные — **AsyncStorage** (опционально)
- секреты (токены) — **SecureStore**

Правило: **никогда** не кладём access/refresh/userName/userId в MMKV/AsyncStorage.

### 5) EventBus implementation

Варианты:

- A) Node/EventEmitter (может быть недоступно/нежелательно в RN)
- B) минимальный кастомный emitter (Map<event, Set<handler>>)

Решение: **B** — маленький типизированный EventBus, без внешних зависимостей.

### 6) Push и WebSocketManager в одном контуре

Варианты:

- A) разные buses для push/ws
- B) единый `EventBus` + отдельные `PushRouter/WebSocketManager`, которые превращают вход в domain events (рекомендуется)

Решение: **B** — одна точка маршрутизации в DataStore.

### 7) Пул web-socket соединений

Варианты:

- A) динамически по активным экранам
- B) фиксированный пул 3–4 соединения и переключение каналов

Решение (MVP): **B** — меньше хаоса в lifecycle и проще гарантировать cleanup.

---

## Step 4 — Execution plan (what we build next)

### Plan steps

1) **Core runtime scaffolding**
   - `Logger` (console adapter + redaction policy)
   - `EventBus` (typed emitter)
   - `SyncStorage` (MMKV adapter) + optional `AsyncStorageAdapter`
   - `DataStore` (state-machine) + pure reducer + hydration из storage

2) **React integration layer**
   - `AppCoreProvider` (создаёт runtime инстансы и поднимает React Contexts)
   - Hooks для подписки/dispatch:
     - `useAppCore()` / `useEventBusListener()` / `useDataStoreSelector()`
   - Поднять базовый набор контекстов: settings/chat/notifications/search/famous

3) **Famous slice**
   - Определить state-поля `famous` (paymos + searchQueries + pinnedPaymosIds)
   - Реализовать actions: добавить/дедуп/лимиты и toggle pinned
   - Реализовать persistence: reducer -> MMKV (sync) после изменений

4) **External event ingestion**
   - `PushRouter` (push meta -> domain events)
   - Подключить маршрутизацию в `AppCoreProvider` реакторами (EventBus -> DataStore dispatch)

5) **Sockets (MVP заготовка)**
   - `WebSocketManager` с пулом 3–4 соединений и переключением каналов
   - Подтянуть ws events в `EventBus` (domain events -> DataStore)

### Success criteria (Definition of Done)

- `DataStore`:
  - hydrate из storage,
  - subscribe/unsubscribe без утечек,
  - pure reducer покрывает actions для `famous`.
- `FamousContext` обновляет UI при `dispatch` и сохраняет в MMKV.
- Push/web-socket events (заглушки) приводят к правильным domain events и dispatch в DataStore.
- Во всех внешних async handlers есть try/catch через общий `Logger`.

---

## Problem / Goal

Нужен базовый инфраструктурный слой, который позволит:

- централизованно принимать события (включая push) в **одну точку** и маршрутизировать их в нужные “контексты” (settings/chat/notifications/search),
- хранить **несекретные** кэшируемые данные синхронно (MMKV) и/или асинхронно (AsyncStorage),
- хранить **секреты** только в Secure Store (access/refresh token, userId/userName и т.п. — НЕ в AsyncStorage/MMKV),
- иметь единый “встраиваемый” `Logger`, чтобы любой сервис/контекст мог логировать без привязки к UI,
- иметь предсказуемую модель background refresh токена (через события/таймауты) без циклов/утечек.

---

## Non-goals

- Полная реализация push провайдера (APNs/FCM) и OS background tasks (это отдельный слой/эпик).
- Полный RTK Query слой (пока делаем transport-agnostic core; интеграция позже).
- Хранение PII/секретов в синхронных/асинхронных сторах (запрещено).

---

## Core principles

- **Single EventBus**: один инстанс, типизированные события, контракты.
- **Separation**:
  - `SecureStore` — только секреты.
  - `MMKV` — синхронные кэш-значения (несекретные).
  - `AsyncStorage` — несекретные “флаги/прошёл не прошёл”, если нужно (можно оставить на потом).
- **No UI knowledge**: core‑классы не знают о React, навигации, провайдерах.
- **Determinism**: событие → обработчики → обновление контекстов → персист, без скрытой магии.
- **No cycles**: обработчик события не должен бесконечно триггерить сам себя (особенно для refresh).

---

## Proposed modules (public contracts)

### 1) `Logger`

Минимальный контракт:

- `debug(event: string, fields?: Record<string, unknown>)`
- `info(event: string, fields?: Record<string, unknown>)`
- `warn(event: string, fields?: Record<string, unknown>)`
- `error(event: string, fields?: Record<string, unknown>)`

Реализация по умолчанию: console‑adapter с отключаемым debug.

### 2) `EventBus` (EventEmitter wrapper)

Типизированный bus:

- `emit(event, payload)`
- `on(event, handler) -> unsubscribe()`
- `once(event, handler) -> unsubscribe()`

События (черновой список):

- `auth:tokens_changed` (без значений токенов в payload)
- `auth:unauthorized` (reason)
- `push:received` (raw meta без секретов)
- `chat:message_received` (chatId, messageId, createdAt)
- `settings:invalidate` (keys?)
- `notifications:invalidate`
- `search:invalidate`

### 3) `SyncStorage` (MMKV adapter)

Контракт:

- `getString(key): string | undefined`
- `setString(key, value): void`
- `getBoolean(key): boolean | undefined`
- `setBoolean(key, value): void`
- `getJSON<T>(key): T | undefined` (с TTL опционально)
- `setJSON(key, value, options?: { ttlMs?: number }): void`
- `remove(key): void`

TTL: сохраняем `expiresAt` рядом (внутренний формат), чтобы по чтению можно было вернуть `undefined` и (опционально) emit `cache:expired`.

### 4) `TokenManager` (SecureStore)

Из RFC `token-management`, но добавляем интеграцию с EventBus:

- На `setTokens/clearTokens` → emit `auth:tokens_changed`
- На force-logout → emit `auth:unauthorized` (reason)
- Background refresh scheduling:
  - если есть `accessToken` с `exp` (JWT) → планируем событие `auth:refresh_needed` за \(exp - skew\)
  - планирование хранится **в памяти** (timeout) и сбрасывается при смене токенов.

Важно: **payload не содержит токены**.

---

## Contexts (React Context + state-machine)

Под “контекстом” вы имели в виду: единый `React Context/Provider`, который оборачивает приложение и отдаёт актуальные данные экранам.

При этом чтобы background/“неограниченные реакторы” (слушатели/обработчики событий) не зависели от React, внизу есть **единая state-machine (core DataStore)**, а React-слой — это только подписка и выдача slices.

### 1) Core DataStore (единая state-machine)

- `getSnapshot(): State`
- `subscribe(listener: (next: State) => void) -> unsubscribe()`
- `dispatch(action): void`
- `hydrate(): Promise<void>` (чтение из `SyncStorage`)
- `persistSnapshot(): void` (опционально, debounce/по ключевым событиям)

DataStore изменяется **только** через `dispatch(action)`, а `action` создаются из доменных событий EventBus.

### 2) React Context providers (обёртка приложения)

React providers:

- берут `snapshot` из `DataStore`,
- подписываются на изменения,
- отдают потребителям только нужные slices:
  - `SettingsContext`
  - `ChatContext`
  - `NotificationsContext`
  - `SearchContext`
  - `FamousContext` (история поиска + помеченные списки)

Приоритет: React layer не знает про push/network endpoint’ы напрямую.

---

## Provider runtime: статичные классы + внедрение зависимостей

По вашему требованию “классы статичные, но нужен runtime через провайдер”:

1) Core сервисы (Logger, EventBus, Storage adapters, WebSocketManager) объявляются как статичные/псевдо‑статичные реализации, но получают зависимости извне (logger/eventBus/storage instances).
2) Core Provider создаёт runtime‑инстансы и прокидывает их в под‑провайдеры через React `Context`.
3) “Реакторы” (слушатели EventBus и ws events) живут в провайдерах, т.к. они должны управлять подписками/cleanup.

Так UI dispatch’ит actions, а способ доставки событий (push / ws) меняется без переписывания контекста.

---

## Persistence workflow (reducer -> MMKV/Async/Secure)

Общий паттерн обновления:

1) Любое событие/действие вызывает `dispatch(action)` в `DataStore` (состояние меняется сразу).
2) Затем запускается side-effect на persistence:
   - `MMKV/SyncStorage` для несекретных быстрых срезов (например `famous`)
   - `AsyncStorage` для редких/крупных несекретных флагов (если понадобится)
   - `SecureStore` только для секретов (токены и т.п.)
3) При необходимости (и только без утечек) эмитим `cache:updated`.

---

## Error handling: обязательный try/catch + редактирование

Чтобы ошибки не “утекали” и были дебажируемыми:

- любой async handler/реактор исполняется через `safeExecute(fn, context)`:
  - внутри try/catch
  - ошибка логируется через `Logger.error(...)` с redaction policy
  - при критических сценариях эмитится `auth:unauthorized` или `cache:invalidate` (по контексту)

---

## WebSocketManager (будущая интеграция)

Push может требовать переключение “какого канала слушаем”, и один канал может иметь несколько соединений (3-4 инстанса):

- `WebSocketManager` управляет пулом соединений и их lifecycle
- реактор на `push:received` / `ws:channel_switch`:
  - вычисляет целевой канал/топик
  - подключает/переключает ws-каналы через manager
  - маршрутизирует входящие ws-события в `EventBus`, а дальше они попадают в DataStore

Lifecycle (subscribe/unsubscribe) централизован в core provider.

---

## Event routing (push → domain)

1) Push provider принимает уведомление → `eventBus.emit('push:received', meta)`
2) `PushRouter` (core‑класс) парсит payload и эмитит доменное событие:
   - `chat:message_received`, `notifications:invalidate`, `settings:invalidate`, …
3) DataStore (state-machine) подписан на доменные события и обновляет `State/snapshots`.
4) React Context providers подписаны на DataStore и автоматически обновляют экраны.

---

## Risks / Edge cases

- **Секреты в логах**: запрещено логировать токены, userId/userName; Logger должен иметь redaction policy.
- **Утечки подписок**: все `on()` возвращают `unsubscribe`, provider/hooks обязаны чистить.
- **Refresh loops**: `auth:refresh_needed` не должен эмититься повторно без смены токена.
- **TTL JSON**: при истечении TTL не триггерить “лавину” запросов; только invalidate.

---

## Test plan (unit)

- EventBus: subscribe/unsubscribe, once.
- SyncStorage: JSON TTL истёк → undefined.
- TokenManager: на clearTokens → emit unauthorized + tokens_changed (без токенов).
- PushRouter: raw push → правильное доменное событие.

