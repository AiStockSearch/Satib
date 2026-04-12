# R&D: экран «Местоположение» — выбор страны / региона / города, локальное хранение и фильтрация ленты объявлений

**Date:** 2026-04-12  
**Task:** `menu-location-picker-local-filter-ads-2026-04-12`  
**Status:** final  
**Triggered by:** `/rnd` (запрос по экрану-заглушке «Местоположение», [ads-service в Swagger](https://dev.satib.uz/serverApi/docs/?urls.primaryName=ads-service), фильтрация `GET /search/ads` / `GET /ads`)

## Research Question

Как лучше реализовать **многошаговый выбор места** (страна → регион → город) с **локальным сохранением** на устройстве и **последующей фильтрацией объявлений** по рынку (**KZ / RU / KG / TJ / …**) и выбранному городу, не ломая курсорные ленты React Query и существующий контракт `adsApi`?

## Constraints (non-negotiable)

- **Mobile (Satib):** React Native / Expo, TypeScript, **навигация только React Navigation**; экраны — **Triple Split** при выделении полноценного экрана; стили — `StyleSheet.create`; i18n — Lingui в connected-слое.
- **Данные ленты:** `useHomeAdsData` / `adsApi.searchAds` и `getAds`; **любой параметр выдачи** должен входить в **`queryKey`** infinite-query (см. `rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`).
- **As-is клиент:** `GetAdsParams` уже содержит **`location?: string`** (текстовый фильтр), гео **`lat`/`lng`/`radiusKm`**, но **нет** явных `cityId` / `regionCode` в `buildCursorAdsQueryParams` — расширение только после согласования с OpenAPI.
- **Рынок:** `SatibRuntimeSettings.market` из `useMarket()` / `normalizeSatibApiMarket` уже задаёт API-контекст; список стран **зависит от рынка** — это входной guard, а не отдельный «магический» стейт.
- **Чувствительные данные:** выбор города **не** требует SecureStore; достаточно **AsyncStorage** + версионирование схемы для миграций.
- **Существующие артефакты (не отменяем):**
  - `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` — для `filters.location` допустимы **`location` (string)** или **`cityId`** — **TBD с бэкендом**.
  - `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md` — строгая валидация query; новые параметры должны быть **явно описаны** и согласованы.
  - R&D по карте / пину (`rnd-category-filters-map-picker-geocode-reverse-pin-flow-2026-04-10.md`) — **другой UX** (координаты + resolve), не заменяет списочный picker из меню.

## Options

### Option 1 — Иерархия из **ads-service** (или общего location API) + AsyncStorage + типизированные query-параметры

**Описание:** По Swagger **ads-service** (и/или связанного сервиса) добавить клиентский модуль **`locationApi`** / расширение `adsApi`: например списки стран по `market`, регионов по `countryId`, городов по `regionId` (точные пути — **из OpenAPI**, не угадывать). UI: **bottom sheet или мастер из 3 шагов** (как в макете: поиск + список), состояние — явная машина шагов (`country | region | city`). После выбора города сохранять **`UserLocationPreference`** в AsyncStorage (id + человекочитаемые лейблы для UI + `schemaVersion`). Для ленты: пробрасывать в `searchAds` / `getAds` **структурированные** поля (`cityId`, `regionCode`, … — как в контракте) и включать их в **`stableSearchAdsFilterKey`** / `queryKey`.

**Скетч:** `hooks/useUserAdLocationPreference` (read/write + migrate) → `HomeSubcategories.connected` / глобальный провайдер при необходимости → `listFilterParams` или отдельное поле в `useHomeAdsData`.

### Option 2 — **Статический справочник** в приложении (JSON по рынку) + `location` как строка (bridge)

**Описание:** Пока бэкенд не отдаёт дерево или нестабилен: вшить или подгрузить при старте **read-only JSON** (страны/регионы/города) per `market`. Сохранять в AsyncStorage выбранные **коды/имена**. В API передавать только существующий **`location`** как нормализованную строку (например `"Ташкент"` или `"TAS,Ташкент"` — **только после согласования семантики** с выдачей).

**Скетч:** быстрый UX «как на скриншоте»; минимальные правки `GetAdsParams`. Минусы: рассинхрон с сервером, дублирование данных, нечёткое совпадение строки с индексом объявлений.

### Option 3 — Только **гео-фильтр** (карта / resolve) без иерархии списков

**Описание:** Переиспользовать паттерн `CategoryFiltersMapPicker` + `adsApi.resolveLocation` для получения `region_code` и подставлять в фильтры.

**Скетч:** не соответствует продуктовому сценарию «список городов под страной» из меню; максимум — **дополнительная** опция «Уточнить на карте» внутри Option 1/2.

## Trade-offs

| Criterion | Option 1 — API hierarchy | Option 2 — Bundled JSON + `location` string | Option 3 — Map/resolve only |
|-----------|--------------------------|---------------------------------------------|-------------------------------|
| Security / consistency | Высокая при стабильном OpenAPI | Средняя (семантика строки) | Средняя (координаты ≠ админ-границы города) |
| Go/RN compatibility | Прямое соответствие DTO + axios | Независимость от uptime справочника | Уже есть `resolveLocation` |
| Performance | Кеш React Query по уровням дерева | Нет сети на справочник | Сеть на resolve |
| Maintainability | Лучший SoT — сервер | Дорого поддерживать копию | Не закрывает список городов |
| Docker/CI impact | Контракт-тесты против OpenAPI | Ревизия JSON в релизах | Низкий |
| Time to implement | Средний / высокий (ждёт API) | Низкий / средний | Низкий, но wrong UX |

## Recommendation

**Option 1** — целевой путь: **источник правды по дереву локаций — API** (канон см. [ads-service Swagger](https://dev.satib.uz/serverApi/docs/?urls.primaryName=ads-service)), локально только **кэш выбора пользователя** и **клиентский кеш списков** (React Query). Перед кодом — **спайк на чтение OpenAPI**: точные пути (`/location/...` или вложенные в ads), имена query для ленты (`cityId`, `regionCode`, `countryCode` и т.д.).

**Option 2** — допустим **кратковременный мост**, если списковых endpoint’ов ещё нет: обязательно **зафиксировать в backend-handoff**, что строка `location` означает для выдачи (точное совпадение / prefix / slug), и заложить **`schemaVersion`** в AsyncStorage для замены на Option 1 без потери сессии.

**Option 3** — не как основа для пункта меню «Местоположение»; опционально вторичная кнопка позже.

**Проводка в продукте:** заменить `goToPlaceholder('location', …)` в `MenuHome.connected.tsx` на экран **`MenuLocation`** (или расширить `Placeholder` только временно — хуже для Triple Split). Модалка со скриншота близка к **`SearchableListModal`** / существующим location-модалкам — переиспользовать паттерны, не плодить третий визуальный язык без нужды.

## Impact on RFC / ADR

- **RFC:** завести короткий RFC «Menu location + listings filter» с диаграммой состояний (`country → region → city → saved`) и таблицей полей storage ↔ query.
- **ADR:** при появлении новых query-параметров ленты — дополнение к **`adr-20260410-search-ads-list-query-validation`** или новый ADR «location ids in search ads»; обновить **`backend-handoff-search-ads-query-2026-04-10.md`** (строка vs id).
- **Contradicts existing ADR:** **NO** — расширяет контракт фильтров в духе уже принятой валидации.

## References

- Swagger UI — ads-service: `https://dev.satib.uz/serverApi/docs/?urls.primaryName=ads-service`
- `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` (§2.2 — `location` vs `cityId`)
- `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`
- Код: `satib/screens/MenuHome/MenuHome.connected.tsx`, `satib/screens/Placeholder/Placeholder.connected.tsx`, `satib/screens/HomeSubcategories/data/useHomeAdsData.ts`, `satib/api/ads/adsApi.ts` (`GetAdsParams`, `buildCursorAdsQueryParams`), `satib/api/ads/buildSearchAdsFilterParams.ts`
- Комментарии OpenAPI в типах: `satib/api/ads/ads.types.ts` (`/location/regions` для `region_code`)
