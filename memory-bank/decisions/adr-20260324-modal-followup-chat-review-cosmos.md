# ADR-20260324: Modal follow-up for chat/review flows and Cosmos fixture coverage

## Status
Accepted

## Context

После базового `modal-windows-batch` остались практические проблемы:

- неполный Cosmos coverage по modal family;
- несогласованность ведущего контента в `ChatContextActionsModal` (иконка/аватар/товар);
- неочевидная семантика счетчика в `ModalTextField` (placeholder vs value);
- отсутствие fixture smoke-tests для части модалок.

## Options Considered

### Option 1: Точечные правки только в конкретных экранах
- **Плюсы:** быстро локально.
- **Минусы:** нет системности, повторные регрессии.

### Option 2: Системный проход по modal components + fixtures/tests (chosen)
- **Плюсы:** единый baseline, проще QA и поддержка.
- **Минусы:** больше файлов и docs-updates.

### Option 3: Отложить до следующего крупного UI-эпика
- **Плюсы:** меньше скоуп сейчас.
- **Минусы:** накапливается технический долг и нестабильный review/QA цикл.

## Decision

Выбран **Option 2**:

1. Расширить fixture matrix по modal family.
2. Добавить fixture-tests для недопокрытых модалок.
3. Перевести `ChatContextActionsModal` на data-driven leading contract (`avatar | listing | icon`).
4. Зафиксировать семантику `ModalTextField` counter: считать только `value`.

## Consequences

### Positive

- Детерминированная ручная проверка модальных сценариев в Cosmos.
- Снижен риск регрессий по UI-state и callback wiring.
- Явный typed контракт для leading-контента в chat action sheet.

### Negative

- Увеличилось количество fixture/test файлов.
- Появилась потребность в агрегированном smoke-runner для удобства запуска.

## Related References

- Reflection:
  - `memory-bank/reflection/reflection-modal-windows-batch-followup-2026-03-24.md`
- Related ADR:
  - `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`
- Code:
  - `satib/components/Modal/ChatContextActionsModal/*`
  - `satib/components/Modal/ChatCategoriesModal/*`
  - `satib/components/Molecules/ModalTextField/*`
  - `satib/components/Modal/*/*.fixture.tsx`
  - `satib/components/Modal/*/*.fixture.test.tsx`

## Supersedes / Constraints

- Не supersede предыдущий ADR `modal-windows-batch-architecture`, а конкретизирует follow-up execution policy для fixtures/tests и typed leading content.
