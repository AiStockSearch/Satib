# Snapshot: ADR-20260324 modal-windows-batch architecture

Source: `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`

## Decision
Выбран подход reusable modal components в `satib/components/Modal` вместо screen-local JSX или единой super-factory.

## Chosen Structure
- `*.types.ts`
- `*.styles.ts`
- `*.screen.tsx`
- `*.connected.tsx`
- `index.ts`

## Why
- снижает дублирование;
- упрощает переиспользование;
- улучшает test/cosmos workflow.

## Consequences
- Позитив: масштабируемость, consistency, предсказуемость тестов.
- Негатив: дополнительный wiring слой и отдельный follow-up по `ModalWrapper` content-fit.
