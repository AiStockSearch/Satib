# Snapshot Copy: rnd-modal-fixtures-smoke-runner

Source: `memory-bank/creative/rnd-modal-fixtures-smoke-runner.md`

---

# R&D: modal fixtures smoke-runner strategy

## Problem
Нужен быстрый и повторяемый способ проверить рендер всех modal fixtures.

## Options
1. Только per-component fixture tests  
2. Aggregated smoke-runner (**chosen**)  
3. Только ручной Cosmos smoke

## Recommendation
Использовать aggregated smoke-runner как baseline, сохраняя per-component tests как второй уровень детализации.

## Trade-offs
- Плюс: один запуск, полный охват.
- Минус: более сложный mock-контекст и warning hygiene долг.

## Implementation Notes
- Мокать оба пути wrapper (`@/wrapper/Modal`, `@/wrapper/Modal/wrapper.modal`).
- Для `PaymentMethodModal` мокать `ModalDraftWrapper` и `SmoothToggleSwitch`.
