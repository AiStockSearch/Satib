# R&D: SearchableListModal keyboard behavior

## Goal
Определить устойчивую стратегию отображения `SearchableListModal` при открытой клавиатуре для длинных списков: без смещения header под safe-area и без потери видимости последних элементов.

## Approaches Compared

### Approach 1: Wrapper-first keyboard compensation
- **Description:** компенсация клавиатуры в `ModalWrapper`/gesture слое (animated padding/translate).
- **Stack/Technology:** `react-native-reanimated`, keyboard listeners в wrapper.
- **Trade-offs:** глобально удобно, но сложно локально контролировать list viewport; риск конфликта с screen-level логикой.

### Approach 2: Screen-level list viewport compensation (selected)
- **Description:** контейнер модалки статичен, пересчитывается только доступная высота `FlatList` + keyboard-aware bottom padding.
- **Stack/Technology:** React state + `Keyboard` events в modal screen, `FlatList`.
- **Trade-offs:** лучший контроль UX конкретно для searchable списка; требует последующего выноса в shared helper.

### Approach 3: Pure KeyboardAvoidingView
- **Description:** управление layout только через `KeyboardAvoidingView` без явной математики списка.
- **Stack/Technology:** React Native `KeyboardAvoidingView`.
- **Trade-offs:** минимальный код, но слабая детерминированность для bottom-sheet + long-list сценариев.

## Comparison (Go/Infrastructure)

| Criteria        | Approach 1 | Approach 2 | Approach 3 |
|----------------|------------|------------|------------|
| Performance    | Medium     | High       | Medium     |
| Complexity     | High       | Medium     | Low        |
| Maintainability| Medium     | Medium     | Medium     |
| Scalability    | Medium     | High       | Low        |

## Recommendation
Выбрать **Approach 2** как основной для текущего follow-up: он дает наиболее предсказуемое поведение для реального UX-случая и минимизирует визуальные регрессии в header/list связке. На следующем шаге вынести формулы keyboard-aware viewport в shared утилиту, чтобы сохранить масштабируемость.

## References
- `satib/components/Modal/SearchableListModal/SearchableListModal.screen.tsx`
- `satib/wrapper/Modal/wrapper.gesture.tsx`
- `memory-bank/decisions/adr-20260324-searchable-list-modal-keyboard-viewport.md`
