# R&D: Listing Location Persistence & Cache Validation

**Date:** 2026-04-22  
**Task:** listing-location-persistence-and-cache-validation-2026-04-22  
**Status:** final  
**Triggered by:** /rnd

## Research Question
Как лучше организовать единый flow для `CreateListing` + `Home/HomeSearch` + `Details`, чтобы использовать только 2 geocode-метода в создании объявления, валидировать соответствие `lat/lng` и адресных полей перед сохранением, и всегда отдавать карту из кэша?

## Constraints (non-negotiable)
- Stack: Go backend + React Native/Expo + TypeScript; navigation через React Navigation.
- В `CreateListing` нужны только 2 операции: reverse (`lat/lng -> address`) и forward (`address -> lat/lng`).
- Перед persist требуется проверка совпадения координат и адресных полей (`district/street/house/postal/country/city`).
- Для `Details -> "Показать на карте"` источник истины должен быть кэш/персистентные данные объявления.
- Existing ADRs that apply:
  - `memory-bank/decisions/adr-20260413-create-listing-step1-osm-reverse-geocode-priority.md`
  - `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`

## Options

### Option 1 — Runtime-only cache в `location-kit`
Оставить текущий подход: reverse/forward кэшируется в runtime (`history`), валидатор вызывается только перед submit, а `Details` при отсутствии поля в карточке повторно геокодит.

Implementation sketch:
- `CreateListing`: `resolveAddressFromLatLng` + `fetchForwardGeocodeFirst`.
- Перед submit: `validateListingCoordinateAddressMatch`.
- `Details`: fallback на reverse geocode при пустом адресе.

### Option 2 — Listing-level persisted location snapshot (recommended)
Сделать `locationSnapshot` частью модели объявления и хранить его в backend/клиентском DTO как персистентный источник для карты и карточек.

Implementation sketch:
- На `CreateListing` после reverse/forward и валидации сохранять `locationSnapshot`:
  - `lat/lng`, `addressLabel`, `countryCode`, `districtName`, `cityName`, `street`, `houseNumber`, `postalCode`.
- На `Home/HomeSearch`: при получении списка объявлений нормализовать и кэшировать `locationSnapshot` по `listingId`.
- На `Details`: читать координаты/адрес только из snapshot; геокодинг не вызывать в hot path.
- Если snapshot неполный: мягкий degraded-режим + отложенная валидация/исправление в create/edit flow.

### Option 3 — Отдельный geo-validation service на backend
Перенести полноценную сверку координат и адреса в отдельный backend endpoint до сохранения объявления.

Implementation sketch:
- `POST /location/validate` c payload из create/edit.
- Backend возвращает normalized snapshot и confidence.
- Клиент сохраняет только backend-validated snapshot.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Хорошо | Хорошо | Хорошо |
| Go/RN compatibility | Высокая | Высокая | Средняя (новый контракт/endpoint) |
| Performance | Средняя (догеокод в runtime) | Высокая (read-from-snapshot) | Средняя (доп. network hop) |
| Maintainability | Средняя | Высокая | Средняя-низкая |
| Docker/CI impact | Низкий | Низкий-средний | Средний-высокий |
| Time to implement | Низкое | Среднее | Высокое |

## Recommendation
**Option 2** is recommended.

Rationale: он дает самый практичный баланс скорости и надежности без тяжелого backend refactor. `CreateListing` остается с двумя методами геокодинга, проверка соответствия выполняется единообразно, а `Home/HomeSearch/Details` получают стабильный источник координат и адреса через persisted snapshot без повторных запросов. Это снижает трафик, ускоряет карту на Details и убирает расхождения "геоточка vs адрес" в клиентских экранах. При этом Option 2 не конфликтует с текущими ADR и может быть внедрен поэтапно.

If inconclusive: выполнить короткий spike на 2 экранах (`CreateListing submit`, `Details map open`) с telemetry compare до/после snapshot-read policy.

## Addendum (2026-04-22) — clarified flow scope

- В `CreateListing` оставляем только 2 метода из `location-kit`:
  - reverse: `resolveAddressFromLatLng` (`lat/lng -> address`)
  - forward: `fetchForwardGeocodeFirst` (`address -> lat/lng`)
- Перед отправкой на backend всегда прогоняем `validateListingCoordinateAddressMatch` для `addressLabel + lat/lng + district/street/house/city/country/postal`.
- Для `Home` и `HomeSearch` принимаем policy: сохранять `locationSnapshot` для **всех** объявлений (не выборочно), чтобы `Details -> Показать на карте` читало только persisted/cache данные без runtime geocode в hot path.
- Если snapshot уже есть и проходит валидацию — переиспользуем; если неполный — сохраняем координаты и доступные адресные поля, а полную нормализацию добираем в create/edit или backend re-validation.

### Mapping to current `location-kit`

- Экспорт reverse/forward методов уже есть в `satib/core/location-kit/index.ts`.
- Локальный cache-store (`locationCacheStore`) уже поддерживает необходимые поля snapshot (`lat/lng`, `addressLabel`, `countryCode`, `districtName`, `cityName`, `street`, `houseNumber`, `postalCode`).
- Валидатор согласован с flow publish (`validateListingCoordinateAddressMatch`) и покрывает ключевые ошибки (`missing_coordinates`, `missing_required_fields`, `house_mismatch`).

## Impact on RFC / ADR
- Feeds into RFC: будущий RFC по `listing location snapshot` для create/edit + listings feed contracts.
- Creates/updates ADR: рекомендуется новый ADR о `listing-level location snapshot as SoT`.
- Contradicts existing ADR: NO.

## References
- `memory-bank/creative/rnd-location-kit-resolve-address-usage-2026-04-18.md`
- `memory-bank/decisions/adr-20260413-create-listing-step1-osm-reverse-geocode-priority.md`
- `satib/core/location-kit/index.ts`
