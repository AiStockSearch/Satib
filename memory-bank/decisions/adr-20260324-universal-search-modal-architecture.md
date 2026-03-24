# ADR-20260324: Universal Search Modal Architecture

## Status
Accepted

## Context

В проекте уже есть `SortingModal`, но он покрывает узкий single-select сценарий и не подходит для:
- универсального поиска;
- multi-select;
- remote режима с внешней пагинацией и retry.

Требование: внедрить reusable модалку поиска без регрессии текущего `SortingModal` API и поведения в `Advertisement`.

## Decision

1. Ввести новый компонент `SearchableListModal` как основной reusable primitive для выбора с поиском.
2. Оставить `SortingModal` как backward-compatible адаптер над `SearchableListModal`.
3. В remote режиме оркестрация данных (`query`, `items`, `loading`, `error`, `hasMore`, race-safe guard) полностью во внешнем connected-слое; модалка остается UI+events.

## Consequences

### Positive
- Переиспользуемый контракт для разных фич (categories, brands, filters, jobs).
- Сохранение совместимости со старым API `SortingModalProps`.
- Чистое разделение ответственности (UI vs data orchestration).

### Negative
- Появляется временное дублирование (`SortingModal` + `SearchableListModal`) до полной миграции.
- Необходим отдельный regression слой тестов для compat-адаптера.

## Alternatives Considered

1. Расширить `SortingModal` до универсального компонента  
   - Отклонено: высокий риск сломать текущие сценарии и усложнить поддержку legacy API.

2. Держать логику remote внутри модалки  
   - Отклонено: смешение UI и network lifecycle, хуже тестируемость и повторное использование.

