# R&D: Map markers and clustering migration strategy

**Date:** 2026-04-24  
**Task ID:** `maps-yamap-plus-migration-unified-map-service-2026-04-24`  
**Related RFC:** `memory-bank/rfc/rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md`

## Problem

При миграции на `react-native-yamap-plus` нужно сохранить:

- marker semantics (selected/focused/nearest),
- cluster/card UX в `RealtyMap` и `CategoryFiltersMapPicker`,
- детерминированность при обновлениях datasets.

Текущий `RealtyMap` использует `react-native-map-clustering` (RNM-bound), что конфликтует с provider-only policy.

## Options

### Option 1: Immediate native clustering in yamap-plus

- Плюсы: потенциально лучше runtime performance.
- Минусы: высокий migration risk по UX parity, больше неизвестных по API semantics в текущем коде.

### Option 2: JS precluster bridge (wave 1), native optimization later

- Плюсы: сохраняем текущую data semantics (`ClusterableListingPin`, `pinFlow`, `pinController`) и быстрее достигаем parity.
- Минусы: выше CPU cost на dense datasets до следующей оптимизации.

### Option 3: Keep RNM clustering only in RealtyMap temporarily

- Плюсы: минимальные изменения на старте.
- Минусы: нарушает single-provider policy и усиливает архитектурный split.

## Decision

Выбран **Option 2**: JS precluster bridge в wave 1 с последующей оценкой native clustering после стабилизации.
Дополнительно: marker UI переносится в Atomic Design слой (`components/Molecules`), controls/address overlay UI переносится в глобальный map UI kit (`components/Molecules|Organisms`), для runtime диагностики вводится единый `map.debug.*` logging namespace, initial-region/initial-pin bootstrap стандартизируется через `core/location-kit` + `onMapReady` orchestration, а marker-miss сценарий закрывается fallback в initial backend flow.

## Why

- Минимизирует риск регрессий UX при переходе.
- Позволяет переиспользовать текущие contracts/типы и тесты.
- Совместим с policy `yamap-plus only`.

## Validation gates

- Marker jitter determinism tests (repeatable output).
- Selection/focus consistency under source/viewport race.
- Cluster fallback behavior under partial dataset issues.
- Integration green for `RealtyMap`, `DetailsMap`, `CategoryFiltersMapPicker`.

## Risks

- Performance under high pin density.
- Complexity in temporary adapter and migration harness layers.

## Mitigations

- Add performance telemetry for cluster time and rendered pin counts.
- Keep clear removal gates for temporary code.
- Schedule post-wave benchmark comparing JS precluster vs native cluster.
