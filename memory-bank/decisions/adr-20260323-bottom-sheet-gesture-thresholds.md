# ADR-20260323: Bottom-sheet gesture thresholds for reliable CTA taps

## Status
Accepted

## Context

В `PaymentMethodModal` (bottom-sheet) обнаружен UX-дефект: нажатие по CTA `Оплатить` в ряде случаев не срабатывало, если пользователь делал минимальный вертикальный сдвиг пальца.  
Причина: pan gesture распознаватель для swipe-close слишком рано активировался и перехватывал взаимодействие, конкурируя с press-событием кнопки.

## Decision

Добавить пороги активации/фейла pan gesture в `ModalGestureClose`:

- `activeOffsetY([-12, 12])`
- `failOffsetX([-20, 20])`

Это откладывает активацию swipe-close до осознанного жеста и сохраняет стабильные tap-события для CTA.

## Alternatives Considered

### Option 1: Отключать swipe-close для всех modal CTA экранов
- **Description:** полностью убрать pan gesture в bottom-sheet.
- **Pros:** гарантированно не мешает tap.
- **Cons:** потеря UX-паттерна swipe-to-close, регресс по ожидаемому поведению модалки.

### Option 2: Тонкая настройка gesture thresholds (chosen)
- **Description:** оставить swipe-close, но задать пороги, чтобы микро-движения не считались gesture.
- **Pros:** сохраняется UX swipe-close, минимальные изменения, локальный фикс без новых зависимостей.
- **Cons:** значения порогов могут потребовать дополнительной калибровки на разных устройствах.

### Option 3: Перевести CTA в отдельный gesture handler приоритет
- **Description:** вводить более сложную схему конкурирующих gesture handler’ов и приоритетов.
- **Pros:** гибкий контроль сложных взаимодействий.
- **Cons:** заметный рост сложности, высокий риск побочных эффектов в других модалках.

## Consequences

- **Positive:** tap по `Оплатить` стабилен; swipe-close остается доступным.
- **Negative:** появляется параметрическая чувствительность (threshold tuning).
- **Risks:** при изменении layout/анимаций может потребоваться пересмотр порогов.

## References

- RFC: `memory-bank/rfc/rfc-payment-method-modal-and-smooth-toggle-2026-03-23.md`
- Related ADR: `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md`
- Code:
  - `satib/wrapper/Modal/wrapper.gesture.tsx`
  - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.screen.tsx`
  - `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.tsx`
