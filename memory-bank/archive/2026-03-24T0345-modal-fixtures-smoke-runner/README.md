# TASK ARCHIVE: modal-fixtures-smoke-runner

## METADATA
- Task ID: `modal-fixtures-smoke-runner`
- Date: 2026-03-24
- Complexity: L2
- Archive path: `memory-bank/archive/2026-03-24T0345-modal-fixtures-smoke-runner/`
- Parent RFC context: `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`

## SUMMARY
Добавлен единый агрегированный smoke-тест `modal-fixtures.smoke.test.tsx`, который запускает рендер всех modal fixture-сценариев в одном test target.

## PROBLEM
До этой задачи проверка modal fixtures была фрагментирована: отдельные fixture tests существовали, но не было единого "all-fixtures" сигнала для быстрой регрессии.

## REQUIREMENTS
- Добавить единый smoke-runner для всех modal fixtures.
- Обеспечить test-runtime изоляцию (Modal wrapper / draft wrapper / symbols / toggle).
- Зафиксировать результат в memory-bank и оставить follow-up при наличии рисков.

## IMPLEMENTATION
- Создан файл:
  - `satib/components/Modal/modal-fixtures.smoke.test.tsx`
- Реализован агрегатор fixture-наборов:
  - `ActionModal`, `StatusModal`, `ActivePromotionsModal`, `ListingActionsModal`, `AdvertisementStatusesModal`,
  - `SearchableListModal`, `SortingModal`,
  - `ReviewActionsModal`, `ReviewReportModal`, `ReviewReplyModal`,
  - `ChatCategoriesModal`, `ChatContextActionsModal`,
  - `PaymentMethodModal`.
- Добавлены unified mocks:
  - `@/wrapper/Modal` (включая `ModalDraftWrapper`)
  - `@/wrapper/Modal/wrapper.modal`
  - `expo-symbols`
  - `@/components/Molecules/SmoothToggleSwitch`

## TESTING
- Test target:
  - `pnpm test -- --runTestsByPath components/Modal/modal-fixtures.smoke.test.tsx` ✅
- Lint:
  - `ReadLints` for `satib/components/Modal/modal-fixtures.smoke.test.tsx` ✅
- Notes:
  - В логе остаются non-blocking warnings `VirtualizedList ... not wrapped in act(...)`; вынесено в backlog.

## LESSONS LEARNED
- Aggregated smoke-runner требует расширенного mock-контекста для стабильности.
- Для modal stack важно мокать не только `ModalWrapper`, но и `ModalDraftWrapper`.

## IMPACT
- Ускорен регрессионный цикл по modal fixtures.
- Снижен риск пропуска падений в одном из fixture-бандлов.
- Улучшен DX: один тестовый таргет вместо множества точечных запусков.

## RELATED FLOW (optional)
- Связанный функциональный контекст:
  - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`

## REFERENCES
- Reflection:
  - `memory-bank/reflection/reflection-modal-fixtures-smoke-runner-2026-03-24.md`
- ADR:
  - `memory-bank/decisions/adr-20260324-modal-fixtures-smoke-runner.md`
- R&D:
  - `memory-bank/creative/rnd-modal-fixtures-smoke-runner.md`
- Task tracking:
  - `memory-bank/tasks.md`
- Session progress:
  - `memory-bank/progress.md`
