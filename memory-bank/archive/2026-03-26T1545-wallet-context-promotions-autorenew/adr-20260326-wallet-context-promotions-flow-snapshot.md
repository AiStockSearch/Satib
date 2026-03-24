# ADR-20260326: Wallet React context + promotions / autorenew modal flow (mobile) — ARCHIVE SNAPSHOT

> Копия на дату архива. Канон: `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`

# ADR-20260326: Wallet React context + promotions / autorenew modal flow (mobile)

## Status

Accepted

## Context

На мобильном клиенте нужно было:

- показывать согласованные **баланс**, **бонусы** и **суммы** на экране кошелька, в профиле и в модалке оплаты;
- поддержать сценарии **пополнения** и **оплаты продвижения** так, чтобы `onPay` не всегда трактовался как списание с кошелька (внешние провайдеры vs кошелёк);
- на экране «Мои объявления» дать выбор типа продвижения с **разными суммами**, оплату через существующую `PaymentMethodModal`, а для автопродления — **модалки успеха/ошибки** и переключение **включить / отключить**.

Альтернатива без единого слоя — дублирование моковых сумм и рассинхрон профиля, кошелька и модалок.

## Decision

1. Ввести **`WalletProvider`** в `satib/core/react/contexts/WalletContext.tsx`, подключённый в `satib/wrapper/AppWrapper.tsx`, с состоянием баланса/бонусов и явными операциями:
   - **`applyTopUpPayment`** — увеличение баланса (и бонусов по правилу множителя) при сценарии пополнения; внешние методы не уменьшают кошелёк на клиенте до появления подтверждения API;
   - **`applyPromotionPayment`** — списание с кошелька только при `methodId === 'wallet'` с учётом флага бонусов; внешние методы не трогают локальный баланс в этой модели.
2. Экран **`MyWallet`** и **`Profile`** читают значения из `useWallet()`; **`PaymentMethodModal`** при отсутствии пропсов сумм подставляет значения из контекста.
3. Логика модалок объявлений (**выбор promotion → сумма → PaymentMethodModal**, **autorenew enable/disable → StatusModal / ActionModal**) сосредоточена в **`useAdvertisementActions`** с локальным флагом автопродления до появления API.

## Alternatives Considered

### Option 1: Только Redux / RTK Query для кошелька

- **Pros:** единый паттерн server state, кэш, инвалидация.
- **Cons:** больше boilerplate для текущего объёма моков; смешение UI draft (сумма ввода) и server snapshot без готового API.

### Option 2: Расширить существующий `DataStore` (core/datastore)

- **Pros:** уже есть в проекте, персистенция.
- **Cons:** финансовый UI-state и моки продвижений не являются частью текущего domain Famous/search; риск размыть границы стора.

### Option 3: Локальный `useState` в каждом экране

- **Pros:** минимум файлов.
- **Cons:** гарантированный рассинхрон между профилем, кошельком и модалками.

## Consequences

- **Positive:** один импорт `useWallet()` для отображения и тестируемых `actions`; понятное разделение top-up vs promotion.
- **Negative:** до интеграции API возможны **ложные** успешные состояния; автопродление **не пер-объявление** и не персистится.
- **Risks:** необходимость последующей миграции на RTK Query или сервисный слой без изменения публичного API хуков/экранов по возможности.

## References

- `satib/core/react/contexts/WalletContext.tsx`
- `satib/wrapper/AppWrapper.tsx`
- `satib/screens/MyWallet/MyWallet.connected.tsx`
- `satib/screens/Profile/Profile.connected.tsx`
- `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.connected.tsx`
- `satib/screens/advertisement-screen/hooks/useAdvertisementActions.ts`
- `satib/screens/advertisement-screen/Advertisement.screen.tsx`
- Связанный prior ADR: `memory-bank/decisions/adr-20260325-mywallet-topup-browser-return-flow.md`
