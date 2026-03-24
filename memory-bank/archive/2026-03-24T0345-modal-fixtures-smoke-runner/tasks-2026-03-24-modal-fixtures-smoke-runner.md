# Snapshot: tasks state for modal-fixtures-smoke-runner

Source: `memory-bank/tasks.md` (task-scoped snapshot)

## Completed Item
- [x] Modal fixtures: добавить агрегированный smoke-runner (`modal-fixtures.smoke.test.tsx`) для единого регрессионного запуска (scope: tests, priority: medium) [discovered-by: reflect]
  - Done in:
    - `satib/components/Modal/modal-fixtures.smoke.test.tsx`
  - Validation:
    - `pnpm test -- --runTestsByPath components/Modal/modal-fixtures.smoke.test.tsx` ✅
  - Reflection:
    - `memory-bank/reflection/reflection-modal-fixtures-smoke-runner-2026-03-24.md`
  - ADR:
    - `memory-bank/decisions/adr-20260324-modal-fixtures-smoke-runner.md`
  - R&D:
    - `memory-bank/creative/rnd-modal-fixtures-smoke-runner.md`

## Extracted Follow-up
- [ ] Modal fixtures smoke: устранить `VirtualizedList ... not wrapped in act(...)` warnings в aggregated runner без деградации runtime-isolation (scope: tests, priority: low) [discovered-by: reflect]
