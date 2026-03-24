# ADR: Core infra — DataStore + EventBus + MMKV

**Date**: 2026-03-18  
**Status**: ✅ Proposed (for current implementation)  
**Related RFC**: `memory-bank/rfc/rfc-core-infra-event-bus.md`

---

## Decision Title

Выбрать архитектуру core-инфраструктуры для событий и state: custom `DataStore` (state-machine) + типизированный `EventBus` + React providers поверх `useSyncExternalStore`, с persistence через `SyncStorage` (MMKV).

---

## Context

Нужно централизованно принимать события (push/ws) и обновлять разные части UI через единый механизм, при этом:

- секреты не должны попадать в MMKV/AsyncStorage,
- обработчики должны быть детерминированными и без утечек подписок,
- кэш должен быть быстрым: `famous/search` и похожие slices.

---

## Considered Options

### Option A: Redux/RTK

**Pros:**
- зрелая экосистема Redux

**Cons:**
- в текущем репо нет централизованного RTK Query/Redux слоя для этого эпика
- сложнее сделать “state-machine core + React wrapper” без дополнительной связанности

**Effort**: Medium

### Option B: Zustand/other store

**Pros:**
- меньше boilerplate, чем Redux

**Cons:**
- всё равно добавляет абстракцию поверх core state-machine, а requirements требуют максимально простого и независимого runtime

**Effort**: Low

### Option C: Custom `DataStore` + pure reducer (chosen)

**Pros:**
- runtime независим от React
- reducer легко тестировать
- подписки централизуем и контролируем cleanup

**Cons:**
- потребуется написать небольшой subscribe/dispatch слой

**Effort**: Medium

---

## Decision

✅ CHOSEN: Option C — Custom `DataStore` (state-machine) + pure reducer + React layer поверх `useSyncExternalStore`, события приходят через типизированный `EventBus`, а persistence для несекретных данных делается через `SyncStorage` (MMKV).

---

## Implementation Details

- `EventBus`: Map-based emitter с typed events и `unsubscribe()` cleanup.
- `DataStore`:
  - `hydrate()` из `SyncStorage`,
  - `dispatch(action)` меняет state,
  - persistence вызывается через injected persistence controller (без IO внутри reducer).
- `React providers`:
  - читают `snapshot` из `DataStore`,
  - подписываются на изменения,
  - отдают slices в UI.
- `FamousContext`: отдельный slice, persistence в MMKV.
- `WebSocketManager`: MVP skeleton с пулом 3–4 соединений.

---

## Validation

- Unit tests:
  - EventBus subscribe/unsubscribe/once
  - DataStore hydrate/dispatch/subscription
  - SyncStorage TTL JSON invalidation
- Manual verification:
  - UI обновляется при `dispatch` и push/ws-симуляции
  - нет утечек при размонтировании провайдеров

---

## Follow-up Decisions

- Точный контракт push/ws payload и routing rules (может потребовать отдельного ADR).

