# R&D: Universal Search Modal (local + remote)

## Goal

Определить безопасный и масштабируемый паттерн для модалки поиска с поддержкой:
- local filtering;
- remote querying + load more;
- single-select и multi-select.

## Compared Approaches

### A) Single component with internal network state
- **Pros**: меньше кода в интеграции.
- **Cons**: сложный state-machine в UI, race conditions, слабая переиспользуемость, сложные тесты.

### B) UI-only modal + external connected orchestration (**chosen**)
- **Pros**: чистые границы ответственности, проще тестировать, удобно переиспользовать.
- **Cons**: немного больше wiring в connected-слое.

### C) Keep `SortingModal` and add separate `RemoteSearchModal`
- **Pros**: минимальные изменения существующего кода.
- **Cons**: дублирование UI/логики, расходящиеся UX паттерны, дороже поддержка.

## Chosen Direction

Подход **B**: `SearchableListModal` как UI/event компонент, remote orchestration снаружи.

## Key Risks and Mitigations

1. **Stale responses in remote search**
   - Mitigation: latest-only guard / requestId check в connected.

2. **Long list performance**
   - Mitigation: `FlatList` or `ScrollPaginatedFlatList`, memoized `renderItem`, required `keyExtractor`.

3. **Ambiguous multi-select UX**
   - Mitigation: explicit submit action; close without submit does not emit payload.

4. **Compatibility regressions for SortingModal**
   - Mitigation: adapter layer + regression integration tests.

## Validation Plan

- Fixtures: local/remote/loading/empty/error/long-list/multi.
- Integration tests:
  - single select auto-close;
  - multi submit;
  - remote callbacks loadMore/retry;
  - disabled item guard.

