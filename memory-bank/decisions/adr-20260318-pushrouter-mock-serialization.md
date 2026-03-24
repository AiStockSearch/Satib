# ADR: PushRouter payload — minimal stub & JSON-serialization for mocks

**Date**: 2026-03-18  
**Status**: ✅ Proposed (MVP stubs)  
**Related RFC**: `memory-bank/rfc/rfc-core-infra-event-bus.md`  

---

## Decision Title

Определить минимальный “stub contract” для данных, приходящих в `PushRouter`/в EventBus, чтобы:

- мокать push-уведомления в unit/integration тестах,
- сериализовать входные события в JSON (без секретов),
- понимать “из какого чата” пришли данные (chatId).

---

## Context

Пуши могут приходить и далее приводить к обновлению slices в DataStore.

Поскольку доменные объекты и схемы будут уточняться позже, нужен контракт, который:

- стабилен прямо сейчас,
- совместим с JSON-сериализацией,
- содержит `chatId` (чтобы связать push с чатом),
- не требует токенов/секретов в payload.

---

## Considered Options

### Option A: передавать в EventBus “сырые” объекты без явного контракта

**Pros:** быстрее для прототипа  
**Cons:** сложно сериализовать/сравнивать в тестах, риск несовместимости.

### Option B: минимальный typed stub payload + domain mapping

**Pros:** стабильные тесты, простая сериализация  
**Cons:** нужно согласовать минимум полей.

---

## Decision

✅ CHOSEN: Option B — минимальный JSON-safe payload + маппинг в доменное событие.

---

## Data Contract (MVP stub)

### Push meta (в EventBus)

Событие `push:received` должно содержать только JSON-safe поля:

- `type: 'chat_message' | 'notification' | 'search_update' | string`
- `chatId: string` (главное: откуда пришли данные)
- `eventId?: string` (для идемпотентности, если потребуется позже)
- `createdAt?: string` (ISO-8601) (опционально)
- `payload?: Record<string, unknown>` (остальные поля для будущих апгрейдов)

### Domain events (DataStore actions)

`PushRouter` превращает `push:received` в доменное событие:

- например `chat:message_received` → `dispatch(chat/messageReceived(...))`

При этом конкретные поля будут уточнены позже, а сейчас важна связка `chatId`.

---

## Persistence / Security

- payload не содержит токены/refresh/access/userId/userName.
- любые данные, которые нужно кэшировать, кэшируются через reducer -> persistence workflow.

---

## Validation / Acceptance criteria

- Можно сгенерировать mock push payload (JSON), отправить в EventBus, и получить ожидаемый dispatch в DataStore.
- В тестах мы можем сравнивать payload как JSON (без нестабильных классов/промисов).
- `chatId` проходит сквозь маршрут push -> domain -> slice.

---

## Follow-up

- Конкретные схемы по `type` (какие поля в payload для каждого вида) — позже.

