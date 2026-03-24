# R&D: PaymentMethodModal interactions (tap CTA vs swipe-close)

## Goal

Определить устойчивый способ совместить два UX-паттерна в bottom-sheet:
- надежный tap по CTA кнопке;
- gesture закрытие свайпом вниз.

## Approaches Compared

### Approach 1: Disable swipe-close for modal
- **Description:** отключить pan gesture полностью, закрывать только по кнопке/бекдропу.
- **Stack/Technology:** существующий `ModalWrapper` без `ModalGestureClose`.
- **Trade-offs:** максимально стабилен tap; теряется ожидаемый мобильный UX свайпа.

### Approach 2: Keep swipe-close with gesture thresholds (chosen)
- **Description:** оставить `ModalGestureClose`, но задать `activeOffsetY` и `failOffsetX`.
- **Stack/Technology:** `react-native-gesture-handler`, `react-native-reanimated`.
- **Trade-offs:** сохраняется UX свайпа и стабильный tap; требуется тюнинг порогов.

### Approach 3: Advanced gesture arbitration
- **Description:** настроить сложные конкурентные жесты (приоритеты, simultaneous handlers) между CTA и sheet-pan.
- **Stack/Technology:** расширенное использование RNGH gesture composition.
- **Trade-offs:** гибко, но дорого по сложности и поддержке для текущего масштаба задачи.

## Comparison (Go/Infrastructure)

| Criteria         | Approach 1 | Approach 2 | Approach 3 |
|-----------------|------------|------------|------------|
| Performance     | High       | High       | Medium     |
| Complexity      | Low        | Low-Medium | High       |
| Maintainability | Medium     | High       | Low        |
| Scalability     | Medium     | High       | Medium     |

## Recommendation

Выбран **Approach 2** как лучший баланс UX и простоты поддержки:
- минимальный change-set;
- без архитектурных перестроек;
- сохраняется swipe-close;
- устраняется основной user-facing дефект с CTA tap.

## References

- `satib/wrapper/Modal/wrapper.gesture.tsx`
- `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.fixture.tsx`
- `memory-bank/decisions/adr-20260323-bottom-sheet-gesture-thresholds.md`
