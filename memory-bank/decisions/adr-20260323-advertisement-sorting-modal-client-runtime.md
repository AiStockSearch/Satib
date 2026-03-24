# ADR-20260323: Advertisement sorting modal — client runtime sorting strategy

## Status
Accepted

## Context

Для экрана `Advertisement` нужно было быстро внедрить UX сортировки через `SortingModal` без ожидания backend контракта сортировки и без изменения API слоя.
Одновременно требовалось:

- сохранить deterministic поведение списка,
- не ломать текущую пагинацию и screen composition,
- обеспечить тестируемость логики сортировки на уровне unit/integration.

## Decision

Выбран подход: **client-side sorting в connected-слое** с выделенным pure helper:

- `AdvertisementSortKey` как доменный контракт;
- mapping modal option id -> sort key в `Advertisement.connected`;
- `sortAdvertisements(items, sortKey)` в отдельном util;
- optional sortable fields (`createdAt`, `score`, `hasPhoto`) с fallback-поведением.

## Alternatives Considered

### Option 1: Server-side sorting через query params
- **Description:** передавать `sort` в backend и получать отсортированные данные с сервера.
- **Pros:** единая сортировка по источнику данных, лучше для больших списков и API pagination.
- **Cons:** требует backend изменений и согласования контракта; блокирует быстрый UX rollout.

### Option 2: Client-side sorting helper в connected (chosen)
- **Description:** сортировать локальный каталог на клиенте, хранить выбранный sort key в state экрана.
- **Pros:** быстрый rollout, независимость от backend, высокая тестируемость.
- **Cons:** риск рассинхронизации при будущем server pagination; ограничение по масштабу данных.

### Option 3: Гибрид (client pre-sort + server canonical sort)
- **Description:** временно сортировать локально, затем мигрировать на server-side при готовности API.
- **Pros:** плавный переход.
- **Cons:** двойная логика и риск дрейфа поведения в период миграции.

## Consequences
- **Positive:** sorting flow доставлен быстро; логика изолирована и покрыта тестами; UI и modal интегрированы без архитектурной ломки.
- **Negative:** текущая сортировка валидна только для локального каталога и не является серверным источником правды.
- **Risks:** при переходе на реальное API list потребуется синхронизация с server-side sorting и пересмотр pagination semantics.

## References
- RFC: `memory-bank/rfc/rfc-advertisement-sorting-modal-2026-03-23.md`
- Reflection: `memory-bank/reflection/reflection-advertisement-sorting-modal-2026-03-23.md`
- Code:
  - `satib/screens/advertisement-screen/Advertisement.connected.tsx`
  - `satib/screens/advertisement-screen/Advertisement.sorting.utils.ts`
  - `satib/types/advertisementScreen.types.ts`
  - `satib/components/Modal/SortingModal/*`
