# RFC: PaymentMethodModal и SmoothToggleSwitch (satib)

**Task ID**: `payment-method-modal-smooth-toggle`  
**Phase**: RESULT (feature)  
**Last updated**: 2026-03-23  
**Last synced**: 2026-03-25 00:35  
**Status**: in-progress (iOS manual verification)

---

## Problem / Goal

Нужен единый UX для выбора способа оплаты на экране `Home`:

- Пользователь должен быстро открыть модалку выбора способа оплаты.
- Внутри модалки нужен приятный переключатель “бонусы” (без “дергания” как у системного `Switch`).
- Компоненты должны быть переиспользуемыми: toggle использовать не только в модалке оплаты.

Цель: интегрировать `PaymentMethodModal` в `Home` и вынести кастомный “плавный” переключатель в глобальную молекулу `SmoothToggleSwitch`.

---

## Non-goals

- Интеграция с бэкендом оплаты (в RFC не рассматривается создание платежей/инвойсов).
- Полная миграция всех существующих toggle/switch в проекте на новую молекулу (только для текущего сценария).
- Maestro e2e: в репозитории может быть частично настроено, но текущая задача подтверждается Jest/Cosmos/ручным тестом.

---

## User flow / Usage

1. `Home` отображает кнопку “Открыть оплату” у низа экрана (и/или действие в `AppHeader`).
2. По тапу открывается `PaymentMethodModal`.
3. Пользователь выбирает способ оплаты (radio-like выбор).
4. Пользователь включает/выключает “Потратить 300 бонусов”.
5. Пользователь нажимает “Оплатить … сум”:
   - при валидном draft вызывается `onSubmit(payload)` (и `onPay` для backward compatibility),
   - при guard-fail submit блокируется.
6. При `close` модалка закрывается без отправки payload наверх.

---

## State machine (updated)

Состояние модалки (draft):

- `closed`
- `open` + `draft = { methodId, bonusEnabled }`
- `open` + `guardBlocked`

События:

- `OPEN` (visible=true)
- `CLOSE` (visible=false, context сбрасывается через `useModalVisible`)
- `SELECT_METHOD(methodId)`
- `TOGGLE_BONUS(nextValue)`
- `SUBMIT`:
  - guard ok -> `onSubmit(payload)` + close
  - guard fail -> остаемся в open

Детерминизм:

- Рендер модалки является функцией `visible` и `draft`.

---

## Architecture decisions

- `memory-bank/decisions/adr-20260318-core-infra-datastore-eventbus.md`
  - для global UI events (`ui:bottom-tabs:hide/show`).
- `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md`
  - для `ModalDraftWrapper`, `forwardRef` handle API, `close != submit`.

---

## Integration points

- `satib/screens/Home/Home.connected.tsx`
  - использует `useModalVisible`
  - рендерит `PaymentMethodModal` рядом с `HomeView`
  - агрегирует draft-поля (`onMethodChange`, `onBonusChange`) и обрабатывает `onSubmit` на screen-уровне
  - использует `useModalVisible` из `@/wrapper/Modal/action.modal` (без импорта gesture-wrapper в connected)

- `satib/screens/Home/Home.screen.tsx`
  - содержит кнопку `testID='home-open-payment-modal-button'`
  - кнопка закреплена у низа и не перекрывается таббаром
  - action в `AppHeader` также открывает модалку (`home-payment-method-button`)

- `satib/components/Modal/PaymentMethodModal/*`
  - `*.connected.tsx`: `forwardRef` + draft orchestration через `ModalDraftWrapper`
  - `*.screen.tsx`: presentation + использование `Typography` + молекулы `SmoothToggleSwitch`
  - `*.styles.ts`: визуальная подгонка под референс (completed in code pass)
  - `*.fixture.tsx`: Cosmos scenarios (расширяются)

- `satib/components/Molecules/SmoothToggleSwitch/*`
  - новый shared component (Reanimated-driven animation)
  - fixed-size animated switch: `36x22`, thumb `16`, timing `180ms`

- `satib/wrapper/Modal/draft.modal.tsx`
  - generic `ModalDraftWrapper<TDraft>`
  - `ModalDraftHandle<TDraft>`: `open/close/reset/submit/getDraft`
  - `ModalGuardResult`: guard-contract

- `satib/wrapper/Modal/wrapper.gesture.tsx`
  - bottom-sheet pan thresholds (`activeOffsetY`, `failOffsetX`) для предотвращения перехвата обычных tap по CTA.

---

## API (component contract)

### `PaymentMethodModal`

Рендерится так:

- `visible: boolean`
- `onClose(): void`
- `walletAmount: number`
- `bonusAmount: number`
- `payAmount: number`
- `onMethodChange?: (methodId: string) => void`
- `onBonusChange?: (next: boolean) => void`
- `onSubmit?: (payload: { methodId: string | null; bonusEnabled: boolean; payAmount: number }) => void`
- `onPay?: (payload: { methodId: string | null; bonusEnabled: boolean; payAmount: number }) => void` (backward compatibility)
- `guard?: (draft) => { ok: true } | { ok: false; reason: string }`

### `SmoothToggleSwitch`

Рендерится так:

- `value: boolean`
- `onValueChange(nextValue: boolean): void`
- `testID?: string`
- `disabled?: boolean`

Поведение:

- Анимация thumb + трека реализована через `react-native-reanimated`.

### `ModalDraftWrapper<TDraft>`

- `ref` API:
  - `open(initialDraft?)`
  - `close()`
  - `reset()`
  - `submit(): boolean`
  - `getDraft(): TDraft`
- semantics:
  - `close` никогда не отправляет данные наверх
  - `submit` проходит через guard и только потом вызывает `onSubmit`

---

## Error model

- Если guard вернул `ok: false`, submit не вызывает `onSubmit/onPay`.
- Если `onSubmit/onPay` не передан, модалка не должна падать.
- Runtime pluralization: используется безопасный fallback без `Intl.PluralRules` в Expo Go.
- Для bottom-sheet tap по CTA не должен конфликтовать с swipe-close gesture.

---

## Logging / Observability

- На текущей итерации логирование не добавляется.
- В будущем: можно логировать события `payment_modal_open`, `payment_method_select`, `payment_bonus_toggle`, `payment_modal_pay` без чувствительных данных.

---

## Test plan

- Jest:
  - `PaymentMethodModal.integration.test.tsx`:
    - submit payload
    - `close != submit`
    - guard-fail path
  - `wrapper/Modal/draft.modal.test.tsx`:
    - handle API (`open/getDraft/submit`)
    - guard-block behavior
    - close semantics
  - `RootNavigator.bottomTabs.test.tsx`:
    - events `ui:bottom-tabs:hide/show` переключают таббар
  - тест `SmoothToggleSwitch`:
    - initial render (checked=false/true)
    - `press` вызывает `onValueChange`
    - `disabled` не вызывает `onValueChange`

- React Cosmos:
  - `Default`, `WithoutBonus`, `GuardBlocked`, `PreselectedMethod`, `LargeAmounts`
  - `PaymentMethodModal.fixture.test.tsx`: smoke check ключей fixture + guard-blocked state

- Ручная проверка:
  - открыть модалку с кнопки у низа
  - подтвердить плавность анимации toggle на разных тапах (быстрые клики)
  - проверить, что кнопка у низа не перекрывается таббаром.

---

## Execution status

- Интеграция модалки в `Home`: ✅
- Вынесение `SmoothToggleSwitch`: ✅
- `Typography` в modal screen: ✅
- SVG icons + assets layer: ✅
- Props-driven amounts + callbacks: ✅
- Bottom tabs hide/show через EventBus + hook: ✅
- `ModalDraftWrapper` (`forwardRef`) + guard + submit/close semantics: ✅
- Cosmos fixture-matrix expansion (`M22-M25`): ✅
- Bottom-sheet interaction hardening (tap submit vs pan gesture): ✅
- Визуальное совпадение с референсом (`M5`): ✅
- Финальный iOS pass (`M8`): 🟡 pending (manual QA)

---

## Sync Update (2026-03-24): Payment icons source-of-truth hardening

### Context

После декомпозиции wallet/modal слоёв проявилась runtime-регрессия Metro: `Unable to resolve module ./WalletPaymentIcon` из `satib/assets/icons/payment/index.ts`. Причина — индекс продолжал экспортировать component-files, которые были удалены после перехода на единый icon-renderer.

### Implemented fix

- Зафиксирован единый контракт рендера иконок: `renderPaymentMethodIcon(id)` в `satib/assets/icons/payment/paymentMethodIcons.tsx`.
- Удалены битые экспорты из `satib/assets/icons/payment/index.ts` (несуществующие `WalletPaymentIcon`, `PaynetPaymentIcon`, `ClickPaymentIcon`, `PaymePaymentIcon`).
- `MyWallet.connected` и `PaymentMethodModal.connected` синхронизированы на один путь получения иконок (через `renderPaymentMethodIcon`), без прямых импортов удалённых icon-компонентов.
- Иконки, используемые в modal-domain, остаются совместимы с текущим SVG-источником (`PaymentMethodModal/svg.tsx`) и отображаются как ReactNode в контрактах modal/wallet.

### Validation

- `ReadLints` по затронутым файлам: без новых ошибок.
- Поиск по репозиторию не находит оставшихся импортов удалённых payment icon components.

### Follow-up

- Pending остаётся manual iOS verification (`M8`) для визуального подтверждения pixel-level соответствия иконок в `PaymentMethodModal` и `MyWallet`.

---

## Sync Update (2026-03-25): MyWallet top-up browser return flow + loading/error UX

### Context

Пользовательский сценарий для `MyWallet` требовал end-to-end UX при пополнении:
- после подтверждения оплаты открывать браузер (приоритетно Google Chrome);
- после возврата в приложение показывать success-модалку;
- во время выполнения блокировать изменения параметров пополнения (с сохранением scroll).

### Implemented fix

- В `MyWallet.connected` добавлен async flow submit:
  - open URL в `googlechrome://...` (если доступно),
  - fallback в `https://...`,
  - отслеживание возврата через `AppState` (`background -> active`),
  - on-return success: `StatusModal` (`Пополнение успешно`, `Проверьте баланс`).
- Добавлен fail-safe path:
  - если URL не открылся или возврат не произошел в timeout (90s), показывается `ActionModal` с `Повторить/Отмена`.
- Добавлен loading contract для wallet UI:
  - `isLoading` проброшен в view/организмы/молекулы;
  - блокированы input/chips/method-select + кнопка top-up (`disabled`);
  - добавлено визуальное затемнение контента;
  - в footer-кнопке показывается `ActivityIndicator + "Загрузка..."`.

### Validation

- Lints: `ReadLints` по измененным wallet-файлам — без новых ошибок.
- Tests:
  - `screens/MyWallet/MyWallet.connected.test.tsx` ✅
  - `components/Modal/PaymentMethodModal/PaymentMethodModal.integration.test.tsx` ✅
  - `components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.test.tsx` ✅

### Follow-up

- Pending остаётся device-level manual QA checklist (iOS/Android):
  - Chrome deep-link availability,
  - browser fallback,
  - success/error modal branches after return.

