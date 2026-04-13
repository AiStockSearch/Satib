# ADR-20260413 — Paid Services Promotion: top-days modal and package options

## Status

Accepted

## Context

На шаге **«Продвижение»** нужно выбрать длительность услуги **«Поднятие в топ»** с понятной ценой за первый день. Ранний UI использовал чипы и кнопку «Применить» внутри экрана; возникали проблемы **наложения** поверх таббара и неоднозначный UX. Домен допускал только `[3, 7, 14]` дней, что не совпадало с продуктовым макетом (6 пакетов).

## Decision

1. **Каталог пакетов** хранить в `satib/screens/PaidServices/domain/promotionDraft.ts` как константу **`PAID_SERVICES_TOP_DAY_OPTIONS`** (`{ days, firstDayPriceSom }[]`), производный **`PAID_SERVICES_TOP_DAY_CHOICES`** и проверку **`isPromotionStepReadyForNext`** через membership в этом каталоге.

2. **Модалка выбора** — отдельный компонент **`TopDaysModal`** на **`react-native` `Modal`**, нижний лист: заголовок, «Закрыть», список **карточек**; **`onPick(days)`** атомарно обновляет `draft.top.days` и закрывает модалку (**без** отдельной кнопки «Применить»).

3. **Открытие модалки** только из **`onOpenTopDaysModal`** (тап по строке «Количество дней»), **не** при первом включении тумблера «Поднятие в топ».

4. При **`onCloseTopDaysModal`** сбрасывать **`pendingTopDays`** в `undefined`, чтобы выделение в модалке не расходилось с `draft.top.days`.

## Options Considered

1. **Inline absolute overlay** внутри экрана  
   Плюс: меньше кода.  
   Минус: z-order с таббаром и посторонними элементами; сложнее гарантировать «поверх всего».

2. **RN `Modal` + bottom sheet** (chosen)  
   Плюс: нативный слой модальности, предсказуемое поведение на iOS/Android.  
   Минус: чуть больше boilerplate (backdrop + sheet).

3. **Отдельный экран-роут для выбора дней**  
   Плюс: изоляция.  
   Минус: тяжелее для «одного select»; лишняя навигация в flow оплаты.

## Consequences

### Positive

- Единый источник правды по **допустимым** дням для валидации «Далее».
- UX «один тап — выбрано» согласован с макетом списка карточек.
- Меньше рассинхронов `pending`/`draft` после dismiss.

### Negative / Follow-up

- Цены и набор дней — **мок** до контракта с API; при смене бэкенда обновлять только домен/маппинг VM.
- Локали **kk/tg/uz** для новых строк временно совпадают с **ru** — нужен отдельный переводческий проход.

## References

- `satib/screens/PaidServices/domain/promotionDraft.ts`
- `satib/screens/PaidServicesPromotion/components/TopDaysModal.tsx`
- `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx`
- `memory-bank/reflection/reflection-paid-services-promotion-step1-modals-locale-2026-04-13.md`
