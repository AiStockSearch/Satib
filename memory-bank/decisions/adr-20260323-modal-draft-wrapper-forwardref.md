# ADR: Modal draft wrapper via forwardRef (submit vs close)

**Date**: 2026-03-23  
**Status**: Implemented  
**Task ID**: `payment-method-modal-smooth-toggle`

---

## Context

В проекте растет число модалок с локальным черновиком данных (выборы, инпуты, toggle). Нужен единый контракт:

- `onClose` закрывает модалку без отправки данных наверх;
- `onSubmit` валидирует черновик и передает snapshot наверх;
- экранный слой агрегирует payload нескольких модалок;
- connected получает только нужные данные, без deep coupling.

Дополнительно есть требование использовать `React.forwardRef` для модалок как единый паттерн.

---

## Options

### Option A: Local state + callbacks без ref

**Pros**:
- простой API

**Cons**:
- сложнее оркестрировать несколько модалок на одном экране
- нет унифицированного imperative API (`open/close/reset/submit`)

### Option B: Wrapper с `forwardRef` и draft-state (chosen)

**Pros**:
- единый жизненный цикл для всех модалок
- четкая семантика `close != submit`
- удобная агрегация данных на screen-уровне
- легко добавить guards перед submit

**Cons**:
- дополнительный abstraction layer
- нужно соблюдать типизированный контракт ref и guard

### Option C: Глобальный стор для всех модалок

**Pros**:
- централизованное хранение

**Cons**:
- избыточно для локальных UI-flow
- усложняет изоляцию и тесты компонентного уровня

---

## Decision

Выбран **Option B**: стандартный `ModalDraftWrapper` на `forwardRef` с guard-проверками.

---

## Contract (target)

- `ModalDraftHandle<TDraft>`
  - `open(initialDraft?)`
  - `close()`
  - `reset()`
  - `submit()`
  - `getDraft()`
- Props:
  - `onClose(): void`
  - `onSubmit(draft: TDraft): void`
  - `guard?: (draft: TDraft) => { ok: true } | { ok: false; reason: string }`

Поведение:
- `close()` всегда закрывает и не отправляет данные;
- `submit()` вызывает guard; если guard не пройден, `onSubmit` не вызывается;
- screen-layer агрегирует submit payload и решает, что отправлять в API.

---

## Consequences

### Positive
- единый reusable паттерн для модалок
- проще масштабировать на большое количество modal-flow
- предсказуемый UX для cancel/submit сценариев

### Trade-offs
- нужно поддерживать строгую типизацию generic draft
- требуется документация и integration тесты для контракта

---

## Validation Plan

- unit tests для guard + submit/close семантики;
- integration test: screen агрегирует payload от модалки только на submit;
- no-regression: существующий `PaymentMethodModal` остается совместимым.

## Validation Results (2026-03-23)

- `satib/wrapper/Modal/draft.modal.test.tsx` — `open/close/reset/submit/getDraft` и guard-path: ✅
- `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx` — `close != submit`, payload, guard-block: ✅
- `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.test.tsx` — fixture matrix + guard-blocked visual state: ✅
