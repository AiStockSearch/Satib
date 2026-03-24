# ADR-20260324: Modal windows batch architecture and integration strategy

## Status
Accepted

## Context

Нужно было быстро реализовать несколько модальных сценариев по макетам (аккаунт/чат/уведомления/продвижения) и встроить их в существующие экраны без дублирования UI-логики.

Требования:

- все модалки как reusable units в `satib/components/Modal`;
- совместимость с текущим `ModalWrapper` и screen connected pattern;
- возможность визуальной проверки в React Cosmos;
- стабильность тестов без native runtime side effects.

## Options Considered

### Option 1: Встраивать JSX модалок прямо в каждый экран
- **Плюсы:** быстрее локально для одного экрана.
- **Минусы:** дублирование, слабая переиспользуемость, тяжело поддерживать consistency.

### Option 2: Reusable modal components в `components/Modal` (chosen)
- **Плюсы:** единый UI-kit подход, меньше дублирования, проще fixtures/tests.
- **Минусы:** нужен дополнительный orchestration слой в connected файлах.

### Option 3: Одна супер-универсальная modal фабрика
- **Плюсы:** минимальное количество компонентных сущностей.
- **Минусы:** усложнение API, ухудшение читаемости и сопровождения.

## Decision

Выбран **Option 2**:

- создать отдельные компоненты `ActionModal`, `StatusModal`, `ActivePromotionsModal`;
- интегрировать их в экраны через screen connected orchestration;
- структурировать новые модалки по split-паттерну:
  - `*.types.ts`
  - `*.styles.ts`
  - `*.screen.tsx`
  - `*.connected.tsx`
  - `index.ts`

Дополнительно принято:

- в тестах использовать direct imports конкретных модалок вместо широких barrel imports для снижения побочных runtime зависимостей.

## Consequences

### Positive

- Быстрая масштабируемость для новых modal flows.
- Консистентный внешний вид/поведение across screens.
- Более предсказуемый test/cosmos workflow (fixtures + smoke tests).

### Negative

- Появился дополнительный слой файлов и wiring.
- Выявился follow-up по `ModalWrapper`: centered modal content-fit высота требует отдельной доработки.

## Related References

- RFC:
  - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
  - `memory-bank/rfc/rfc-advertisement-sorting-modal-2026-03-23.md` (related flow context)
- Related ADRs:
  - `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md`
  - `memory-bank/decisions/adr-20260323-bottom-sheet-gesture-thresholds.md`
  - `memory-bank/decisions/adr-20260324-universal-search-modal-architecture.md`
- Code:
  - `satib/components/Modal/ActionModal/*`
  - `satib/components/Modal/StatusModal/*`
  - `satib/components/Modal/ActivePromotionsModal/*`
  - `satib/screens/DeleteAccount/DeleteAccount.connected.tsx`
  - `satib/screens/ChatDialog/ChatDialog.connected.tsx`
  - `satib/screens/Notifications/Notifications.connected.tsx`

## Supersedes / Constraints

- Не supersede существующие ADR; дополняет modal/search architecture decisions.
- Follow-up UX tuning (`ModalWrapper` centered content-fit) вынесен в backlog.
