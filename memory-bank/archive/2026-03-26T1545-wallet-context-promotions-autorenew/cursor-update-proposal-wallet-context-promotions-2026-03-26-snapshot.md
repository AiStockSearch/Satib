# Cursor Update Proposal — ARCHIVE SNAPSHOT

> Копия на дату архива. Канон: `memory-bank/reflection/cursor-update-proposal-wallet-context-promotions-2026-03-26.md`

# Cursor Update Proposal — wallet-context-promotions-autorenew (2026-03-26)

## New Rules Recommended

- Краткое правило в playbook или `systemPatterns.md`: **финансовые сценарии** (пополнение vs покупка услуги) разделять явными методами в одном слое (`applyTopUp*` / `applyPromotion*`), а не одним «pay» без семантики.
- Для модалок с одним `StatusModal` и разными исходами — паттерн **`lastAction` / `resultKind`** в connected/hook, чтобы не плодить дублирующие компоненты.

## Template Improvements

- Шаблон экрана с **несколькими stacked modals**: порядок в JSX (search → actions → payment → status) + `testIDPrefix` контракт.
- Snippet: `useModalVisible` × N + один объект `modalState` опционально для сложных flow.

## Discovered Patterns

- `PaymentMethodModal` как **универсальная** точка выбора метода с fallback на `useWallet()` для сумм/баланса.
- `ActivePromotionsModal` + `onSelectItem` для **выбора типа** перед оплатой без нового экрана.

## Fixes Needed

- В правилах про «только React Navigation» — не противоречит; убедиться, что примеры deep-link для оплаты документированы рядом с `useExternalBrowserFlow` (уже есть ADR top-up).

## Tool Recommendations

- Добавить (когда появится стабильный API) контрактные тесты или MSW для wallet endpoints; пока — расширить `useAdvertisementActions.test.tsx` на autorenew и promotion selection.
