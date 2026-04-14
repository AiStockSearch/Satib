# R&D: Home performance audit and optimization strategy

**Date:** 2026-04-14  
**Task:** home-performance-audit-2026-04-14  
**Status:** final  
**Triggered by:** /rnd

## Research Question
Какой подход к оптимизации `satib/screens/Home` даёт наилучший баланс между ускорением рендера/скролла, измеримостью результата (до/после) и минимальным архитектурным риском для текущего стека Carelink (Go backend + React Native)?

## Constraints (non-negotiable)
- Stack: Go backend (gRPC/HTTP, PostgreSQL, Docker) + React Native/Expo + TypeScript; navigation via React Navigation only.
- Mobile: нельзя ломать текущий UX/контракты Home-блоков, Lingui, Restyle и existing favorite flow.
- Mobile perf: обязательны измерения baseline/after, без "оптимизации на глаз".
- Home architecture: сохраняем Triple Split (`Home.connected` + `Home.screen`) и текущие resilient block patterns.
- Existing ADRs that apply:
  - `memory-bank/decisions/adr-20260413-home-critical-first-loading-and-swr.md`
  - `memory-bank/decisions/adr-20260403-home-backend-viewmodel-layering.md`
  - `memory-bank/decisions/adr-20260414-home-subcategories-favorites-feature-flags-card-tap.md`

## Current bottlenecks observed in Home
- `Home.connected.tsx`: `isPinned` делает `pinnedPaymosIds.includes(...)` для каждой карточки; при росте списка это O(n*m).
- `useHomeAdsData.ts`: `flatMap + map + mapAdToHomeItem` пересобирает весь `feedItems` на каждое обновление infinite query.
- `HomeBlocksRenderers.tsx`: повторный `map` в `accordionItems` и создание renderer closures увеличивают стоимость ререндера.
- `BlocksSectionList.tsx`: используется `SectionList` с одной секцией; для Home это лишний overhead по сравнению с `FlatList`-режимом.
- SWR policy (`refetchOnMount: 'always'`) ускоряет актуализацию, но может давать лишние fetch/re-render на частых re-entry.

## Options

### Option 1 — Minimal tuning (low-risk quick wins)
Точечные оптимизации без изменения контейнера списка:
- `pinnedPaymosIds` -> `Set` в `useMemo`, `isPinned` через O(1) lookup.
- Стабилизировать `onLoadMoreRecommendations`/`onRetry` через `useCallback`.
- Добавить React.memo для тяжёлых block-content компонентов, где это безопасно.
- Включить замеры без структурных изменений.

### Option 2 — Balanced Home performance pass (recommended)
Комбинированный подход с ограниченным рефактором data+UI:
- Всё из Option 1.
- Выделить "плоский список блоков" path: либо `BlocksSectionList` получает `useFlatListMode` для single-section, либо Home использует отдельный `FlatList`-организм под блоки.
- В `useHomeAdsData` добавить инкрементальную сборку feed VM (не пересчитывать весь массив при каждом pagination append).
- Ввести метрики и perf gate:
  - `home.first_contentful_block_ms`
  - `home.recommendations_append_commit_ms`
  - `home.feed_render_items_count`

### Option 3 — Deep architecture refactor
Сильная декомпозиция Home на подэкраны/организмы с отдельными query boundaries и более агрессивным lazy mounting:
- отдельный feature-level list engine;
- блоковая виртуализация/defer mount;
- более крупные API/VM изменения.
Даёт максимум потенциала, но высокий риск regressions и большой объём.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Нейтрально | Нейтрально | Нейтрально |
| Go/RN compatibility | Полная | Полная | Полная, но выше риск несинхронности контрактов |
| Performance | Средний прирост | Высокий прирост при умеренном риске | Максимальный потенциал |
| Maintainability | Высокая | Высокая (если оформить в Home organism/API) | Средняя (больше сложности) |
| Docker/CI impact | Минимальный | Небольшой (добавятся perf checks/тесты) | Существенный |
| Time to implement | Низкое | Среднее | Высокое |

## Recommendation
**Option 2** is recommended.

Rationale: он закрывает реальные узкие места Home (list container overhead, expensive list mapping, pinned lookup cost) и при этом не ломает текущую архитектурную модель критичных блоков. Option 1 полезен, но недостаточен для стабильного выигрыша на длинных recommendation feeds. Option 3 сейчас избыточен по риску и срокам. Option 2 позволяет сделать измеримый цикл "baseline -> optimization -> compare" в рамках одного инкремента, сохранить UX и оставить пространство для следующей волны оптимизаций.

## Baseline/After measurement plan
- Baseline (before changes):
  - React DevTools Profiler (commit duration) на `Home` cold entry и re-entry.
  - Hermes sampling profile (Android) на скролл recommendations и `load more`.
  - Runtime marks в logger: `home.mount.start`, `home.first_block.ready`, `home.recommendations.append.done`.
- After (same scenarios/devices):
  - Сравнение p50/p95 для `first_block.ready` и append commit.
  - Сравнение количества re-renders `HomeRecommendationsGrid` и block renderers.
  - Сравнение network/refetch count при re-entry.
- Success criteria:
  - `first_block.ready` лучше baseline минимум на 20%.
  - append commit (`load more`) лучше baseline минимум на 25%.
  - нет функциональных regressions в `Home.connected.test`/`Home.screen.test`.

## Impact on RFC / ADR
- Feeds into RFC: `memory-bank/rfc/rfc-home-critical-first-loading-2026-04-13.md` (section: perf hardening follow-up).
- Creates/updates ADR: optional follow-up ADR only if `SectionList -> FlatList` strategy becomes shared default for block screens.
- Contradicts existing ADR: NO.

## References
- `satib/screens/Home/Home.connected.tsx`
- `satib/screens/Home/Home.screen.tsx`
- `satib/screens/Home/data/useHomeAdsData.ts`
- `satib/screens/Home/components/HomeBlocksRenderers/HomeBlocksRenderers.tsx`
- `satib/components/Organisms/BlocksSectionList/BlocksSectionList.tsx`
- `memory-bank/creative/rnd-sectionlist-large-lists-2026-04-09.md`
