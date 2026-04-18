# R&D: location-kit `resolveAddressFromLatLng` — охват и замена Expo reverse geocode

**Date:** 2026-04-18  
**Task:** location-kit-reverse-geocode-inventory-2026-04-18  
**Status:** final  
**Triggered by:** /rnd (вопрос про `reverseGeocodeChain.ts` и «неправильную» работу)

## Research Question

Где в приложении вызывается `resolveAddressFromLatLng` из `satib/core/location-kit/resolve/reverseGeocodeChain.ts`, является ли она единой точкой reverse geocoding вместо прямого `expo-location`, и какие факторы могут давать расхождения в поведении между экранами?

## Constraints (non-negotiable)

- Stack: React Native/Expo + TypeScript; карты и гео — клиентские порты (`core/maps/fabric`, `core/location-kit`).
- Цепочка адреса по координатам задокументирована как **OSM (Nominatim) → Expo `Location.reverseGeocodeAsync` → опционально `localHeuristic` → координатный fallback** (`docs/superpowers/specs/2026-04-13-map-address-kit-unification-design.md`).
- Прямой вызов `Location.reverseGeocodeAsync` в прод-коде должен остаться **только** внутри `satib/core/location-kit/resolve/expoReverse.ts` (fallback цепочки).
- Existing ADRs / prior R&D: `create-listing-step1-osm-reverse-geocode` (архив), `rnd-category-filters-map-picker-geocode-reverse-pin-flow-2026-04-10.md` (fabric ports + reverse flow).

## Терминология (важно)

**`resolveAddressFromLatLng` не «получает координаты».** Она выполняет **обратное геокодирование**: на входе уже есть `latitude`/`longitude`, на выходе — человекочитаемый адрес (`label`, опционально `cityName`/`regionName`) или деградация (`coordinateOnly: true`, подпись «Точка: …»). Получение координат — это `requestUserGeolocation`, тап по карте, forward geocode и т.д.

## Фактический охват в кодовой базе (inventory)

| Слой / файл | Роль |
|-------------|------|
| `satib/screens/CreateListing/hooks/useListingWizardStep1.ts` | После выбора точки на карте / «моё местоположение` вызывает `resolveAddressFromLatLng` с `acceptLanguage: 'ru'`, `coordinateFallbackPointLabel: 'Точка'`, **без** `localHeuristic`. |
| `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx` | `geocodePort.reverseByCoordinate` → `resolveAddressFromLatLng` + `toMapReverseGeocodeResult`; передаётся **`localHeuristic: tryMatchCityByCoordinates`** и i18n-лейбл «Точка». |
| `satib/hooks/useOpenStreetMap.ts` | `resolveAddressByCoordinates`: обёртка над `resolveAddressFromLatLng`; при `coordinateOnly` возвращает **`null`** (не строку), иначе `parts.label`. |
| Тесты / `jest.setup.ts` | Моки `Location.reverseGeocodeAsync` — не прод-путь. |
| `satib/core/location-kit/resolve/expoReverse.ts` | Единственное прод-использование **`Location.reverseGeocodeAsync`** — второй шаг цепочки после неуспешного OSM. |

**Вывод по охвату:** функция используется **не в одном месте**, а минимум в **трёх пользовательских потоках** (CreateListing Step1, Map Picker, внешние карты / разрешение адреса по координатам). Прямой Expo reverse geocode **вне** `location-kit` в `satib/` **не найден** (кроме тестов и `expoReverse.ts`).

## Options

### Option 1 — Считать текущую архитектуру достаточной (цепочка + единственный Expo fallback)

Оставить как есть: все экраны зовут `resolveAddressFromLatLng`; Expo — только внутри `fetchExpoReverseGeocode`.

**Эскиз:** нет изменений кода, только документация и диагностика сбоев (логи `logReverseGeocodeStart` / `logReverseGeocodeOutcome`, сеть, лимиты Nominatim).

### Option 2 — Выровнять опции вызова между экранами (рекомендуется при жалобах на «разное поведение»)

Явно зафиксировать политику: нужен ли **`localHeuristic`** везде или только в map picker; единый **`acceptLanguage`** / **`correlationId`** для трассировки; опционально один shared helper `reverseByCoordinateForScreen(screenId, lat, lng, opts)`.

**Эскиз:** вынести defaults в `core/location-kit` (например `createDefaultResolveOptions({ locale, heuristic })`) и подключить в Step1 и Map Picker одинаково либо намеренно различать в одном месте с комментарием «product: Step1 без эвристики города».

### Option 3 — Тонкий UI-хук поверх location-kit

`useReverseAddressFromLatLng({ locale, heuristic })` в `satib/hooks/`, чтобы connected-экраны не дублировали объекты опций и не расходились по умолчанию.

**Эскиз:** хук возвращает `resolve(lat, lng, overrides?)`, внутри прокидывает `signal`, логирование, стабильные labels.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security / privacy | Без изменений | Без изменений | Без изменений |
| Согласованность UX между экранами | Риск расхождений (сейчас Step1 **без** `localHeuristic`, Map Picker **с** эвристикой) | Высокая, если явно решить политику | Высокая для defaults |
| Наблюдаемость | Уже есть structured logs в chain | + проще сравнивать логи при едином `correlationId` policy | + централизованный hook может добавить scope в лог |
| Поддерживаемость | Минимальная нагрузка | Средняя (один источник defaults) | Чуть больше абстракции |
| Time to implement | 0 | Низкий–средний | Средний |

## Почему может «неправильно работать» (гипотезы для отладки)

1. **Ожидание «замены Expo везде»:** Expo **всё ещё вызывается** как второй шаг цепочки — это не полная замена провайдера, а fallback после OSM.
2. **Разные опции экранов:** для одних и тех же координат Map Picker может дать город через `tryMatchCityByCoordinates`, а CreateListing Step1 — нет → разные подписи.
3. **OSM / сеть:** пустой или частичный ответ Nominatim, таймауты, блокировки по User-Agent/частоте — тогда чаще срабатывает Expo или fallback.
4. **`coordinateOnly: true`:** продуктово обработано в Step1 через `onReverseGeocodeCoordinateFallback` и планируемый/существующий limit modal (см. `docs/superpowers/plans/2026-04-14-create-listing-reverse-geocode-limit-modal.md`).
5. **Гонки:** в Step1 сериализация через `reverseGeocodeSerialRef`; при быстрых повторных вызовах старый результат отбрасывается — это может выглядеть как «обновилось не то».

## Recommendation

**Option 2** is recommended as the next step when the problem is «inconsistent or wrong address labels».

Rationale: охват показывает, что **единая цепочка уже используется везде для reverse geocode в проде**, но **не с одинаковыми опциями**. Сначала следует зафиксировать продуктовое решение: должна ли эвристика города (`tryMatchCityByCoordinates`) применяться и в CreateListing Step1. Затем — вынести общие defaults и при необходимости добавить `correlationId` с префиксом экрана для логов. Option 3 имеет смысл, если дублирование опций начнёт расти (ещё экраны с картой).

If inconclusive: короткий spike — один и тот же `lat/lng` прогнать через оба call site (Step1 vs Map Picker) и сравнить `provider` и `label` в логах / DevMenu.

## Impact on RFC / ADR

- Feeds into: унификация map/address kit (`docs/superpowers/specs/2026-04-13-map-address-kit-unification-design.md`, `2026-04-16-category-filters-map-picker-pin-drag-address-unification-design.md`).
- Creates/updates ADR: по желанию — отдельный ADR «localHeuristic scope: map-picker-only vs global» после продуктового решения.
- Contradicts existing ADR: NO.

## References

- `satib/core/location-kit/resolve/reverseGeocodeChain.ts`
- `satib/core/location-kit/resolve/expoReverse.ts`
- `docs/superpowers/specs/2026-04-13-map-address-kit-unification-design.md`
