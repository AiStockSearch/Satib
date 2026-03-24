# ADR-20260324: Aggregated modal fixtures smoke-runner

## Status
Accepted

## Context

В проекте накопилось много отдельных modal fixture тестов, но не было единой быстрой проверки всего набора.
Это усложняло регрессию: нужно запускать много отдельных путей и вручную сверять полноту покрытия.

## Options Considered

### Option 1: Оставить только per-component fixture tests
- **Плюсы:** проще поддержка локально.
- **Минусы:** нет single entrypoint для целостной modal regression.

### Option 2: Добавить единый агрегированный smoke-runner (chosen)
- **Плюсы:** один запуск для всех modal fixtures, быстрый baseline check.
- **Минусы:** требует более широкого mock-контекста и может быть шумным по async warning.

### Option 3: Пойти только через Cosmos manual checks
- **Плюсы:** визуально ближе к реальному UX.
- **Минусы:** неавтоматизировано, медленнее, хуже для CI.

## Decision

Выбран **Option 2**:

- создать `satib/components/Modal/modal-fixtures.smoke.test.tsx`;
- агрегировать все fixture exports;
- рендерить каждый сценарий в `LinguiProvider`;
- использовать unified mocks для runtime-isolation (`ModalWrapper`, `ModalDraftWrapper`, `expo-symbols`, `SmoothToggleSwitch`).

## Consequences

### Positive

- Появился единый тестовый таргет для modal fixtures regression.
- Быстро выявляются падения интеграции между fixture-слоем и modal runtime.

### Negative

- Возможны не-blocking предупреждения (`act(...)`) для виртуализированных списков.
- Поддержка общего mock kit требует дисциплины при изменениях modal stack.

## Related References

- Reflection:
  - `memory-bank/reflection/reflection-modal-fixtures-smoke-runner-2026-03-24.md`
- RFC context:
  - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- Code:
  - `satib/components/Modal/modal-fixtures.smoke.test.tsx`

## Supersedes / Constraints

- Не supersede существующие modal ADR; дополняет test strategy для fixture regression.
