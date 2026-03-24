# Snapshot: R&D modal-windows-batch

Source: `memory-bank/creative/rnd-modal-windows-batch.md`

## Compared Options
1. Screen-local modal JSX.
2. Reusable modal components in `components/Modal` (chosen).
3. One generic modal engine.

## Criteria
- Delivery speed
- Reuse/maintainability
- Testability (Jest + Cosmos)
- UX consistency
- Regression risk

## Result
Выбран Option 2 как лучший баланс скорости и качества для текущего объема.

## Accepted Trade-offs
- Дополнительный файловый слой.
- Follow-up на content-fit centered modal behavior.
