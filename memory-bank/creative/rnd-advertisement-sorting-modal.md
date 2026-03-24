# R&D: Advertisement sorting modal strategy

## Goal
Выбрать устойчивый способ внедрения сортировки объявлений с modal UX, учитывая текущие ограничения (нет backend contract на сортировку в active scope).

## Approaches Compared

### Approach 1: Server-side sorting only
- **Description:** сортировка полностью на API стороне через query params.
- **Stack/Technology:** backend endpoint contract + client request params.
- **Trade-offs:** каноничный результат для pagination, но медленный rollout и зависимость от backend readiness.

### Approach 2: Client-side sorting in connected + pure helper (chosen)
- **Description:** хранить `selectedSortKey` в state экрана, сортировать локальный каталог через pure util.
- **Stack/Technology:** TypeScript type contract + deterministic comparator helpers + Jest tests.
- **Trade-offs:** быстрый delivery и простая тестируемость, но риск рассинхронизации при переходе на server pagination.

### Approach 3: Hybrid migration path
- **Description:** временно client-side, затем переключение на server-side при появлении API.
- **Stack/Technology:** feature flag/dual logic.
- **Trade-offs:** гибко, но повышает сложность поддержки в переходный период.

## Comparison (Go/Infrastructure)

| Criteria        | Approach 1 | Approach 2 | Approach 3 |
|----------------|------------|------------|------------|
| Performance    | High (server indexed) | Medium (client list sized) | Medium |
| Complexity     | Medium-High | Low | High |
| Maintainability| High (single source) | Medium | Low-Medium |
| Scalability    | High | Medium | Medium |

## Recommendation
Для текущего этапа выбрать **Approach 2**: client-side sorting helper в `Advertisement.connected`, потому что это минимальный риск и быстрый путь к рабочему UX.

Условие продолжения: при вводе real API pagination перейти к Approach 1 (server-side canonical sort), сохранив текущий UI contract (`SortingModal` + `AdvertisementSortKey`) как presentation-layer API.

## References
- RFC: `memory-bank/rfc/rfc-advertisement-sorting-modal-2026-03-23.md`
- ADR: `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`
- Code:
  - `satib/screens/advertisement-screen/Advertisement.sorting.utils.ts`
  - `satib/screens/advertisement-screen/Advertisement.connected.tsx`
