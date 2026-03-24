# Snapshot: RFC Modal System Unification (SearchableList follow-up section)

Source: `memory-bank/rfc/rfc-modal-system-unification-2026-03-24.md`

## Sync Update (2026-03-24): SearchableListModal Follow-up

### Context
- На длинных списках при активной клавиатуре header мог уходить в unsafe-area.
- Нижние элементы списка визуально обрезались.
- В `multi` режиме требовалось regrouping поведение.

### Implemented
- Убрана конфликтующая keyboard компенсация на wrapper-уровне.
- `FlatList` оставлен единственной scrollable областью с keyboard-aware высотой.
- Реализованы секции `Выбрано` / `Не выбрано` и deterministic regrouping.

### Validation
- `SearchableListModal.fixture.test.tsx` ✅
- `wrapper/Modal/wrapper.modal.test.tsx` ✅
- `components/Modal/modal-fixtures.smoke.test.tsx` ✅
- `ReadLints` по затронутым путям ✅

### Remaining
- Pending: callback-focused edge coverage (`M7`) для `onChangeSelection` / `onSubmitSelection`.
