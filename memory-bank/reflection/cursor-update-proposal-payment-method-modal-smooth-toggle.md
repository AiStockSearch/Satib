# Cursor Update Proposal — payment-method-modal-smooth-toggle

## New Rules Recommended

- Зафиксировать правило для bottom-sheet модалок: при наличии CTA и swipe-close обязателен baseline gesture threshold.
- Для негативных Cosmos fixtures (guard fail/error states) обязателен явный визуальный статус, чтобы исключить ложные баг-репорты “кнопка не работает”.

## Template Improvements

- Обновить шаблон модалки:
  - `ModalDraftWrapper` with `close != submit`,
  - optional `guard`,
  - секция с testID на close/submit/options.
- Добавить шаблон fixture matrix для модалок: `Default`, `Disabled/GuardBlocked`, `Preselected`, `LargeData`.

## Discovered Patterns

- Screen-level aggregation payload лучше масштабируется, чем локальный submit orchestration в каждой модалке.
- EventBus-подход для hide/show bottom tabs хорошо работает как decoupled runtime-контракт.

## Fixes Needed

- В существующих правилах/шаблонах нет явного требования про tap-vs-pan конкуренцию в bottom-sheet.
- Недостаточно формализован checklist для interaction edge-cases (micro-drag + tap).

## Tool Recommendations

- Добавить стандартный тест-кейс для modal CTA interaction в integration/smoke набор.
- Для manual QA чеклиста в `/build` добавить пункт “tap under micro-drag” для bottom-sheet UI.
