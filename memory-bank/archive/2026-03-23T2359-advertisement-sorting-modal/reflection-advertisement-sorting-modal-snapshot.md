# Snapshot: Reflection advertisement-sorting-modal (2026-03-23)

Source: `memory-bank/reflection/reflection-advertisement-sorting-modal-2026-03-23.md`

## Key Points
- Реализован client-side sorting flow в `Advertisement`.
- `SortingModal` интегрирован, label обновляется по выбранной сортировке.
- Добавлены unit/integration тесты и maestro flow.
- Выявлены риски: server/client sorting drift и testID drift с `.maestro`.
- Следующий шаг: ручной QA (`M7`) на iOS/Android.
