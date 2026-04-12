# R&D: Yandex MapKit (YaMap) — произвольный адрес и маркер на карте

**Date:** 2026-04-12  
**Task:** `yandex-mapkit-arbitrary-address-marker-2026-04-12`  
**Status:** final  
**Triggered by:** /rnd (запрос: подключить yamaps и отобразить произвольный адрес маркером)

## Research Question

Как при уже принятой схеме **YaMap primary + Google fallback** получить координаты **произвольной строки адреса** и показать **один маркер** (и подпись, как на референсе) без противоречия существующим ADR и с приемлемым качеством для RU/UZ/CIS?

## Constraints (non-negotiable)

- Stack: **React Native / Expo**, навигация только **React Navigation** (без Expo Router).
- **Карта:** зафиксировано в ADR — `react-native-yamap` при наличии `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY`, иначе `react-native-maps` (Google). Плагин iOS: `satib/plugins/withYandexMaps.js`, инициализация `YaMap.init` в connected-слое (см. `CategoryFiltersMapPicker.connected.tsx`).
- **Тесты:** Jest/RNTL — нативные модули карт мокать; геокодинг не должен ломать детерминизм suite.
- **Существующие ADR (не нарушать без явного пересмотра):**
  - `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
  - `memory-bank/decisions/adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`
- **Связанный prior R&D (не дублировать выбор провайдера карты):**
  - `memory-bank/creative/rnd-category-filters-map-picker-map-providers.md` — сравнение провайдеров; итог = Yamap + fallback.
  - `memory-bank/creative/rnd-android-release-react-native-yamap-compat-2026-04-10.md` — риски сборки `react-native-yamap` на Android release (patch-package и т.д.).

## Options

### Option 1 — Forward geocode на клиенте через Expo Location (`geocodeAsync`), затем маркер + камера YaMap

**Description:** Тот же класс источника координат, что уже используется в inline-реализации `MapGeocodePort` в `CategoryFiltersMapPicker.connected.tsx`: `Location.geocodeAsync(query)` + fallback-кандидаты; после получения `lat`/`lng` — обновление состояния и вызов существующих паттернов фокуса камеры / синхронизации маркера (`bumpMarkerCamera`, pin flow / `createMapEngineAdapter`).

**Implementation sketch:**

- Вынести или переиспользовать порт `MapGeocodePort` / хелперы нормализации запроса из map-picker.
- На успешный forward geocode: `setLat`/`setLng`/`setAddress`, `reverseByCoordinate` для человекочитаемой подписи (как при тапе по карте).
- UI: один `Marker` / кластерный слой по ADR markers; подпись — существующая `markerLabel` / card stack или отдельный callout (продуктово).

**Pros:** Минимум новых секретов; быстрый spike; поведение согласовано с текущим map-picker.  
**Cons:** Качество адресов зависит от платформенного геокодера Apple/Google на устройстве; для CIS может уступать Яндексу.

### Option 2 — Yandex Geocoder / Search API (HTTP) на клиенте, затем YaMap

**Description:** Прямой запрос к API Яндекса (Geocoder v1 или актуальный Search/Geosuggest) по строке адреса → `lat`/`lng` → отрисовка маркера на уже инициализированном `YaMap`.

**Implementation sketch:**

- Отдельный сервис `yandexGeocodeClient.ts` (base URL, query params, парсинг GeoObject); ключ — из env (часто совместим с MapKit-ключом по политике кабинета; иначе отдельный ключ — уточнить в кабинете Яндекса).
- Обработка лимитов/ошибок, дебаунс на вводе.
- Тот же UI-маркер, что в Option 1.

**Pros:** Лучшее покрытие адресов для целевых рынков; единый вендор с картой.  
**Cons:** Ключ на клиенте (ротация, квоты, злоупотребление); нужен явный security/ToS review; дублирование с потенциальным бэкендом.

### Option 3 — Геокодирование на Go backend (прокси), клиент только координаты + подпись

**Description:** `POST/GET /geocode?q=…` (или интеграция в существующий BFF) вызывает Yandex/Google с серверного ключа; в приложение приходят `latitude`, `longitude`, `formattedAddress`, опционально `precision`.

**Implementation sketch:**

- Контракт в `memory-bank/` (handoff) + thin client в `satib/api/` + React Query/useCase.
- Экран карты получает уже готовые координаты или делает lazy fetch по адресу из props.
- Соответствует направлению **production `AddressSearchPort`** из backlog listing-wizard (`addressSearchTypes.ts`).

**Pros:** Секреты не в бинарнике; единая политика квот и кэша; проще аудит.  
**Cons:** Зависимость от бэка и сети; дольше до первого инкремента без готового endpoint.

## Trade-offs

| Criterion | Option 1 (Expo geocode) | Option 2 (Yandex HTTP) | Option 3 (Backend) |
|-----------|-------------------------|-------------------------|---------------------|
| Security | Нет нового секрета в приложении | Ключ/квоты на клиенте | Секреты на сервере |
| Go/RN compatibility | Только RN + существующие порты | RN + HTTP слой | Go + RN контракт |
| Performance / CIS quality | Зависит от OS provider | Высокое для Яндекс-картографии | Высокое при правильном провайдере на сервере |
| Maintainability | Высокая (уже есть код в map-picker) | Средняя (+ клиентский API-слой) | Высокая при стабильном API |
| Docker/CI impact | Низкий | Низкий (моки fetch) | Средний (контракт + mock server) |
| Time to implement | Низкий | Средний | Средний/высокий |

## Recommendation

**Option 1** рекомендован как **первый инкремент** для сценария «строка адреса → маркер на уже подключённом YaMap»: инфраструктура карт и fallback зафиксированы ADR, forward/reverse через `expo-location` уже проверенно встроены в `CategoryFiltersMapPicker` и дают сквозной путь без новых секретов.

**Option 3** — целевой путь для **production**, если продукт требует стабильного качества геокодирования, скрытия ключей и единой аналитики — напрямую стыкуется с контрактом **`AddressSearchPort`** в listing-wizard.

**Option 2** — разумный **средний** вариант, если бэкенд задерживается, но по адресам в CIS критично качество; тогда обязательны лимиты, обфускация ключа не возможна полностью, нужен продуктовый/legal sign-off.

**Spike (опционально):** сравнить для 5–10 реальных адресов (Москва, Ташкент, регион) результаты Option 1 vs Option 2; если расхождение > порога — завести задачу на Option 3.

## Impact on RFC / ADR

- **Feeds into RFC:** любой RFC по «карта объявления / детали / мастер адреса» — секция **Geocoding source** и **Offline/error model**.
- **Creates/updates ADR:** не требуется для выбора Option 1 как реализации поверх существующего ADR провайдеров; отдельный ADR — при закреплении **server-only geocode** (Option 3) или **client Yandex Geocoder** (Option 2).
- **Contradicts existing ADR:** **NO**.

## References

- `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
- `memory-bank/decisions/adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`
- `memory-bank/creative/rnd-category-filters-map-picker-map-providers.md`
- `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx` (`geocodePort`, `YaMap.init`)
- `satib/features/listing-wizard/data/addressSearchTypes.ts` (`AddressSearchPort`)
- [react-native-yamap](https://github.com/volga-volga/react-native-yamap)
- [Expo Location geocodeAsync](https://docs.expo.dev/versions/latest/sdk/location/)
