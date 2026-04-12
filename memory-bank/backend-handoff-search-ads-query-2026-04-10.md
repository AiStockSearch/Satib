# Backend handoff — публичные ленты: `GET /search/ads` и `GET /ads` (sort, фильтры, валидация)

**Дата:** 2026-04-10  
**Эпик (mobile):** `home-listings-sort-filter-backend-validation-2026-04-10` — **LIST-A1…B1** (верификация API — §9)  
**ADR:** `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`  
**RFC:** `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md`  
**Статус верификации на стейдже:** не выполнялась в монорепе (2026-04-10); документ задаёт **целевой контракт** для согласования с API. Клиентская готовность — §9.

---

## 1. Endpoints и роль

| Метод | Путь (относительно API base) | Назначение |
|--------|------------------------------|------------|
| `GET` | `/search/ads` | Основная публичная лента с фильтрами (сейчас mobile: `adsApi.searchAds`, infinite query на `HomeSubcategories`). |
| `GET` | `/ads` | Публичная лента (сейчас mobile: `adsApi.getAds` для featured scoped по категории). |

**Требование ADR:** оба endpoint при использовании **курсорной пагинации** должны **одинаково валидировать** общие query-параметры (`sort` и будущие фильтры), либо явно задокументировано различие (нежелательно).

Клиентский префикс в RFC (`/serverApi/...`) — особенность proxy; канонический path в коде: `getSearchAdsPath()` → `/search/ads`, `getAdsPath()` → `/ads`.

---

## 2. Query-параметры (as-is + целевое расширение)

### 2.1 Уже используются мобильным клиентом (`satib/api/ads/adsApi.ts`)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `categoryId` | string? | Область категории (родитель/leaf — по продукту; сейчас передаётся `parentCategoryId` с экрана субкатегорий). |
| `cursor` | string? | Курсор следующей страницы. |
| `limit` | number? | Размер страницы. |
| `userId` | string? | Опционально (фильтр по продавцу), зарезервировано. |
| `sort` | enum? | См. §3. |

### 2.2 Целевое расширение (согласовать имена и типы с OpenAPI)

Маппинг с экрана **CategoryFilters** / `NormalizedSearchQuery.filters` (`satib/utils/searchFilters.ts` — `SearchFilterPayload`):

| Источник (mobile domain) | Предлагаемый query (черновик) | Примечание |
|--------------------------|------------------------------|------------|
| `filters.price.min` / `max` | `minPrice`, `maxPrice` (number) | Или единый `priceMin`/`priceMax` — **выбрать одно именование в OpenAPI**. |
| `filters.location` | `location` (string) или `cityId` | Строка vs id — **продукт + индексация на бэке**. |
| `filters.condition` | `condition` = `any` \| `new` \| `used` | Недопустимые значения → **400**. |
| `filters.exchangeEnabled` | `exchange` или `exchangeOnly` (boolean) | Только если поддерживается выдачей. |
| `filters.rating.from` / `to` | `ratingFrom`, `ratingTo` | Опционально для v1. |
| `filters.diagonal`, `processorManufacturers`, `processorModels` | TBD | Категорийно-специфичные параметры или JSON-фильтр — **отдельное решение**. |
| `filters.mapPoint` | `lat`, `lng`, `radiusKm`? | Гео-поиск: контракт на стороне API. |

**Правило:** любой параметр, который сервер **не понимает** в рамках версии API, не должен **тихо игнорироваться**, если это ломает доверие к выдаче; предпочтительно **400** с кодом (см. §4) или явная политика «unknown query keys → ignore» зафиксирована в OpenAPI (ADR предпочитает строгую валидацию для sort и критичных фильтров).

---

## 3. Параметр `sort` (enum)

Согласовать **один** набор литералов с **`GET /ads/my`** (`GetMyAdsParams.sort` в mobile):

- `date_desc`
- `date_asc`
- `views_desc`
- `RANK_DESC`
- `RANK_ASC`

**Spike 2026-04-12 (HSS-0, mobile `/build`):** в монорепозитории нет vendored OpenAPI `ads-service`; канон для клиента — тип **`PublicAdsListSort`** в `satib/api/ads/adsApi.ts` (совпадает с перечислением выше). Отдельных литералов **`price_asc` / `price_desc`** в типе **нет** — пункты «по цене» в UI не шлют `sort`, пока enum не расширен на API и в клиенте. Экран **`HomeSubcategories`**: «Популярные» в маппере → **`views_desc`** (при расхождении с продуктом возможна замена на **`RANK_DESC`** — зафиксировать в OpenAPI).

**Поведение:**

- Отсутствие `sort` — сервер применяет **документированный дефолт** (например `date_desc` или релевантность).
- Неизвестное значение — **HTTP 400** (не подмена дефолтом без уведомления).

**Курсор + `sort`:**

- При **изменении** `sort` (или любого фильтра, влияющего на порядок/набор) клиент **сбрасывает** `cursor` и начинает новую цепочку страниц.
- Сервер при **несовместимом** `cursor` для текущего `sort`/фильтра может вернуть **400** с кодом вроде `INVALID_CURSOR` или пустую страницу с `hasMore: false` — **выбрать и задокументировать** (рекомендация: **400** или **200 с пустым data** + явный флаг, чтобы клиент мог сбросить курсор).

---

## 4. Ошибка валидации (HTTP 400)

Совместимость с парсером клиента **`getHttpErrorDto`** (`satib/api/http/httpError.ts`): тело ответа должно позволять извлечь `statusCode` и `message`.

**Рекомендуемая форма (NestJS-стиль, уже естественна для `HttpErrorDto`):**

```json
{
  "statusCode": 400,
  "message": "INVALID_SORT",
  "error": "Bad Request"
}
```

**Примеры `message` (строка или массив строк):**

- `INVALID_SORT` — недопустимое значение `sort`.
- `INVALID_QUERY_PARAM` — общий код; детали можно вынести в массив: `["sort must be one of: date_desc, ..."]`.

**Расширение (опционально):** поле `field: "sort"` на верхнем уровне или внутри `message` как machine-readable — клиент в **LIST-M5** сможет маппить в `errorKey`; до согласования достаточно стабильных строковых кодов в `message`.

---

## 5. Ответ успеха (без изменений контракта)

Как в RFC:

```ts
type AdsCursorPaginationResponseDto = {
  data: AdListItemDto[];
  nextCursor?: string | null;
  hasMore?: boolean;
};
```

Нормализация на клиенте tolerant: `data` / `items`, `nextCursor`, `hasMore`.

---

## 6. Чеклист для команды backend

1. Зафиксировать в OpenAPI/Swagger перечень query для **`GET /search/ads`** и **`GET /ads`** (включая `sort` enum).
2. Реализовать валидацию: неизвестный `sort` → **400** + тело из §4.
3. Для каждого нового фильтра из §2.2: тип, обязательность, взаимодействие с индексами и курсором.
4. Описать семантику **дефолтного sort** и поведение при **битом/чужом cursor**.
5. Прогнать контрактные примеры против staging; отдать mobile команде финальные имена полей для **LIST-M1** / маппера **LIST-M2**.

---

## 7. Ссылки на код (mobile)

- `satib/api/ads/adsApi.ts` — `searchAds`, `getAds`, типы `GetAdsParams`.
- `satib/api/ads/adsEndpoints.ts` — `getSearchAdsPath`, `getAdsPath`.
- `satib/screens/HomeSubcategories/data/useHomeAdsData.ts` — `useInfiniteQuery`, queryKey должен включать sort + fingerprint фильтров (после **LIST-M3**).
- `satib/utils/searchFilters.ts` — `SearchFilterPayload`, `NormalizedSearchQuery`.

---

## 8. Open questions (для продукт/API)

1. Имена query для цены/локации/condition — **camelCase** (как сейчас `categoryId`) vs **snake_case** (`category_id` как в `getMyAds`) для публичных лент?
2. Нужен ли отдельный **capabilities** endpoint для sort/filter по `categoryId` (R&D Option 3) в v1 или откладывается?
3. Поддерживаются ли на `/search/ads` все sort-режимы из «Мои объявления», или подмножество?

---

## 9. LIST-B1 — верификация и sign-off (mobile + API)

**Требование ADR:** неизвестный `sort` → **HTTP 400** (не подмена дефолтом без сигнала клиенту).

| Слой | Статус (2026-04-10) |
|------|---------------------|
| Реализация API в этом репозитории | N/A — сервис вне монорепы |
| Staging: `sort=invalid` → 400 + тело §4 | **Ожидает команды API** (чеклист §6 п.2, п.5) |
| Mobile: сериализация query | `buildCursorAdsQueryParams`; **`sort` по умолчанию не отправляется** (стейдж: 400 `property sort should not exist`). Включить после whitelist на API: **`EXPO_PUBLIC_SATIB_ADS_PUBLIC_LIST_SORT=1`** в `.env` / EAS. |
| Mobile: разбор 400 | `parseSearchAdsListValidationError` + Jest `parseSearchAdsListValidationError.test.ts`, `searchAdsListValidation.contract.test.ts` |

**Sign-off (docs):** требование «неизвестный `sort` → 400» зафиксировано в §3–§4; после появления staging API команда обновляет таблицу выше (дата, окружение, пример ответа).

**Follow-up UX:** показ toast/overlay при validation-error в `useHomeAdsData` — опционально (план §G эпика); парсер готов.

---

## 10. ML-0 — Menu location (mobile bridge, 2026-04-12)

**Статус:** в монорепе нет зафиксированного OpenAPI-файла ads-service; иерархия **страна → регион → город** для списков на стейдже **не подключена**.

**Решение до API (Option 2):** клиент хранит выбор в **`createSyncStorage`** (`userAdLocationPreference`) и передаёт в `GET /search/ads` / `GET /ads` только существующий query-параметр **`location`** = **название города** (строка). После появления в OpenAPI стабильных **`cityId` / `regionCode`** — расширить `GetAdsParams` + `buildCursorAdsQueryParams` и обновить эту секцию.

**Источник правды по UI-спискам (временно):** статический модуль `satib/features/userAdLocationPreference/menuLocationStaticCatalog.ts` (узкий набор стран/регионов/городов под `market` **uz** / **kz**).
