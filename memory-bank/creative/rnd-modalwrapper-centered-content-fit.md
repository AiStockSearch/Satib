# R&D: ModalWrapper centered content-fit strategy

## Goal

Определить устойчивую стратегию layout поведения для centered модалок в `ModalWrapper`, чтобы убрать избыточное растяжение compact контента и сохранить поддержку длинных сценариев.

## Approaches Compared

### Approach 1: Scroll-first default (legacy)
- **Description:** centered модалки рендерятся через `ScrollView` по умолчанию.
- **Stack/Technology:** существующий `ModalWrapper` render path.
- **Trade-offs:** удобно для длинного контента, но compact modal получает нежелательное растяжение.

### Approach 2: Content-fit default + explicit scroll opt-in (chosen)
- **Description:** centered non-bottom-sheet path по умолчанию non-scroll; long content включает scroll явно.
- **Stack/Technology:** `ModalWrapper` + `useScrollView` contract.
- **Trade-offs:** лучше visual parity и предсказуемость; требуется дисциплина для long-content кейсов.

### Approach 3: Dedicated centered height prop
- **Description:** новый флаг поверх `useScrollView` (например `centeredContentFit`) для branch control.
- **Stack/Technology:** расширение API `ModalWrapper`.
- **Trade-offs:** более явный intent, но усложнение API и риск конфликтов между пропами.

## Comparison (Go/Infrastructure)

| Criteria        | Approach 1 | Approach 2 | Approach 3 |
|----------------|------------|------------|------------|
| Performance    | Medium     | High       | Medium     |
| Complexity     | Low        | Low        | Medium     |
| Maintainability| Medium     | High       | Medium     |
| Scalability    | Medium     | High       | Medium     |

## Recommendation

Принять **Approach 2** как baseline:

- centered compact модалки получают content-fit поведение без дополнительных пропов;
- длинные centered сценарии остаются поддержаны через explicit `useScrollView={true}`;
- `bottomSheet` path остается неизменным.

## References

- RFC: `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- ADR: `memory-bank/decisions/adr-20260324-modalwrapper-centered-content-fit.md`
- Implementation:
  - `satib/wrapper/Modal/wrapper.modal.tsx`
  - `satib/wrapper/Modal/styles.tsx`
  - `satib/wrapper/Modal/wrapper.modal.test.tsx`
