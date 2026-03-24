# Snapshot: RFC modal-windows-batch

Source: `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`

## Scope
- `ActionModal`, `StatusModal`, `ActivePromotionsModal`
- `ListingActionsModal`, `AdvertisementStatusesModal`
- Screen integrations in account/chat/notifications/advertisement flows
- Fixtures + smoke-tests

## Validation (recorded)
- Targeted screen regression tests: passed
- Modal fixture smoke-tests: passed
- Lints for touched files: passed

## Follow-ups
- centered content-fit в `ModalWrapper`;
- integration callback behavior tests;
- modal lifecycle analytics contract.
