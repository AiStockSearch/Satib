# R&D: My Ads payment enablement (Wallet + PayMe)

**Date:** 2026-04-21  
**Task:** `my-ads-payment-methods-wallet-payme-2026-04-21`  
**Status:** final  
**Triggered by:** `/rnd`

## Research Question
Как лучше включить оплату в флоу `Мои объявления`, если поддерживаемые способы оплаты ограничены `кошелек` и `PayMe`, при уже существующем платежном функционале в проекте?

## Constraints (non-negotiable)
- Stack: Go backend + React Native/Expo + TypeScript; navigation через React Navigation.
- Повторно использовать существующий платежный UI/контракты (`PaymentMethodModal`, wallet context, promo/payment actions), не делать новый параллельный flow.
- Разрешенные методы в текущем scope: только `wallet` и `payme`; остальные методы должны быть скрыты/disabled на уровне view model.
- Должна сохраняться текущая семантика кошелька: списание локального баланса только при `wallet`, внешние методы не меняют локальный баланс до server-confirmed сценария.
- Не ломать существующие UX-паттерны: modal open/close, tab-bar visibility и обработку loading/error/success.
- Existing ADRs that apply:
  - `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`
  - `memory-bank/decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md`
  - `memory-bank/decisions/adr-20260325-mywallet-topup-browser-return-flow.md`

## Options

### Option 1 — Hardcode методов прямо в `My Ads` screen
Добавить отдельный локальный массив методов (`wallet`, `payme`) и локальную обработку submit непосредственно в экране/connected слое `My Ads`.

Implementation sketch:
- В `My Ads` connected/screen задавать `paymentMethods=[wallet,payme]`.
- Вызов `PaymentMethodModal` напрямую с локальными callbacks.
- Локально фильтровать и маппить payload для оплаты.

### Option 2 — Ограничение через feature-level payment method resolver (recommended)
Сохранить текущий `PaymentMethodModal` и orchestration в `useAdvertisementActions`, но ввести единый resolver допустимых методов для surface `my-ads`, возвращающий только `wallet/payme`.

Implementation sketch:
- Добавить helper/resolver вида `getAllowedPaymentMethodsForSurface('my-ads')`.
- В `useAdvertisementActions` передавать в modal только разрешенные методы + текущие wallet/bonus значения.
- Submit pipeline оставить существующий: `wallet` -> локальное списание по текущему контракту, `payme` -> внешний flow (без локального списания до подтверждения).

### Option 3 — Backend-driven methods list для `My Ads`
Запрашивать список доступных методов с backend для каждого объявления/операции и динамически собирать modal options.

Implementation sketch:
- Расширить backend контракт на endpoint/поле `availablePaymentMethods`.
- На клиенте добавлять query + fallback.
- `PaymentMethodModal` рендерит методы из ответа API.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Medium (локальная логика, риск drift) | High (reuse существующих guard-пайплайнов) | High (server authority) |
| Go/RN compatibility | High | High | Medium (нужен новый API контракт) |
| Performance | High | High | Medium (доп. сеть/синхронизация) |
| Maintainability | Medium-Low | High | Medium |
| Docker/CI impact | Low | Low | Medium (новые integration tests + backend rollout) |
| Time to implement | Fast | Fast-Medium | Slow |

## Recommendation
**Option 2** is recommended.

Rationale:
Оптимально использовать уже принятые архитектурные решения по wallet/payment flow и `My Ads` orchestration, а не создавать отдельную локальную ветку логики в экране. Feature-level resolver даёт явный, тестируемый контроль набора методов (`wallet`, `payme`) для конкретной поверхности и при этом минимизирует blast radius. Такой подход не требует немедленных backend изменений, сохраняет текущие UX и state-машины модалки оплаты, и уменьшает риск регрессии в балансе кошелька. Backend-driven dynamic methods логичен как следующий этап, но избыточен для текущего scope.

## Impact on RFC / ADR
- Feeds into RFC: `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` section: payment actions / promotion flows.
- Creates/updates ADR: не требуется (решение укладывается в действующие ADR wallet/payment/my-ads).
- Contradicts existing ADR: NO.

## References
- `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`
- `memory-bank/decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md`
- `memory-bank/decisions/adr-20260325-mywallet-topup-browser-return-flow.md`
- `memory-bank/creative/rnd-payment-method-modal-interactions.md`
