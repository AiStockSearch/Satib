# Snapshot Copy: adr-20260324-modal-fixtures-smoke-runner

Source: `memory-bank/decisions/adr-20260324-modal-fixtures-smoke-runner.md`

---

# ADR-20260324: Aggregated modal fixtures smoke-runner

## Status
Accepted

## Context
Нужен единый автоматический baseline по всем modal fixtures, чтобы не запускать множество разрозненных test paths.

## Decision
Добавлен агрегированный тест `satib/components/Modal/modal-fixtures.smoke.test.tsx`, который:
- собирает все fixture exports;
- рендерит каждый сценарий в `LinguiProvider`;
- использует unified mocks для modal runtime-зависимостей.

## Consequences
### Positive
- Один regression target для всего modal fixture слоя.
- Быстрое выявление падений после изменений.

### Negative
- Возможны не-blocking async warnings (`act(...)`).
- Требуется поддержка общего mock kit.

## References
- RFC: `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- Reflection: `memory-bank/reflection/reflection-modal-fixtures-smoke-runner-2026-03-24.md`
- Code: `satib/components/Modal/modal-fixtures.smoke.test.tsx`
