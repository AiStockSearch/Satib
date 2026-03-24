# ADR Snapshot: modal-draft-wrapper-forwardref

Source: `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md`

- Status: Implemented
- Decision: generic `ModalDraftWrapper` with `forwardRef` + guard.
- Why:
  - unified modal lifecycle
  - explicit `close != submit` semantics
  - easier screen-level payload aggregation
- Validation:
  - `draft.modal.test.tsx`
  - `PaymentMethodModal.integration.test.tsx`
  - `PaymentMethodModal.fixture.test.tsx`
