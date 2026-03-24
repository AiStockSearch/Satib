# R&D: Universal Search Modal Runtime Trade-offs

## Problem

Нужно было выбрать реалистичный способ remote orchestration для первого продового сценария и минимально-инвазивно внедрить observability.

## Compared Approaches

### 1) Internal orchestration inside modal component
- **Pros:** простая интеграция для экранов.
- **Cons:** компонент разрастается, хуже переиспользование, сложнее тестировать network race.

### 2) External orchestration in connected + presentational modal (**chosen**)
- **Pros:** чистая архитектура, deterministic тесты, гибкость по источникам данных.
- **Cons:** больше кода в каждом интеграторе до выноса shared hook.

### 3) Centralized store orchestration (RTK/Effector) на первом шаге
- **Pros:** единое место для remote state.
- **Cons:** избыточно для первого интеграционного цикла, увеличивает scope задачи.

## Evaluation Criteria

- Соответствие ADR boundary (`UI vs data orchestration`)
- Тестируемость edge cases (stale responses, load-more gating)
- Скорость внедрения без регрессии `SortingModal`
- Готовность к будущей аналитике

## Recommendation

Использовать подход 2:
- current: external orchestration per connected;
- next: выделить shared hook `useRemoteSearchModal` после 2-3 интеграций.

## Implementation Findings

- Latest-only guard через `requestId` в connected закрыл stale response сценарий.
- No-op analytics adapter дал безопасный контракт событий без SDK lock-in.
- На этом этапе RTK/Effector интеграция не обязательна и может быть отложена.

## Future Work

- Вынести remote orchestration в shared hook.
- Добавить debounce policy (ms + cancel semantics) как переиспользуемый util/hook.
- Расширить close reasons (`backdrop`) на уровне `ModalWrapper` интеграции.
