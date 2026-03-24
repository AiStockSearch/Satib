# RFC Snapshot: payment-method-modal-smooth-toggle

Source: `memory-bank/rfc/rfc-payment-method-modal-and-smooth-toggle-2026-03-23.md`

## Status at Archive Time
- Last synced: 2026-03-23 23:40
- Completed:
  - modal integration in Home
  - `SmoothToggleSwitch`
  - props-driven amounts/callbacks
  - EventBus bottom-tabs visibility
  - `ModalDraftWrapper` semantics (`close != submit`)
  - Cosmos fixture matrix
  - bottom-sheet interaction hardening (`tap` vs `pan`)
- Pending moved out:
  - M5 pixel-perfect visual alignment
  - M8 manual iOS pass + cleanup

## Key Contracts
- `PaymentMethodModal`:
  - `visible`, `onClose`, `walletAmount`, `bonusAmount`, `payAmount`
  - `onMethodChange`, `onBonusChange`, `onSubmit`, `onPay` (compat)
  - `guard`
- `ModalDraftWrapper<TDraft>`:
  - `open/close/reset/submit/getDraft`
  - submit guarded, close non-submitting
