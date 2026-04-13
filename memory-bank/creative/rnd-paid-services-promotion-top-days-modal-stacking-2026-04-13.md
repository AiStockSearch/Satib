# R&D — Paid Services Promotion: modal stacking for top-days picker

**Дата:** 2026-04-13  
**Связано с:** `paid-services-promotion-step1-modals-locale-2026-04-13`

## Problem

Выбор «количество дней» должен показываться **поверх** основного UI, включая **floating tab bar** и скролл списка услуг. Реализация через `View` + `StyleSheet.absoluteFillObject` внутри иерархии экрана давала риск **визуального «протекания»** (чужие слои, hit-testing).

## Options Evaluated

### A) Absolute overlay внутри `PaidServicesPromotion` root

- **Плюсы:** нет дополнительного native modal layer; полный контроль стилей.
- **Минусы:** зависимость от z-index родителей; таббар/другие native-слои могут оказаться выше; сложнее обеспечить одинаковое поведение iOS/Android.

### B) `react-native` `Modal` (`transparent`, bottom sheet)

- **Плюсы:** отдельное окно в native window hierarchy; предсказуемое перекрытие таббара; `onRequestClose` на Android.
- **Минусы:** нужно явно стилизовать scrim + sheet; тесты — мок/интеграция с `Modal`.

### C) `@gorhom/bottom-sheet` (или аналог)

- **Плюсы:** жесты, snap points, accessibility patterns из коробки.
- **Минусы:** новая зависимость / размер бандла; избыточно для статического списка из 6 карточек.

## Recommendation

**Вариант B** — `Modal` + нижний лист + `Pressable` scrim с `modalWrapperOverlayScrim`. Для списка из шести пунктов без сложных жестов — оптимальный баланс **надёжности stacking** и **стоимости внедрения**.

## Implementation Notes

- `testID` на scrim (`…-modal-backdrop`) и на кнопку «Закрыть» — раздельные тесты.
- При смене дизайна на «центрированная карточка» Modal остаётся; меняется только layout sheet.

## Trade-offs Accepted

- Меньше «магии» gesture-handler, больше ручной вёрстки списка — приемлемо для v1.
