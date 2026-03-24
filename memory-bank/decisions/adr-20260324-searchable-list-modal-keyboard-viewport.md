# ADR-20260324: SearchableListModal keyboard viewport stabilization

## Status
Accepted

## Context
`SearchableListModal` в long-list сценариях с открытой клавиатурой демонстрировал несколько UX-регрессий: обрезание последних элементов списка, нестабильное положение header/close, и flicker при focus/blur input. Причина — конкурирующее keyboard-компенсирование на уровне wrapper (bottom-sheet gesture layer) и на уровне screen.

Требование: сохранить предсказуемую высоту модального контейнера и адаптировать только scrollable region списка при открытой клавиатуре.

## Decision
Принят подход “single-source keyboard handling в screen list viewport”:
- фиксировать высоту модального контейнера контрактом (для этого follow-up — 0.82 от экрана),
- не поднимать весь bottom-sheet при клавиатуре через wrapper padding/translate compensation,
- уменьшать доступную высоту только для `FlatList` на высоту клавиатуры + добавлять keyboard-aware `paddingBottom`.

## Alternatives Considered

### Option 1: Компенсировать клавиатуру на уровне wrapper (bottom-sheet animated padding)
- **Description:** учитывать keyboard inset в `ModalGestureClose` и сдвигать/расширять контейнер.
- **Pros:** единая логика для всех модалок.
- **Cons:** конфликтует с screen-level расчетами, вызывает flicker и нестабильность safe-area при динамической клавиатуре.

### Option 2: Компенсировать клавиатуру на уровне `SearchableListModal` (выбранный)
- **Description:** контейнер статичен, уменьшается только viewport списка.
- **Pros:** предсказуемый header, проще дебажить, минимальный риск для других модалок.
- **Cons:** часть логики пока локальна для одной модалки, нужен дальнейший вынос в shared helper.

### Option 3: Полный переход на KeyboardAvoidingView-only стратегию
- **Description:** полагаться только на `KeyboardAvoidingView`, без явного расчета list height.
- **Pros:** меньше custom-кода.
- **Cons:** недостаточно детерминированно для long-list + bottom-sheet, слабый контроль last-item visibility.

## Consequences
- **Positive:** убран flicker, header/close остаются в безопасной области, нижние элементы списка доступны при открытой клавиатуре.
- **Negative:** keyboard math сосредоточен в screen и требует последующей унификации между модалками.
- **Risks:** пока не закрыт callback-hardening microtask `M7`; возможны edge-регрессии в submit semantics при будущих правках.

## References
- RFC: `memory-bank/rfc/rfc-modal-system-unification-2026-03-24.md`
- Reflection: `memory-bank/reflection/reflection-searchable-list-modal-followup-2026-03-24.md`
- Code:
  - `satib/components/Modal/SearchableListModal/SearchableListModal.screen.tsx`
  - `satib/components/Modal/SearchableListModal/SearchableListModal.styles.ts`
  - `satib/wrapper/Modal/wrapper.gesture.tsx`
  - `satib/wrapper/Modal/styles.tsx`
