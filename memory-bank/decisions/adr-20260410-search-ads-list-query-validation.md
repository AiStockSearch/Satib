# ADR-20260410-search-ads-list-query-validation: Публичные ленты объявлений — серверная валидация sort/filter в query

**Date:** 2026-04-10  
**Status:** Accepted  
**Task:** `home-listings-sort-filter-backend-validation-2026-04-10`  
**Triggered by:** /adr (после R&D `rnd-home-listings-sort-filter-backend-validation-2026-04-10`)

## Context

Листинговые экраны (в т.ч. `HomeSubcategories`) получают объявления через **курсорную пагинацию** (`GET /search/ads`, при необходимости зеркально `GET /ads`). Параметры сортировки и фильтров должны быть **источником правды на сервере**: иначе клиент может отправить устаревшие или подделанные значения, кеш React Query перестанет соответствовать выдаче, а cursor-семантика станет недетерминированной.

Отдельно исторически принято решение **ADR-20260323** (client-side сортировка модалкой на экране `Advertisement` при отсутствии контракта). Оно **не отменяется** этим ADR: ниже фиксируется зона **публичных серверных списков** с cursor, где канон — **валидация и применение параметров на бэкенде**.

**Слои:**

- **Backend (Go / HTTP):** описание query в OpenAPI; строгая валидация; ответ **400** с предсказуемым телом (код/поле) при недопустимых значениях; не игнорировать «неизвестный sort» молча.
- **Shared контракт:** enum и имена полей в OpenAPI (и при наличии — сгенерированные/ручные типы на клиенте), единая модель ошибки валидации.
- **Mobile (Satib):** `adsApi.searchAds` / `getAds` пробрасывают только согласованные поля; **все** параметры выдачи (включая `sort` и фильтры) входят в **queryKey** `useInfiniteQuery`; при смене sort/filter — сброс курсора и новый запрос; обработка 400 в connected-слое (fallback на дефолт или сообщение пользователю).

## Decision

**Для публичных курсорных лент объявлений (`GET /search/ads` и при согласовании — `GET /ads`) закрепить канонические query-параметры (включая `sort` как enum и продуктовые фильтры), задокументировать их в OpenAPI, валидировать на сервере и возвращать структурированную ошибку при нарушении; на мобильном клиенте отражать полный набор этих параметров в ключах кеша React Query и не полагаться на локальную пересортировку как на единственный источник порядка при бесконечной подгрузке.**

Опционально позже (отдельное решение / RFC): **capabilities-endpoint** для динамического списка допустимых sort/filter по категории, если продукт требует менять опции без релиза приложения.

## Alternatives Considered

### Option A — Валидация только на клиенте (rejected)

TypeScript union без жёсткого контракта ошибок на сервере. Отклонено: не выполняет требование доверия к бэкенду, усложняет рассинхрон версий приложения и API.

### Option B — Тихий игнор неизвестных query на сервере (rejected)

Сервер отдаёт 200 с дефолтной сортировкой. Отклонено: ломает предсказуемость, маскирует баги клиента и усложняет отладку cursor.

### Option C — Канон query + OpenAPI + явные 400 (chosen)

Соответствует R&D Option 1; обеспечивает единый источник правды для пагинации и возможность версионирования контракта.

## Consequences

**Positive:**

- Порядок и фильтрация выдачи согласованы с курсором и индексами на сервере.
- Клиентский кеш React Query детерминирован: смена параметров даёт новый ключ и корректный refetch.
- Явные ошибки упрощают мониторинг и поддержку.

**Negative / trade-offs:**

- Требуется согласование и поддержка enum/полей на бэкенде и в OpenAPI при каждом расширении фильтров.
- Полная миграция экранов, которые до сих пор полагаются только на client-side sort (вне зоны публичного cursor-list), остаётся отдельными задачами.

**Security impact:** low — публичные read-only списки; валидация снижает риск неожиданных query-паттернов и упрощает rate/limit политики на известном наборе параметров.

## Implementation Notes

- **Backend:** handler binding + общий формат ошибки валидации (совместимый с существующим парсером ошибок в `satib`, где применимо).
- **OpenAPI:** зафиксировать `sort` и остальные фильтры как documented enums / схемы.
- **Mobile:** расширить `GetAdsParams` / вызовы `searchAds` и `getAds`; обновить `queryKey` в `useHomeAdsData` и аналогах; единый mapper «UI id → API sort» (переиспользование с `getMyAds` там, где значения совпадают).
- **Связь с ADR-20260323:** экран `Advertisement` с локальным каталогом остаётся под прежним ADR до отдельной миграции на серверный список; публичные ленты — под этим ADR.

## References

- RFC (контракт `/search/ads`, follow-up sort/filter): `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md`
- Backend handoff (query/sort/filter): `memory-bank/backend-handoff-search-ads-query-2026-04-10.md`
- R&D: `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`
- Related ADR (другая зона): `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`
- Home data layering: `memory-bank/decisions/adr-20260403-home-backend-viewmodel-layering.md`
- Код (точки входа): `satib/api/ads/adsApi.ts`, `satib/screens/HomeSubcategories/data/useHomeAdsData.ts`
