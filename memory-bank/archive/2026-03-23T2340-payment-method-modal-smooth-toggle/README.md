# TASK ARCHIVE: PaymentMethodModal + SmoothToggleSwitch

## METADATA
- Task ID: `payment-method-modal-smooth-toggle`
- Date range: 2026-03-23
- Complexity: L2
- Archive type: checkpoint archive (core architecture and interaction hardening completed; visual polish moved to backlog)
- Archive path: `memory-bank/archive/2026-03-23T2340-payment-method-modal-smooth-toggle/`

## SUMMARY
В задаче реализован production-ready фундамент для payment modal flow: `ModalDraftWrapper` c `forwardRef`, guard semantics `close != submit`, props-driven contract для сумм, Cosmos fixture matrix, а также устранен UX-дефект конкуренции tap CTA и swipe-close в bottom-sheet.

## PROBLEM
Требовалось стандартизировать поведение модалок оплаты и убрать нестабильность взаимодействия, где кнопка `Оплатить` в ряде случаев не срабатывала из-за перехвата pan gesture.

## REQUIREMENTS
- Triple Split + reusable modal pattern.
- SVG assets + callbacks + amounts через props.
- Guarded submit semantics.
- Bottom tabs visibility через EventBus.
- Тесты и Cosmos coverage.

## IMPLEMENTATION
- Добавлен/внедрен `ModalDraftWrapper`:
  - `satib/wrapper/Modal/draft.modal.tsx`
  - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.connected.tsx`
- Расширен modal contract и экосистема fixtures/tests:
  - `satib/components/Modal/PaymentMethodModal/*`
- Введена event-driven visibility модель для нижнего таббара:
  - `satib/hooks/useBottomTabsVisibility.ts`
  - `satib/navigation/RootNavigator.tsx`
  - `satib/wrapper/Modal/wrapper.modal.tsx`
- Interaction hardening:
  - `satib/wrapper/Modal/wrapper.gesture.tsx` (`activeOffsetY`, `failOffsetX`)

## TESTING
- Unit/Integration (Jest + RNTL):
  - `satib/wrapper/Modal/draft.modal.test.tsx`
  - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx`
  - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.test.tsx`
  - `satib/navigation/RootNavigator.bottomTabs.test.tsx`
  - `satib/hooks/useBottomTabsVisibility.test.tsx`
- Verification:
  - targeted `pnpm test` runs for modal flow and fixture matrix: green.
  - `ReadLints` on touched files: no new issues.

## LESSONS LEARNED
- Bottom-sheet с CTA требует baseline gesture thresholds.
- Guard-blocked fixtures должны иметь явный визуальный статус.
- ADR/RFC sync лучше делать в той же итерации, что и hotfix.

## IMPACT
- Стабилизирован UX оплаты на Home flow.
- Появился reusable modal orchestration паттерн для следующих фич.
- Снижен риск регрессий через fixture matrix + integration tests.

## RELATED FLOW (optional)
- Flow-check artifacts для этой задачи не создавались.

## REFERENCES
- Reflection: `memory-bank/reflection/reflection-payment-method-modal-smooth-toggle-2026-03-23.md`
- RFC snapshot: `rfc-payment-method-modal-and-smooth-toggle-2026-03-23-snapshot.md`
- ADR snapshots:
  - `adr-20260323-modal-draft-wrapper-forwardref-snapshot.md`
  - `adr-20260323-bottom-sheet-gesture-thresholds-snapshot.md`
- R&D snapshot: `rnd-payment-method-modal-interactions-snapshot.md`
- Creative snapshot: `creative-payment-method-modal-smooth-toggle-snapshot.md`
- Cursor proposal snapshot: `cursor-update-proposal-payment-method-modal-smooth-toggle-snapshot.md`
