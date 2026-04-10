# R&D: Листинги — сортировка и фильтры на экранах + валидация на бэкенде

**Date:** 2026-04-10  
**Task:** `home-listings-sort-filter-backend-validation-2026-04-10` (follow-up к `home-subcategories-ads-display-2026-04-09`)  
**Status:** final  
**Triggered by:** `/rnd` (запрос по `satib/screens/HomeSubcategories` и «на всех экранах»)

## Research Question

Как спроектировать **единый контракт сортировки и фильтров** для листинговых экранов (в т.ч. `HomeSubcategories`), чтобы параметры **проходили серверную валидацию**, пагинация оставалась корректной, а мобильный клиент не разъезжался по разным локальным эвристикам?

## Constraints (non-negotiable)

- **Mobile (Satib):** React Native / Expo, TypeScript, React Navigation; server state — **TanStack React Query**; списки с курсором — ключи кеша должны включать **все параметры выдачи** (market/locale/category + sort + фильтры).
- **Backend (Go):** публичные ленты через HTTP (в проекте уже есть `GET /ads`, `GET /search/ads`, `getMyAds` с полем `sort`); валидация недопустимых комбинаций — **явные 4xx** с предсказуемым телом (код/поле), без «тихого» игнора параметров.
- **As-is в коде:**
  - `HomeSubcategories`: `SortingModal` + кнопка фильтра → `navigateToHomeSearchOrFilters` → `CategoryFilters`; `sortId` маппится в `date_desc` / `date_asc` и уходит в `adsApi.searchAds` / `getAds` (`satib/screens/HomeSubcategories/data/useHomeAdsData.ts`).
  - Toolbar «Сортировка» в репозитории привязан к **блоку субкатегорий** (`HomeBlocksRenderers`), а не ко всем экранам приложения — формулировка «на всех экранах» в продуктовом смысле трактуется как **все экраны с лентой объявлений / поисковой выдачей**, а не буквально каждый route.
- **Существующие ADR / R&D (не отменяем, уточняем границу):**
  - ADR `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md` — **client-side sort** для экрана `Advertisement` в момент принятия (когда не было контракта). В **Consequences** уже зафиксирован риск и необходимость миграции на server-side при реальной list-pagination.
  - R&D `memory-bank/creative/rnd-home-subcategories-ads-display-2026-04-09.md` — источник ленты `HomeSubcategories`: `searchAds` для infinite feed.
  - R&D `memory-bank/creative/rnd-advertisement-sorting-modal.md` — сравнение подходов; для API-пагинации рекомендован server-side как целевое состояние.

## Options

### Option 1 — Канонические query-параметры + OpenAPI enum + 400 (рекомендуется как база)

**Описание:** Расширить и зафиксировать контракт `GET /search/ads` и при необходимости `GET /ads` единым набором query-параметров: `sort` (строгий enum, совместимый с уже используемым в `GetAdsParams` / `GetMyAdsParams`), фильтры (цена, регион, атрибуты, «только с фото» и т.д. — по продукту). Сервер при неизвестном `sort` или недопустимой комбинации возвращает **400** + структурированная ошибка (`code`, `field`). Клиент: один модуль маппинга «UI id → query», все параметры — в **queryKey** `useInfiniteQuery`.

**Скетч:**

- OpenAPI: `sort` = enum; описание стабильной семантики пагинации (сорт должен быть детерминирован с cursor).
- Go: валидация на уровне handler / binding; общие ошибки для mobile parser.
- `adsApi.searchAds(params)` / `getAds`: тип `params` расширяется, проброс без «лишних» полей.
- UI: общий компонент уровня `RealEstateSortFilterToolbar` / паттерн из `AdvertisementScreenFilterBar` — кнопки Sort + Filters; применение фильтра либо обновляет query и **сбрасывает курсор**, либо ведёт на экран, который уже собирает итоговый query (см. связку с `CategoryFilters`).

### Option 2 — Только клиентский union типов + «доверяем» серверу без machine-readable ошибок

**Описание:** Клиент держит TypeScript union, синхронизированный с документацией; сервер валидирует, но контракт ошибок не стандартизирован. При 400 — общий toast «Параметры поиска устарели».

**Скетч:** минимальные изменения на Go; быстрый старт. Минус — плохой UX, сложнее дебажить рассинхрон версий приложения и API.

### Option 3 — Meta-endpoint «допустимые сортировки/фильтры» (динамический UI)

**Описание:** Например `GET /search/ads/capabilities?categoryId=` → `{ sortOptions, filterSchema, defaults }`. Клиент строит опции `SortingModal` и поля фильтров из ответа; сервер остаётся единственным источником допустимых значений (важно для разных категорий и A/B).

**Скетч:** React Query кеш на meta + инвалидация при смене категории; fallback на статический конфиг при ошибке meta (опционально).

**Связь с существующим:** `CategoryFilters` + `utils/searchFilters.ts` уже задают направление «нормализованный payload»; meta-endpoint может подпитывать схему вместо хардкода.

## Trade-offs

| Criterion | Option 1 — query + OpenAPI + 400 | Option 2 — TS union only | Option 3 — capabilities API |
|-----------|----------------------------------|---------------------------|-----------------------------|
| Security / consistency | Высокая: сервер отвергает мусор | Средняя | Высокая |
| Go/RN compatibility | Прямое соответствие axios params + RQ keys | Быстро, но хрупко | Доп. запрос + кеш |
| Performance | Без лишних round-trip | Без лишних round-trip | +1 запрос на категорию/сессию |
| Maintainability | Высокая при дисциплине OpenAPI | Низкая при эволюции API | Высокая при сложных категориях |
| Docker/CI impact | Генерация/проверка OpenAPI в CI | Минимальная | Средняя (контракт meta) |
| Time to implement | Средний (контракт + клиент + тесты) | Низкий | Высокий |

## Recommendation

**Option 1** принять как **обязательный минимум** для задачи «сортировку валидирует бэкенд»: явный enum `sort` (и аналогично остальные фильтры) в OpenAPI, серверная валидация с **400 + структурированной ошибкой**, полный набор параметров в **queryKey** бесконечной ленты.

**Option 3** добавить **когда** набор допустимых сортировок/фильтров зависит от категории или часто меняется без релиза приложения; до этого момента статический список опций в клиенте + Option 1 достаточны.

**Option 2** не рекомендуется как целевой, если продукт явно просит «валидацию с бэка» как часть UX (нужен предсказуемый отклик и версионирование).

**Связь с ADR-20260323:** для экранов с **курсорной пагинацией и серверным источником** (`searchAds`, публичные ленты) канон — **серверная сортировка**; для исторического сценария `Advertisement` с локальным каталогом ADR остаётся описанием прошлого решения, миграция — отдельный шаг `/adr` при смене источника данных.

## Impact on RFC / ADR

- **RFC:** завести или дополнить раздел «Search / listings» в продуктовом RFC (параметры `GET /search/ads`, семантика cursor при смене sort/filter).
- **ADR:** при фиксации контракта — новый ADR «search ads query validation» или дополнение к ADR по ads/search (не редактировать иммутабельные архивы).
- **Contradicts existing ADR:** **NO** — уточняет зону применимости (курсорные ленты vs локальный каталог) и повторяет заявленный в ADR путь миграции на server-side.

## References

- Код: `satib/screens/HomeSubcategories/Home.connected.tsx`, `data/useHomeAdsData.ts`, `satib/api/ads/adsApi.ts` (`searchAds`, `GetAdsParams.sort`)
- Навигация фильтров: `satib/navigation/navigateToHomeSearchOrFilters.ts`, `CategoryFilters`
- UI-прецеденты: `satib/screens/RealEstateCategory/RealEstateSortFilterToolbar/`, `satib/screens/advertisement-screen/components/AdvertisementScreenFilterBar/`
- ADR: `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`
- R&D: `memory-bank/creative/rnd-advertisement-sorting-modal.md`, `memory-bank/creative/rnd-home-subcategories-ads-display-2026-04-09.md`
