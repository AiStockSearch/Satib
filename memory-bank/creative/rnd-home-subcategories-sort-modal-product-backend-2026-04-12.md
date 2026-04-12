# R&D: HomeSubcategories — модалка «Сортировать по»: продуктовые режимы, бэкенд и проверка

**Date:** 2026-04-12  
**Task:** `home-subcategories-sort-modal-product-backend-2026-04-12` (follow-up к `home-listings-sort-filter-backend-validation-2026-04-10`, архив `home-subcategories-sort-toolbar-active-indicator-2026-04-10`)  
**Status:** final  
**Triggered by:** `/rnd` (запрос: субкатегории — опции «сначала новые/старые/дешёвые/дорогие/популярные» + сброс, интеграция с API, способ верификации)

## Research Question

Как привести **UX модалки сортировки** на `HomeSubcategories` в соответствие с продуктом и **курсорной** лентой `GET /search/ads` / `GET /ads`, не нарушая контракт пагинации и уже принятые решения по валидации query?

## Constraints (non-negotiable)

- **Mobile (Satib):** React Navigation; лента — **TanStack React Query** (`useInfiniteQuery` + `useQuery`); в **queryKey** должны входить все измерения выдачи, включая `sort` и fingerprint фильтров (`stableSearchAdsFilterKey`).
- **Курсорная пагинация:** смена `sort` обязана **сбрасывать цепочку страниц** (новый `initialPageParam` / refetch без старого cursor) — сортировка по «текущей странице» на клиенте для бесконечной ленты **недопустима** как канон.
- **As-is в коде (важно):**
  - `useHomeCustomText` задаёт `sortModalOptions`: id `new` / `old` с подписями **«По алфавиту…»**, тогда как `useHomeAdsData` маппит `new` → **`date_desc`**, `old` → **`date_asc`** — **рассинхрон подписи и поведения** (баг копирайта/модели, не бэкенда).
  - `HomeSubcategories.connected`: выбор **`reset`** уже приводит к `selectedSortId = null` (`HOME_SUBCATEGORIES_SORT_MODAL_RESET_ID`) — **сброс функционален** для query; client-side сорт блока субкатегорий в `useHomeBackendViewModel.toSortedItems` по-прежнему реагирует на `new`/`old` как на **localeCompare заголовков** (отдельный слой от API).
  - Тип **`PublicAdsListSort`** в `satib/api/ads/adsApi.ts` сейчас:  
    `'date_desc' | 'date_asc' | 'views_desc' | 'RANK_DESC' | 'RANK_ASC'` — **нет** `price_asc` / `price_desc`.
  - Отправка `sort` в публичные ленты gated флагом **`EXPO_PUBLIC_SATIB_ADS_PUBLIC_LIST_SORT=1`** (`publicCursorAdsQueryShouldSendSort`) из-за исторического 400 `property sort should not exist` на стейдже (см. handoff).
- **Существующие артефакты (не дублировать, а уточнять):**
  - `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md` — **Option 1**: enum в OpenAPI + 400 + полный набор в queryKey.
  - `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` §3 — перечень `sort` для согласования с `GET /ads/my`.
  - `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md` — валидация query.
  - `memory-bank/creative/rnd-advertisement-sorting-modal.md` + ADR `adr-20260323-advertisement-sorting-modal-client-runtime.md` — **client-side** для экрана `Advertisement`; на **курсорных** лентах канон — **server-side** (уже зафиксировано в rnd-home-listings).

## Options

### Option A — Расширить серверный enum + единый маппинг UI → `sort` (рекомендуется)

**Описание:** Зафиксировать в OpenAPI **новые** литералы для цены (например `price_asc`, `price_desc` — точные имена с командой API) и семантику «популярности» (кандидаты: **`views_desc`**, **`RANK_DESC`** — выбрать один продуктовый смысл «Популярные»). Клиент: расширить `GetMyAdsParams['sort']` / `PublicAdsListSort`, таблица `sortId → PublicAdsListSort | undefined`, опции модалки из Lingui, **`isHomeSubcategoriesSortAppliedToQuery`** и индикатор toolbar — по тем же id, что уходят в query. Сброс — по-прежнему `null` + исключение `sort` из query.

**Скетч:** один модуль `mapHomeSubcategoriesSortIdToPublicSort(sortId)` + тесты; `useHomeAdsData` использует его вместо inline `if (sortId === 'new')`.

### Option B — Гибрид: дата/ранг на сервере, цена — клиентский re-sort только видимых элементов

**Описание:** Для «дешёвые/дорогие» сортировать массив уже загруженных карточек без нового запроса.

**Минусы:** ломает ожидание пользователя при infinite scroll (порядок не соответствует «всей» выдаче); конфликт с рекомендациями rnd-home-listings и ADR по курсорным лентам.

### Option C — `GET /search/ads/capabilities` (динамические опции сортировки по категории)

**Описание:** Как **Option 3** в `rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`: сервер отдаёт список допустимых режимов для `categoryId`.

**Когда:** если набор сортировок сильно зависит от категории или меняется без релиза приложения. До этого статический список + Option A быстрее.

## Trade-offs

| Criterion | Option A — server enum + mapper | Option B — client price sort | Option C — capabilities |
|-----------|----------------------------------|------------------------------|---------------------------|
| Корректность пагинации | Высокая | Низкая для цены | Высокая |
| Согласованность с ADR/handoff | Прямая | Риск расхождения | Высокая при сложных категориях |
| Время до v1 | Среднее (нужен API) | Низкое | Высокое |
| Поддержка | Один источник правды | Два источника порядка | +1 endpoint + кеш |

## Recommendation

**Option A** — целевое решение: продуктовые пункты **«Сначала новые / старые»** → `date_desc` / `date_asc`; **«Популярные»** → согласовать с бэкендом (**`views_desc`** или **`RANK_DESC`**, зафиксировать в OpenAPI и копирайте); **«Сначала дешёвые / дорогие»** → только после появления **ценовых** литералов в контракте публичных лент (расширение типа в `adsApi.ts` + whitelist на Nest DTO). До готовности API: либо **скрыть** пункты цены в UI, либо показывать disabled + «скоро» (продукт).

**Немедленно (без ожидания API):** исправить **`useHomeCustomText`** — подписи для `new`/`old` на «Сначала новые» / «Сначала старые» (или эквивалент из макета), чтобы модель совпадала с `useHomeAdsData`.

**Сброс:** текущая реализация Connected уже корректна для server query; при расширении опций убедиться, что **`isHomeSubcategoriesSortAppliedToQuery`** отражает все ненулевые `sort` в query.

### Как проверить сортировку (verification)

1. **Unit / contract (локально, CI):** тесты на `mapHomeSubcategoriesSortIdToPublicSort` + существующие тесты `buildCursorAdsQueryParams` / `buildSearchAdsFilterParams` с `EXPO_PUBLIC_SATIB_ADS_PUBLIC_LIST_SORT=1` — ожидаемый query содержит `sort=…`.
2. **Интеграция со staging:** при включённом флаге — ручная проверка: два объявления с разными `publishedAt` / ценой / просмотрами; смена опции → новый порядок в ленте и **сброс** курсора (нет «дыр» между страницами).
3. **Негатив:** по ADR — запрос с недопустимым `sort` → **400**; клиент уже умеет парсить класс ошибок (`parseSearchAdsListValidationError` / `SORT_QUERY_REJECTED`) — регрессия при смене whitelist на API.
4. **Опционально:** тонкий MSW/integration test на `searchAds`, assert что axios вызван с ожидаемым `params.sort` при выборе опции (если появится стабильный хук выбора в тестах).

## Impact on RFC / ADR

- **RFC:** дополнить `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md` или общий search-RFC блоком «Sort modes UI ↔ query» при фиксации имён `price_*`.
- **ADR:** новый ADR не обязателен, если расширение только дополняет **adr-20260410-search-ads-list-query-validation**; при смене политики неизвестных ключей — отдельный ADR.
- **Contradicts existing ADR:** **NO**.

## References

- Код: `satib/screens/HomeSubcategories/hooks/useHomeCustomText.ts`, `data/useHomeAdsData.ts`, `data/isHomeSubcategoriesSortAppliedToQuery.ts`, `HomeSubcategories.connected.tsx`
- API: `satib/api/ads/adsApi.ts` — `PublicAdsListSort`, `publicCursorAdsQueryShouldSendSort`, `buildCursorAdsQueryParams`
- Документы: `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`, `memory-bank/creative/rnd-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md`, `memory-bank/backend-handoff-search-ads-query-2026-04-10.md`
- Swagger (вне репо): `https://dev.satib.uz/serverApi/docs/?urls.primaryName=ads-service` — сверка enum `sort` для `GET /search/ads` / `GET /ads`
