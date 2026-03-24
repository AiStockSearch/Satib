# Creative Plan: PaymentMethodModal (SVG + plural + bottom-tabs visibility)

**Task ID**: `payment-method-modal-smooth-toggle`  
**Date**: 2026-03-23  
**Phase**: PLAN (creative)

---

## Input

Новые требования:

- Иконки методов оплаты должны быть SVG.
- Для кошелька сумма передается через props.
- Бонусы также через props, с корректным склонением/pluralization в RU и других локалях Lingui.
- Все действия через callbacks.
- При открытии любой модалки скрывать нижний таббар, при закрытии показывать обратно.
- Механизм через глобальный event-emitter + отдельный кастомный hook `visible/invisible`.

---

## Existing Decisions Reused

- ADR `adr-20260318-core-infra-datastore-eventbus.md` уже фиксирует `EventBus` как базовый runtime-паттерн.
- Для текущей задачи не требуется новый ADR на сам факт использования event-bus; требуется только UI-level контракт событий.

---

## Options

### Option A: Только проп-дриллинг + локальный state в RootNavigator

**Как:** прокидывать `isBottomTabsVisible` через навигационный слой и callbacks из каждого экрана.

**Плюсы:**
- минимальная инфраструктура
- просто дебажить в одном дереве

**Минусы:**
- высокий coupling экранов и root-слоя
- трудно масштабируется на “любые модалки”
- много boilerplate

### Option B: EventBus + hook `useBottomTabsVisibility` (RECOMMENDED)

**Как:** единый канал UI-событий:
- `ui:bottom-tabs:hide`
- `ui:bottom-tabs:show`

RootNavigator подписывается и меняет `AppBottomTabsRef.setVisible`.
Модалки вызывают hook:
- `hideBottomTabs()`
- `showBottomTabs()`

**Плюсы:**
- decoupled
- масштабируется на любые модалки/flow
- соответствует принятой event-bus архитектуре

**Минусы:**
- нужен контроль cleanup подписок
- нужен единый naming contract событий

### Option C: Прямой вызов `appBottomTabsRef` из модалок

**Как:** модалки импортируют `appBottomTabsRef` и вызывают `setVisible`.

**Плюсы:**
- быстро и мало кода

**Минусы:**
- жесткая связность UI-компонента с root ref
- плохая тестопригодность
- антипаттерн для переиспользуемых молекул/организмов

---

## Recommendation

Выбрать **Option B**:

1. EventBus-события для видимости таббара.
2. Hook `useBottomTabsVisibility` как единственная public API точка для UI.
3. RootNavigator подписывается на события и управляет `AppBottomTabs`.

Это наименее связанный и наиболее масштабируемый вариант.

---

## Proposed Contracts

### Payment modal props

- `walletAmount: number`
- `bonusAmount: number`
- `bonusEnabled: boolean`
- `onBonusChange(next: boolean): void`
- `onMethodChange(methodId: string): void`
- `onPay(payload): void`
- `onClose(): void`

### SVG icons

- `PaymentMethodItem.icon: React.ReactNode` (или `iconSource` + mapper)
- Для кошелька оставить существующую иконку кошелька.

### Pluralization (Lingui)

- Для бонусов использовать `plural` macro (не ручное склонение строкой):
  - RU и прочие локали обслуживаются каталогами Lingui.

### Bottom tabs visibility events

- `ui:bottom-tabs:hide`
- `ui:bottom-tabs:show`

Hook:
- `useBottomTabsVisibility() => { hideBottomTabs, showBottomTabs }`

---

## Implementation Plan (micro)

1. Перевести `PaymentMethodModal` на пропсы сумм/бонусов + callbacks.
2. Подключить pluralization через Lingui macro `plural`.
3. Ввести SVG contract для методов оплаты и обновить default mapping.
4. Добавить UI event types для bottom-tabs visibility в event bus.
5. Реализовать `useBottomTabsVisibility`.
6. Подписать `RootNavigator` на события hide/show.
7. В `ModalWrapper` (или в конкретных modal-connected слоях) вызывать hide/show на open/close.
8. Добавить integration tests:
   - modal payload and plural label rendering
   - event bus -> bottom tabs visible state toggling.

---

## Risks & Mitigations

- **Риск:** “show” не вызовется при раннем unmount.
  - **Митигируем:** cleanup `useEffect(() => hide; return show)`.
- **Риск:** рассинхрон локалей в plural.
  - **Митигируем:** только через Lingui `plural`, без ручных шаблонов.
- **Риск:** event naming drift.
  - **Митигируем:** вынести event constants в `core/events/events.types.ts`.

---

## Out of Scope (Backlog)

- Глобальная миграция всех существующих переключателей/модалок на новый visibility hook.
- Полный дизайн-токенайзинг цветов/spacing для этого модального семейства.

---

## Creative Addendum: Modal Draft Wrapper (forwardRef + guards)

### Input (new)

- Нужен общий wrapper для модалок с `React.forwardRef`.
- Разделить семантику:
  - `onClose`: только закрытие, без отправки данных;
  - `onSubmit`: отправка данных наверх.
- Нужен guard перед submit.
- При большом числе модалок агрегировать payload на screen-уровне, а в connected передавать только необходимое.

### Options

#### Option A: keep current local state in each connected modal
- Плюсы: быстрый rollout без нового слоя.
- Минусы: нет единого API; при росте количества модалок возрастает дублирование.

#### Option B: generic `ModalDraftWrapper` + `forwardRef` + guard (RECOMMENDED)
- Плюсы:
  - единый imperative API (`open/close/reset/submit/getDraft`);
  - единый контракт submit/close;
  - проще orchestration нескольких модалок на одном screen;
  - тестируемый guard-path.
- Минусы:
  - новый shared abstraction и миграция существующих модалок.

#### Option C: global modal draft store
- Плюсы: полная централизация.
- Минусы: перегрузка архитектуры для локальных UI-flow.

### Recommendation

Выбрать **Option B** и закрепить через ADR:
- `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md`

### Guard contract (target)

- `guard(draft) => { ok: true } | { ok: false; reason: string }`
- `submit()`:
  - если guard fail -> не вызывает `onSubmit`;
  - если guard pass -> вызывает `onSubmit(draft)` и закрывает модалку.

---

## Creative Addendum: React Cosmos modal examples

### Input (new)

Нужно добавить несколько Cosmos-примеров для быстрой проверки модалок без запуска полного flow экрана.

### Options

#### Option A: только 2 базовых fixture (`Default`, `WithoutBonus`)
- Плюсы: минимум работ.
- Минусы: не покрывает guard/submit semantics и edge-cases.

#### Option B: расширенная fixture-матрица (RECOMMENDED)
- Состояния:
  - `Default` (wallet disabled + бонусы on),
  - `WithoutBonus` (toggle off),
  - `GuardBlocked` (submit disabled logic через guard),
  - `PreselectedMethod` (например `payme`),
  - `LargeAmounts` (проверка форматирования/переполнения текста).
- Плюсы: хороший visual smoke и быстрый регресс-контроль.
- Минусы: больше fixture-кода.

#### Option C: отдельный showcase экран в Cosmos для всех модалок
- Плюсы: единая “галерея” модалок.
- Минусы: выше поддержка, риск дублирования с локальными fixture.

### Recommendation

Выбрать **Option B**:
- держать fixture рядом с компонентом (`PaymentMethodModal.fixture.tsx`);
- использовать default export object с несколькими сценариями;
- для сценариев submit/guard добавить тест-кнопки/стейт без навигации.

### Acceptance targets (for `/build`)

- не менее 5 fixture-сценариев для `PaymentMethodModal`;
- стабильные `testID` для интерактивных элементов;
- отдельный smoke-run в Cosmos + фиксация в `tasks.md`.

