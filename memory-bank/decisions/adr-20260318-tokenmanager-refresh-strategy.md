# ADR: Auth runtime — TokenManager refresh single-flight

**Date**: 2026-03-18  
**Status**: ✅ Proposed (for current implementation)  
**Related RFC**: `memory-bank/rfc/rfc-token-management.md`

---

## Decision Title

Выбрать стратегию обновления `accessToken` через `refreshToken`, обработку 401 и force-logout.

---

## Context

Нужно:

- централизованно хранить токены в SecureStore,
- при истечении `accessToken` восстанавливать сессию через refresh,
- гарантировать корректное поведение при параллельных запросах (race),
- force-logout при невалидности refresh token.

---

## Considered Options

### Option A: refresh только по `401`

**Pros:**
- максимально безопасно

**Cons:**
- refresh происходит только после того, как запрос “уже упал”

**Effort**: Low

### Option B: timer по `exp` + fallback по `401` (hybrid)

**Pros:**
- быстрее восстановление сессии

**Cons:**
- нужен decode `exp` из JWT payload (без верификации подписи)

**Effort**: Medium

---

## Decision

✅ CHOSEN:

- Hybrid стратегия refresh: timer по `exp` (если удалось извлечь) + fallback по `401` (см. RFC Step 3)
- single-flight refresh: все запросы ждут один in-flight refresh promise
- Retry ровно один раз на запрос
- force-logout через callback+event (`onUnauthorized -> auth:unauthorized`)
- clearTokens + unauthorized emission идемпотентны

---

## Implementation Details

- `TokenManager.refreshAccessToken()`:
  - single-flight inFlightPromise
  - сохраняет новый accessToken в памяти и SecureStore
- `authenticatedFetch`:
  - добавляет Authorization
  - на 401 -> refresh -> retry once
  - на повторный 401/refresh-fail -> force-logout

---

## Validation

- unit tests:
  - parallel 401 -> 1 refresh network call
  - 401 -> refresh -> retry success
  - refresh-fail -> tokens cleared + unauthorized event triggered

---

## Follow-up Decisions

- Точный backend contract refresh endpoint'а (может потребовать adjustment типов/полей).

