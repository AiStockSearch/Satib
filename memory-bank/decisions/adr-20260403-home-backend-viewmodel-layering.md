# ADR-20260403: Home backend integration — слой view-model и границы data/domain

## Status

Accepted

## Context

Экран `satib/screens/Home` агрегирует несколько независимых источников (категории, рекомендации, лента объявлений, счётчик уведомлений). Ранее монолитный `useHomeBackendViewModel` усложнял тесты и повторное использование; требовались стабильные query keys с `market`/`locale`/`version` и предсказуемый retry/refetch.

## Decision

1. **Оркестратор** `useHomeBackendViewModel` только собирает контракт `HomeViewModel` и `BlocksStatusMap` из подхуков (`useHomeCategoriesData`, `useHomeAdsData`, `useHomeRuntimeSettings` и т.д.) с явными зависимостями.
2. **Data-слой** (`screens/Home/data/*`) содержит React Query-запросы и колбэки; **domain** (`screens/Home/domain/*`) — чистые мапперы и текстовые константы без React.
3. **Runtime:** `market` из `MarketContext`, `locale` из Lingui, версии API из `satib/api/config.ts` (`SATIB_API_VERSION_*`), без литералов в Home.
4. **Drill-down** категорий — отдельный экран `HomeSubcategories` с типизированными params в `RootStackParamList`.

## Alternatives Considered

### Option 1: Оставить монолитный view-model

- **Pros:** меньше файлов.
- **Cons:** рост сложности, хуже изоляция тестов; отклонено.

### Option 2: Перевести Home на RTK Query

- **Pros:** единый стиль с возможным legacy.
- **Cons:** проект стандартизирован на TanStack Query для satib; отклонено (см. RFC non-goals).

### Option 3: Один «god» hook для всех блоков без domain

- **Pros:** быстрее в краткосрочной перспективе.
- **Cons:** дублирование маппинга в UI; отклонено.

## Consequences

- **Positive:** проще добавлять блоки и писать интеграционные тесты; ясные границы для ревью.
- **Negative:** больше файлов и импортов; нужна дисциплина public API через `hooks/index.ts`.
- **Risks:** require-cycles при неаккуратных импортах из органа-виджетов; см. follow-up в reflection.

## References

- `satib/screens/Home/hooks/useHomeBackendViewModel.ts`
- `satib/screens/Home/data/*`, `satib/screens/Home/domain/*`
- `memory-bank/rfc/rfc-home-requests-integration-2026-04-03.md`
- Предыдущие: `adr-20260326-home-feed-composition-and-grid-constants.md`, `adr-20260319-home-marketing-import-boundary.md`
