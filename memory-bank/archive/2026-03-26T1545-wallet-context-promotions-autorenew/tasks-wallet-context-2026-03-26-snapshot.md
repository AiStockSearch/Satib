# tasks.md — фрагмент (wallet-context-promotions-autorenew) — ARCHIVE SNAPSHOT

> Снято с `memory-bank/tasks.md` на дату архива 2026-03-26.

## Reflect checkpoint

- [x] **Reflect (2026-03-26):** Wallet context + advertisements promotions / autorenew modal UX
  - Reflection: `memory-bank/reflection/reflection-wallet-context-promotions-autorenew-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`
  - R&D: `memory-bank/creative/rnd-wallet-context-financial-state-mobile.md`
  - Cursor update proposal: `memory-bank/reflection/cursor-update-proposal-wallet-context-promotions-2026-03-26.md`
  - **ARCHIVED:** `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/`

## Связанный Backlog (follow-up)

- Advertisement autorenew: привязать флаг включения к `listingId` и API вместо локального state в `useAdvertisementActions`
- Advertisement promotions: синхронизировать строку «Автопродление» в `ActivePromotionsModal` с флагом меню «Включить/Отключить автопродление»
- PaymentMethodModal: блокировать submit при выборе кошелька и недостаточном балансе; опционально CTA «Пополнить»
- Tests: RNTL для `useAdvertisementActions` — выбор типа продвижения, `advertisePayAmount`, автопродление success/fail модалки
