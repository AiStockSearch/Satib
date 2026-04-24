# ADR: Map Service + Yamap Plus Single Provider

**Date:** 2026-04-24  
**Status:** Accepted  
**RFC:** `memory-bank/rfc/rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md`  
**Task ID:** `maps-yamap-plus-migration-unified-map-service-2026-04-24`

## Context

Картографический слой распределен по нескольким экранам и завязан на `react-native-maps` imperative API и локальные screen-level состояния.

Нужно:

- перейти на `react-native-yamap-plus`,
- унифицировать camera/bounds/pin/cluster поведение,
- снизить риск регрессий при обновлениях marker datasets.

## Decision

1. В wave 1 использовать только `react-native-yamap-plus` как map provider.
2. Ввести единый centralized `MapService` как source of truth для map state.
3. Не создавать новый параллельный map-domain; расширять `satib/core/maps/fabric/*`.
4. Для `RealtyMap` в wave 1 использовать JS precluster bridge (вместо немедленного native clustering), затем переоценить native path.
5. Выполнять staged rollout через screen-level feature flags для безопасного cutover/rollback.
6. Marker UI у целевых экранов хранить по Atomic Design в `satib/components/{Atoms|Molecules}`, без screen-local marker-компонентов.
7. Добавить единый debug logging namespace `map.debug.*` для console-диагностики в dev/stage.
8. Использовать единый `Initial Region` builder и канонический coordinate type `GeoPoint` (через `satib/core/location-kit`).
9. Перевести post-ready запросы/синхронизацию на `onMapReady` pipeline (queue/flush), а `useFocusEffect` оставить вторичным триггером без дублей.
10. Вынести map UI controls/address UI в глобальный UI kit: `MapControlsKit`, `MapAddressPickerField`, `MapAddressEditorModal`, `MapListingCardOverlay`.
11. Ввести unified marker interaction fallback: при отсутствии marker выполнять initial backend flow через `location-kit` и логировать `map.debug.marker_fallback_to_initial`.
12. Закрывать migration только через deletion gate: удаление legacy screen-local блоков допускается после green tests + smoke evidence.

## Consequences

### Positive

- Единый map API для экранов.
- Прозрачный контроль деградаций через capability flags.
- Предсказуемый rollback на уровне конкретного экрана.

### Negative / Tradeoffs

- Временный рост сложности из-за coexistence migration code.
- JS precluster может быть менее эффективен на high-density datasets до native-оптимизации.

## Required follow-up

- Реализовать microtasks M1-M15 из RFC.
- Перевести map-тесты с RNM mocks на unified yamap harness.
- Удалить legacy RNM helper/mocks после завершения migration gates.
