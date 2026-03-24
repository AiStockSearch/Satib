# RFC: Управление access/refresh токенами (TokenManager)

**Task ID**: `token-management`  
**Phase**: IDEA → PLAN → RESULT  
**Last updated**: 2026-03-18

## Summary

Цель RFC — определить единый runtime для работы с `accessToken/refreshToken`:
`TokenManager` (SecureStore + single-flight refresh + force-logout) и транспортный перехватчик `authenticatedFetch` (401 -> refresh -> retry).

---

## Business Requirements

- Управлять `accessToken/refreshToken` централизованно и безопасно (секреты — только SecureStore).
- Автоматически обновлять `accessToken` через `refreshToken` при истечении/401.
- Форс-логаут при невалидности refresh токена с детерминированным поведением.

## Scope & Impact Analysis

Затрагиваемые модули (создаются в `satib/core/...`):
- storage: `SecureStorageAdapter` (SecureStore)
- auth runtime: `TokenManager` + `authenticatedFetch` interceptor
- интеграция: `EventBus` для `auth:unauthorized`
- провайдер: callback в core/auth layer

## Data Contracts & Types

- SecureStore keys (MVP): `accessToken`, `refreshToken`
- EventBus events (черновой contract, без токенов в payload):
  - `auth:unauthorized` payload: `{ reason: string }`
  - `auth:tokens_changed` payload: `undefined | {}`
- `authenticatedFetch(input, init)` contract:
  - добавляет `Authorization: Bearer <accessToken>`
  - на `401` делает refresh (single-flight) и retry 1 раз

## Edge Cases & Acceptance Criteria

- Single-flight refresh при параллельных 401.
- Ровно один retry на один запрос.
- При refresh-fail: clearTokens + emit/trigger `auth:unauthorized`.

## User Flows & Diagrams

См. `## State machine (high-level)` и описание cold start / request flow в текущем RFC.

## Architecture Decisions

- Refresh single-flight: `inFlightRefreshPromise` (см. Step 3).
- Logout через callback+event: `onUnauthorized -> auth:unauthorized` (см. Step 3).
- Force-logout идемпотентен (см. Step 3).
- ADR: `memory-bank/decisions/adr-20260318-tokenmanager-refresh-strategy.md`

## R&D References

none

## Execution Plan (Microtasks)

- M1. SecureStorageAdapter + keys
- M2. TokenManager singleton + single-flight refresh
- M3. authenticatedFetch: 401->refresh->retry once
- M4. Provider integration: callback -> `auth:unauthorized` -> signOut
- M5. Unit tests

## Open Questions

- Точный backend контракт refresh endpoint’а (MVP приняты допущения).
- Нужна ли rotation refresh token’а (пока необязательно по MVP).

## Coverage Checklist

- step1_business: done
- step2_scan/architecture: done (суть в Step 2)
- step3 decisions: done (см. Step 3)
- step4 plan: done (см. Step 4)

---
## Step 1 — Business requirements

### Problem statement (business)

Пользователь должен оставаться в приложении “под сессией” максимально долго без ручного логина, а при реальной потере валидности сессии — получать предсказуемый force-logout.

### Goals (business)

- Прозрачное продление сессии: истёк `accessToken` не должен прерывать UX.
- Безопасность: токены не должны утекать в логи/несекретные стораже.
- Предсказуемость: при невалидном `refreshToken` пользователь гарантированно выходит из системы.
- Консистентность: одинаковое поведение во всех сетевых запросах.

### User stories

- Как пользователь, я продолжаю пользоваться приложением, даже если `accessToken` истёк.
- Как пользователь, при разломе сессии (невалидный refresh) я вижу корректный выход и попадаю в экран авторизации.

### Functional requirements (MVP)

- Токены хранятся в Secure Store.
- При `401` доступный запрос делает refresh и повторяет запрос ровно один раз.
- Если refresh не удался (401/403 или ошибка восстановления) — очищаем токены и форсим логаут.
- Все запросы ходят через `authenticatedFetch` (или единый transport-клиент), чтобы логика была централизована.

### Acceptance criteria

- 2 параллельных запроса при истёкшем `accessToken` приводят к **одному** refresh (single-flight).
- Запрос: `401 -> refresh -> retry` работает при корректном refresh.
- Запрос: `401 -> refresh-fail` завершает сессию: токены очищены и срабатывает `onUnauthorized`.

---

## Step 2 — Technical approach (token runtime + refresh)

### Target structure (satib)

- `satib/core/auth/TokenManager.ts` (singleton + SecureStore)
- `satib/core/auth/authenticatedFetch.ts` (401 -> refresh -> retry)
- `satib/core/storage/SecureStorageAdapter.ts` (обёртка над `expo-secure-store`)
- `satib/core/events/EventBus.ts` (для событий `auth:*`)

### Runtime integration (Provider)

- `AppCoreProvider` инициализирует `TokenManager` и устанавливает callbacks:
  - `tokenManager.setOnUnauthorized(() => eventBus.emit('auth:unauthorized', { reason }))`
  - на `setTokens/clearTokens` эмитится `auth:tokens_changed` (без токенов)
- UI-слой (например `AuthProvider`) подписывается на `auth:unauthorized` и вызывает `signOut()`.

### Refresh: single-flight + один retry

- При первом `401` запрос вызывает `tokenManager.refreshAccessToken()`.
- `refreshAccessToken()` single-flight: если refresh уже идёт — все ждут один промис.
- После refresh — retry исходного запроса ровно один раз.
- Если retry снова `401` или refresh упал — force-logout.

### Background refresh (по exp)

- Если `accessToken` — JWT и в payload есть `exp`, `TokenManager` ставит `setTimeout` на `auth:refresh_needed` за \((exp * 1000) - now - skewMs\).
- При смене токенов таймер сбрасывается.
- Реактор на `auth:refresh_needed` инициирует refresh (через TokenManager), но не допускает циклы (если refresh уже идёт — noop).

### Test plan (unit)

- `refreshAccessToken` single-flight.
- `authenticatedFetch`: 401 -> refresh -> retry -> 200.
- `authenticatedFetch`: 401 -> refresh fails -> emits unauthorized + clears tokens.

---

## Step 3 — Trade-offs & decisions (refresh runtime)

### 1) Single-flight стратегия

Варианты:

- A) Глобальная очередь запросов на refresh
- B) `inFlightRefreshPromise` + все вызовы ждут один Promise (рекомендуется)

Решение: **B**.

Плюсы: минимум кода, просто гарантировать “один refresh”. Минусы: Promise must быть сброшен при успех/ошибка.

### 2) Когда инициируем refresh: timer vs только по 401

Варианты:

- A) Всегда только по `401` (самое безопасное, без JWT exp parsing)
- B) Timer по `exp` + fallback по `401` (быстрее, но нужно декодировать JWT)

Решение (MVP): **B (hybrid)**.

- Если в доступном `accessToken` удалось извлечь `exp` — ставим timer на `auth:refresh_needed`.
- Если `exp` нет/парсинг не удался — refresh только по `401`.

### 3) Парсинг `exp` из JWT

Варианты:

- A) Добавить heavy JWT библиотеку
- B) Лёгкое декодирование payload без верификации подписи (рекомендуется)

Решение: **B** — декодим base64url второй сегмент, читаем `exp` как integer seconds.

### 4) Кто делает retry исходного запроса

Варианты:

- A) retry внутри `authenticatedFetch` (рекомендуется)
- B) retry на уровне отдельных API-клиентов

Решение: **A** — один стандарт на весь transport-клиент.

### 5) Force-logout: callback vs event

Варианты:

- A) `TokenManager` вызывает `signOut` напрямую (сильная связность)
- B) `TokenManager` вызывает `onUnauthorized` callback, а обработчик в provider эмитит `auth:unauthorized` (рекомендуется)

Решение: **B**.

### 6) Идемпотентность force-logout

Решение:

- `clearTokens()` + emit `auth:unauthorized` должны быть **идемпотентными**:
  - если уже в процессе force-logout — повторные вызовы игнорируются.


---

## Step 4 — Execution plan (how we integrate in app)

### Plan steps

1) SecureStore runtime adapter
   - `SecureStorageAdapter` над `expo-secure-store`
   - storage keys: `accessToken`, `refreshToken`

2) TokenManager singleton
   - `init()` (hydrate tokens into memory)
   - `getAccessToken()`
   - `setTokens()` / `clearTokens()` + idempotent force-logout trigger
   - `refreshAccessToken()`:
     - single-flight in-flight promise
     - refresh call по контракту backend
     - сохранение нового `accessToken`

3) Transport interceptor
   - `authenticatedFetch(input, init)`:
     - добавляет `Authorization: Bearer ...`
     - on `401`: refresh -> retry ровно один раз
     - на refresh fail / вторичном `401`: emit/trigger `auth:unauthorized` + clear tokens

4) Provider integration
   - В `AppCoreProvider`/auth provider установить callback:
     - `tokenManager.setOnUnauthorized(() => eventBus.emit('auth:unauthorized', { reason }))`
   - UI слой подписывается на `auth:unauthorized` и вызывает `signOut()`/переход в Auth зону

5) Tests
   - unit tests:
     - refresh single-flight
     - 401 -> refresh -> retry success
     - refresh fail -> unauthorized emitted + tokens cleared

### Success criteria (DoD)

- Ровно один refresh на запрос (один retry).
- Refresh single-flight предотвращает шторм при параллельных 401.
- Force-logout идемпотентен и не ломает навигацию/состояние.
- Токены не попадают в обычные логи payload’ов (redaction policy).

## Problem / Goal

Нужно централизованно управлять `accessToken` / `refreshToken` в мобильном приложении:

- хранить токены в **Secure Store**,
- автоматически обновлять `accessToken` по `refreshToken`,
- единообразно обрабатывать “токены истекли / невалидны” через **force-logout**,
- дать общий перехватчик запросов (`authenticatedFetch`) для всех API вызовов.

---

## Non-goals

- Реализация конкретных auth endpoint’ов backend (кроме контракта refresh).
- Полная интеграция с RTK Query / React Query (сейчас делаем transport-agnostic fetch-клиент; интеграция возможна позже).
- Хранение пользовательского профиля/сессии (только токены и поведение при невалидности).

---

## Proposed API (public contract)

### `TokenManager` (singleton)

- `init(): Promise<void>`
  - Загружает токены из Secure Store в память (lazy init допускается).
- `getAccessToken(): Promise<string | null>`
- `setTokens(tokens: { accessToken: string; refreshToken: string }): Promise<void>`
- `clearTokens(): Promise<void>`
- `refreshAccessToken(): Promise<string>`
  - Делает refresh call, сохраняет новый `accessToken`, возвращает его.
  - Должен быть **single-flight**: параллельные вызовы ждут один in-flight refresh.
- `setOnUnauthorized(cb: () => void): void`
  - Коллбек для “refresh не удался / refresh token невалиден”.

### `authenticatedFetch`

- `authenticatedFetch(input, init?): Promise<Response>`
  - Если есть `accessToken` → добавляет `Authorization: Bearer ...`
  - Если ответ `401` → делает `refreshAccessToken()` → **один** retry → если снова `401` или refresh упал → `onUnauthorized()` и пробрасывает ошибку/ответ.

---

## Refresh contract (assumption)

Так как backend контракт в репо ещё не зафиксирован, принимаем минимальную форму:

- **Endpoint**: `POST /auth/refresh`
- **Headers**: `Content-Type: application/json`
- **Body**: `{ "refreshToken": "<token>" }`
- **200 OK**: `{ "accessToken": "<newAccessToken>" }` (refresh token может быть дополнительно вращаемым позже)
- **401/403**: refresh token невалиден/истёк → force-logout

Если фактический контракт другой — корректируем `refreshTokensRequest` внутри `TokenManager`.

---

## Flow (user-visible)

### Cold start

1) `TokenManager.init()` грузит токены из Secure Store  
2) `AuthProvider` определяет `isSignedIn` из наличия токенов  

### Authenticated request

1) `authenticatedFetch` читает `accessToken`  
2) отправляет запрос с `Authorization`  
3) на `401` → refresh → retry → успех или force-logout  

### Force-logout

1) `TokenManager` очищает токены  
2) вызывает `onUnauthorized` (UI слой делает `signOut()` и возвращает пользователя в Auth зону)

---

## State machine (high-level)

```mermaid
stateDiagram-v2
  [*] --> NoTokens
  NoTokens --> HasTokens: setTokens
  HasTokens --> Refreshing: 401 from API
  Refreshing --> HasTokens: refresh ok
  Refreshing --> NoTokens: refresh failed (401/403/network?) + clearTokens
```

---

## Risks / Edge cases

- **Race**: несколько запросов одновременно получают 401 → должен быть single-flight refresh.
- **Retry loop**: нельзя бесконечно refresh’ить → максимум один retry на запрос.
- **Network errors**: refresh может упасть по сети; поведение:
  - если refresh не получил ответ/таймаут — считаем это “не можем восстановить сессию сейчас” и делаем force-logout (консервативно, безопасно).
  - при необходимости можно смягчить до “покажи ошибку и не логаут”, но это отдельное продуктовое решение.

---

## Test plan

- Unit:
  - `refreshAccessToken` single-flight (2 параллельных вызова → 1 сетевой вызов).
  - `authenticatedFetch`: 401 → refresh → retry → success.
  - `authenticatedFetch`: 401 → refresh throws → вызывает `onUnauthorized` и очищает токены.

