# RFC: экран «Мои объявления» — follow-up (поиск, пуш-инвалидация, пробелы API/UX)

**Task ID:** `my-ads-screen-followup-2026-04-05`  
**Date created:** 2026-04-05  
**Last synced:** 2026-04-05 (`/build` MA-FU-M7.0–**M7.9**; `/microtasks` — фазы A–D, M1.Q*; `/sync_rfc` — семантика бейджа)  
**Phase:** IDEA → PLAN (сбор контекста и вопросов к бэкенду/продукту)  
**Status:** draft (ожидает ответов по открытым вопросам)  
**Complexity:** Level 2

---

**Document links**

- **task_id:** `my-ads-screen-followup-2026-04-05`
- **RFC file:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md` (кэш списка / overlay / маппинг статусов; предыдущий эпик)
- **Precursor RFC:** `memory-bank/rfc/rfc-my-ads-ads-service-full-actions-2026-03-27.md` (promote / bump-free / archive, paidStatus, non-goals)
- **R&D:** `memory-bank/creative/rnd-my-ads-runtime-cache-and-status-mapping.md`
- **Backend / contracts:** `memory-bank/features/my-ads-screen-followup-2026-04-05/contracts.md` (заготовка; заполнять по ответам на Q1–Q11) и/или отдельный `backend-handoff-*` при появлении
- **Feature hub:** `memory-bank/features/my-ads-screen-followup-2026-04-05/README.md`
- **Product brief:** —
- **Impact map:** § **Scope & Impact Analysis** (ниже)
- **Test matrix:** § **Test plan** ниже; при росте — `memory-bank/features/my-ads-screen-followup-2026-04-05/test-matrix.md`
- **Runbook:** —
- **Engineering changelog:** `memory-bank/progress.md`, `memory-bank/decisionLog.md` (запись `/sync_rfc`), reflection по task_id после `/build`
- **PR / commits:** —
- **Archive (when done):** `memory-bank/archive/<timestamp>-my-ads-screen-followup-2026-04-05/`

---

## Summary

На экране «Мои объявления» уже есть: пагинация `GET /serverApi/ads/my`, фильтр статусов, сортировки (в т.ч. «релевантные» без `sort` в query), дебаунс поиска, клиентский fallback-каталог, мутации из предыдущего RFC (promote / bump-free / archive), бейдж в хедере по **числу активных статус-фильтров** (0/1, не count объявлений), подписка на **`my-ads:invalidate`** при push **`my_ads_update`**.

Этот RFC собирает **остаточный контекст** и **явные вопросы**, без которых нельзя честно закрыть продуктовые обещания в UI (поиск, republish, редактирование, автопродление «выкл», серверная семантика фильтров).

---

## Business requirements

- **Модалка «Статусы объявлений»** — это **фильтр по статусу**, а не «просто счётчики». Строка **«Все объявления»** = **фильтр не применён** (снят выбор конкретного статуса). Любой из остальных пунктов (**Активные**, **Неопубликованные**, **На модерации**, **Архив** и т.д. по продукту) = **выбран ровно один** статусный фильтр.
- **Бейдж на иконке фильтра в хедере** (`AdvertisementViewProps.cartCount` → `AppHeader` badge): отображать **сколько активных статус-фильтров** — **`0`**, если выбрано «Все объявления»; **`1`**, если выбран любой конкретный статус. **Не** подставлять сюда число объявлений и не число из строки «Все объявления». Информативные счётчики по категориям остаются **только** в списке модалки (`statusListItems[].count` по текущей выборке `loadedItems`).
- В приложении сейчас **4 именованных статуса** в модалке + «Все» (см. `useAdvertisementStatusListItems`); объединение **active + advertised** в «Активные». Если продукт требует **пятую отдельную строку** (например отдельно «Рекламируется») — отдельная задача: маппинг API + UI.
- Семантика поиска и фильтров на `GET /ads/my` должна совпадать с копирайтом в приложении (или копирайт скорректирован под контракт).
- Пользователь получает актуальный список после серверных изменений (push `my_ads_update` → клиентская инвалидация уже есть; уточнить частоту и payload).
- Действия «Редактировать», «Опубликовать снова» и выключение автопродления не остаются вечными заглушками «В разработке» без согласованного API/UX.
- Пользовательские строки проходят через Lingui после стабилизации текстов.

---

## Problem / Goal

1. Зафиксировать с **backend** контракт **`search`** для `GET /ads/my` и поведение при пустом/частичном совпадении.
2. Согласовать **push**: тип **`my_ads_update`** — когда шлётся, нужен ли payload (adId, reason), достаточно ли глобальной инвалидации списка.
3. Закрыть **UX-дыры**: «Редактировать» и часть сценариев сейчас ведут в модалку «В разработке»; **republish** на карточке — убедиться в наличии API и едином flow с меню.
4. Вынести оставшиеся **русские строки** из hooks/guards в Lingui там, где они пользовательские.
5. При необходимости — расширить **тесты** (инвалидация по событию шины, push-router уже покрыт для `my_ads_update`).

---

## Non-goals (на этом этапе RFC)

- Массовые (bulk) операции по объявлениям.
- Полный редизайн карточки / новые блоки аналитики.
- Замена React Query на другой data-layer.

---

## Scope & Impact Analysis

| Область | Где в коде | Заметки |
|--------|------------|---------|
| VM экрана | `satib/screens/advertisement-screen/hooks/useAdvertisementScreenViewModel.ts` | Собирает список, сортировку, поиск, модалки; `cartCount` = **0 \| 1** по активному статус-фильтру (не число объявлений) |
| Пагинация + кэш | `useAdvertisementMyAdsPagination.ts`, `myAdsPaginationReducer.ts`, `advertisementMyAdsMapping.ts` | Ключ кэша: search, status, sort, with-photo |
| Действия по объявлению | `useAdvertisementActions.ts`, `useAdvertisementActions.guards.ts` | edit → «В разработке»; неизвестный paidStatus → «В разработке» |
| Пуш → шина | `satib/core/push/PushRouter.ts` | `my_ads_update` → `eventBus.emit('my-ads:invalidate')` |
| События | `satib/core/events/events.types.ts` | `'my-ads:invalidate': undefined` |
| Подписка списка | `useMyAdsRemoteInvalidateSubscription.ts` | `useEventBusListener('my-ads:invalidate', …)` → `reload()` |
| Типы экрана | `satib/types/advertisementScreen.types.ts` | Комментарии по семантике `search` в пропсах |

**Риски регрессии:** изменение query-ключа пагинации, маппинга статусов, push-типов; правки в `adsApi` затрагивают экран и тесты `Advertisement.connected.test.tsx`, `PushRouter.test.ts`.

---

## Data contracts & types

- **HTTP:** `GET /serverApi/ads/my` — параметры `status`, `search`, `sort`, пагинация (как в `satib/api/ads/*`); мутации — см. precursor RFC.
- **События приложения:** `AppEventMap['my-ads:invalidate']` = `undefined`; эмит из `PushRouter` при `meta.type === 'my_ads_update'`.
- **Push:** `AppEventMap['push:received']` — согласовать расширение payload для точечных обновлений (Q5).
- **UI types:** `AdvertisementViewProps`, `AdvertisementItemModel` в `satib/types/advertisementScreen.types.ts`.

Канон ответов бэкенда после согласования — **`memory-bank/features/my-ads-screen-followup-2026-04-05/contracts.md`**.

---

## Edge cases & acceptance criteria

- Пустой поиск / пустая выдача: соответствие контракту (Q1).
- Пагинация при «релевантной» сортировке без `sort`: стабильность порядка (Q2).
- Фильтр `unpublished` и `with-photo`: честное поведение при ограничениях API (Q3–Q4).
- Неизвестный `paidStatus`: до маппинга — модалка «В разработке» (сохраняем текущее поведение).
- После имплементации: `pnpm test` зелёный для `advertisement-screen` и `PushRouter`; при добавлении инвалидации в тестах — обёртка `AppCoreProvider` + `EventBus`.

---

## User-facing flows (целевое состояние после ответов)

```mermaid
flowchart LR
  A[Мои объявления] --> B[Список + пагинация]
  A --> C[Поиск в баре / модалка]
  A --> D[Фильтр статуса]
  B --> E[Меню действий]
  E --> F{Редактировать}
  F -->|после бэка| G[Edit flow / экран]
  F -->|сейчас| H[В разработке]
  E --> I[Republish]
  E --> J[Promote / bump-free / archive]
  K[Push my_ads_update] --> L[Инвалидация списка]
```

---

## Architecture decisions

- Кэш и overlay первой страницы «Мои объявления», маппинг статусов UI ↔ API — зафиксированы в **ADR** `adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md` (эпик 2026-03-27). Новые решения по контрактам search/republish/edit — добавлять ADR при необходимости и строку сюда.

---

## R&D references

- `memory-bank/creative/rnd-my-ads-runtime-cache-and-status-mapping.md` — кэш, статусы, overlay.

---

## Open questions (требуют решения)

Закрытие: ответ зафиксировать в § **Decision log** (строка Dn) и в `memory-bank/features/my-ads-screen-followup-2026-04-05/contracts.md` в указанном разделе.

| Q | Тема | Microtask(s) | Куда писать ответ в contracts.md |
|---|------|--------------|-----------------------------------|
| Q1 | Семантика `search` | MA-FU-M1, M2 | § GET /ads/my → `search` |
| Q2 | `sort` / «релевантные» / стабильность пагинации | MA-FU-M1, M7 | § GET /ads/my → `sort` |
| Q3 | `unpublished` ↔ backend-статусы | MA-FU-M1 | § GET /ads/my → `status` |
| Q4 | «С фото»: сервер vs клиент | MA-FU-M1, M2 | § GET /ads/my → фильтр фото |
| Q5 | Push `my_ads_update` | MA-FU-M1, M7 | § Push |
| Q6 | Edit flow | MA-FU-M1, M3 | § Edit |
| Q7 | Republish | MA-FU-M1, M4 | § Republish |
| Q8 | Autorenew off + ошибки | MA-FU-M1, M5 | § Autorenew / ошибки |
| Q9 | `paidStatus` enum | MA-FU-M1 | § paidStatus |
| Q10 | Lingui (техдолг копирайта) | M6 | § Локализация / перечень ключей |
| Q11 | Analytics | продукт + M7 при внедрении | § Analytics |

### Q1. Семантика `search` в `GET /ads/my`

- **Связь:** MA-FU-M1, M2 · contracts § `search`.
- **Вопрос:** по каким полям ищет бэкенд (только название, название + город/`locationText`, описание)?
- **Вопрос:** регистронезависимость, токенизация, языки?
- **Вопрос:** при отсутствии результатов — гарантированно пустой список или fallback?
- **Действие клиента после ответа:** обновить копирайт placeholder/подсказку (`AdvertisementViewProps.adListSearchPlaceholder` и тексты модалки поиска), при расхождении — ослабить клиентский fallback-фильтр только для dev/mock.

### Q2. Сортировка «релевантные» / отсутствие `sort` в query

- **Связь:** MA-FU-M1, M7 · contract § `sort`.
- **Вопрос:** подтвердить, что отсутствие параметра `sort` = порядок по релевантности согласно бэкенду (и стабилен ли он при пагинации).
- **Риск:** рассинхрон страниц при нестабильном порядке — нужен ли серверный `cursor`/`sortKey` в метаданных.

### Q3. Фильтр «Неопубликованные» (`unpublished`)

- **Связь:** MA-FU-M1 · contract § `status` / unpublished.
- **Вопрос:** какой набор backend-статусов маппится в `unpublished` (один запрос или union / несколько вызовов)?
- **См. также:** предыдущий RFC § Open questions — до ответа клиент может оставаться с компромиссом или «В разработке» для части данных.

### Q4. Сортировка / фильтр «С фото» (`with-photo`)

- **Связь:** MA-FU-M1, M2 · contract § фильтр фото.
- **Вопрос:** поддерживает ли API фильтр «только с фото»? Если нет — зафиксировать честное ограничение: post-filter только в пределах загруженных страниц (уже заложено в клиенте как компромисс).

### Q5. Push `my_ads_update`

- **Связь:** MA-FU-M1, M7 · contract § Push.
- **Вопрос:** в каких бизнес-событиях шлётся (создание, смена статуса, модерация, оплата)?
- **Вопрос:** достаточно ли глобальной перезагрузки списка или нужна точечная подмена карточки по `adId` из payload?
- **Вопрос:** нужно ли дедуплировать частые пуши (debounce на клиенте уже может конфликтовать с «мгновенной» свежестью)?

### Q6. Редактирование объявления

- **Связь:** MA-FU-M1, M3 · contract § Edit.
- **Вопрос:** целевой UX — отдельный экран, WebView, deep link?
- **Вопрос:** какой endpoint и метод (например `GET/PATCH` объявления), нужны ли черновики?
- **Действие клиента:** заменить `onPressEdit` / пункт меню «Редактировать» на навигацию после появления контракта.

### Q7. Republish (повторная публикация)

- **Связь:** MA-FU-M1, M4 · contract § Republish.
- **Вопрос:** есть ли отдельный endpoint или это смена статуса через существующий PATCH?
- **Вопрос:** отличия для «снято с показа» vs «архив»?
- **Связь с UI:** `ListingRepublishActionsRow`, `onPressRepublish` в VM — сверить с Swagger и единым текстом ошибок.

### Q8. Автопродление: выключение и ошибки

- **Связь:** MA-FU-M1, M5 · contract § Autorenew.
- **Вопрос:** симметричен ли «выкл» к `bump-free` или отдельный метод?
- **Вопрос:** какие коды ошибок и тексты для кошелька / лимитов — чтобы заменить захардкоженные строки в success/fail модалках на Lingui + ключи ошибок.

### Q9. `paidStatus` / пакеты продвижения

- **Связь:** MA-FU-M1 · contract § paidStatus.
- **Вопрос:** полный enum кодов с бэкенда и маппинг на UI-каталог (`PROMOTION_CATALOG`).
- **До ответа:** текущее поведение «неизвестный код → В разработке» остаётся валидным.

### Q10. Локализация

- **Связь:** MA-FU-M6 · contract § Локализация (список модулей/ключей после аудита).
- **Не вопрос к бэкенду:** техдолг — пройти `useAdvertisementActions`, `useAdvertisementActions.guards`, пользовательские строки в модалках без `t`/`Trans`; вынести в Lingui после согласования формулировок с продуктом.

### Q11. Наблюдаемость

- **Связь:** продукт / аналитика; имплементация — уточнить в MA-FU-M7 при появлении гайда · contract § Analytics.
- **Вопрос:** какие analytics-события ожидаются для поиска, смены статуса, republish, ошибок мутаций (если есть гайд — приложить).

**Краткий чеклист (до закрытия реализации):**

- [ ] Q1 search semantics
- [ ] Q2 default sort / pagination stability
- [ ] Q3 unpublished mapping
- [ ] Q4 with-photo server vs client
- [ ] Q5 push payload / frequency
- [ ] Q6 edit flow
- [ ] Q7 republish API
- [ ] Q8 autorenew off + errors
- [ ] Q9 paidStatus enum
- [ ] Q10 Lingui pass
- [ ] Q11 analytics

---

## Integration points (для contracts.md)

- `GET /serverApi/ads/my` — query: `status`, `search`, `sort`, пагинация (`cursor`/`page` — как в текущем `adsApi`).
- `POST /serverApi/ads/{id}/promote`, `POST .../bump-free`, `PATCH .../archive` — см. RFC 2026-03-27.
- Push payload schema для `my_ads_update` (если расширяется) — согласовать с `AppEventMap['push:received']` / парсером пушей.

---

## Error model (ожидания)

- Для пользователя: сообщения через toast/модалки без сырых кодов; маппинг `parseApiError` + i18n keys где возможно.
- Для разработки: логи без PII; корреляция `adId` при мутациях (без токенов).

---

## Test plan (минимум после имплементации ответов)

- Контрактные тесты маппинга query для `GET /ads/my` (search/sort/status) при обновлении Swagger (дополняют **M7.1**).
- Юнит-тесты клиентского кэша пагинации: `buildMyAdsQueryKey`, `myAdsCacheReducer` (см. **MA-FU-M7.2–M7.3**); спецификация карточек статусов — `advertisementCardStatusSpec` (**MA-FU-M7.4**); счётчики модалки статусов — `countMyAdsStatusBuckets` (**MA-FU-M7.5**); сброс/сортировка модалки — `useAdvertisementSortingAndResetHandler` (**MA-FU-M7.6**); DTO→карточка списка — `mapBackendToUiItem` (**MA-FU-M7.7**); подписи сортировки — `useAdvertisementSortLabels` (**MA-FU-M7.8**); UX модалки статусов (ноль не disabled, «Сбросить» при пустом списке) — **MA-FU-M7.9**.
- UI: сценарий «после `my-ads:invalidate` список перезапрошен» (уже зависит от `AppCoreProvider` в тестах).
- PushRouter: `my_ads_update` (уже есть в `PushRouter.test.ts`).
- Ручной / Maestro: поиск + смена статуса + действие из меню после подключения edit/republish.

---

## Execution plan (Microtasks)

Синхронизировано с `memory-bank/tasks.md` § **Active Tasks** (`my-ads-screen-followup-2026-04-05`; `/microtasks` 2026-04-06 — фазы A–D, атомарные **M1.Q1–Q9**, **M1.Q11**, **MA-FU-M0** done).

| # | Microtask | Depends on | Owner | Status |
|---|-----------|------------|-------|--------|
| MA-FU-M0 | Бейдж фильтра статусов 0/1 (не count «Все»); тест connected | — | mobile | [x] |
| MA-FU-M1 | Заполнить `contracts.md` / handoff по ответам **Q1–Q9** (и **Q11** при гайде аналитики) | — | backend + mobile | [ ] |
| MA-FU-M2 | Копирайт + fallback поиска / «с фото» (Q1, Q4) | M1 (частично параллельно) | mobile | [ ] |
| MA-FU-M3 | Edit flow (Q6) | M1 | mobile | [ ] |
| MA-FU-M4 | Republish + единый контракт с меню (Q7) | M1 | mobile | [ ] |
| MA-FU-M5 | Autorenew off + i18n ошибок (Q8) | M1 | mobile | [ ] |
| MA-FU-M6 | Lingui в actions/guards/модалках (Q10) | продуктовые тексты | mobile + i18n | [ ] |
| MA-FU-M7.0 | Jest: `useMyAdsRemoteInvalidateSubscription` (`my-ads:invalidate` → `reload`) | — | tests | [x] |
| MA-FU-M7.1 | Jest: `mapSortToBackend` / `mapMyAdsStatusFilterToBackend` (снимок клиента) | — | tests | [x] |
| MA-FU-M7.2 | Jest: `buildMyAdsQueryKey` (кэш-ключ пагинации) | — | tests | [x] |
| MA-FU-M7.3 | Jest: `myAdsCacheReducer` (LRU, страницы, `requestId`) | — | tests | [x] |
| MA-FU-M7.4 | Jest: `advertisementCardStatusSpec` (бейджи, сэмплы, fallback builder) | — | tests | [x] |
| MA-FU-M7.5 | `countMyAdsStatusBuckets` + тесты; хук статус-модалки | — | mobile + tests | [x] |
| MA-FU-M7.6 | Jest: `useAdvertisementSortingAndResetHandler` (сброс / выбор сортировки) | — | tests | [x] |
| MA-FU-M7.7 | Jest: `mapBackendToUiItem` (DTO → карточка списка) | — | tests | [x] |
| MA-FU-M7.8 | Jest: `useAdvertisementSortLabels` (подписи сортировки / опции) | — | tests | [x] |
| MA-FU-M7.9 | Модалка статусов: счётчики с нулём, «Сбросить»; `ModalOptionRow.suppressZeroCountDisabled`; Jest | — | mobile + tests | [x] |
| MA-FU-M7 | Тесты: остаток (сверка с OpenAPI после M1/M2–M5, Maestro) | M2–M5 | tests | [ ] |

---

## Decision log (заполнять по мере согласований)

| ID | Вопрос | Решение | Дата |
|----|--------|---------|------|
| D1 | Q1 `search` (поля, локаль, пустой результат) | — | — |
| D2 | Q2 `sort` / релевантность / курсор | — | — |
| D3 | Q3 `unpublished` ↔ статусы API | — | — |
| D4 | Q4 «с фото» сервер vs клиент | — | — |
| D5 | Q5 push `my_ads_update` (события, payload, debounce) | — | — |
| D6 | Q6 edit (UX, endpoints) | — | — |
| D7 | Q7 republish (endpoint, withdrawn vs archive) | — | — |
| D8 | Q8 autorenew off + коды ошибок | — | — |
| D9 | Q9 `paidStatus` enum ↔ UI | — | — |
| D10 | Q10 Lingui: финальные строки / ключи | — | — |
| D11 | Q11 analytics: имена событий / свойства | — | — |

---

## Coverage checklist (`/sync_rfc`)

- [x] Блок **Document links** заполнен (в т.ч. hub, contracts path, ADR/R&D)
- [x] **Scope & Impact Analysis** с конкретными путями
- [x] Контракты: канон `features/.../contracts.md` + § Data contracts
- [x] Open questions (Q1–Q11): детализация + таблица трассировки Q↔microtask↔`contracts.md` + Decision log D1–D11
- [x] Execution plan ↔ `tasks.md`
- [ ] Ответы бэкенда/продукта внесены в Decision log и contracts — *после согласований*

---

## Changelog

- **2026-04-05 (14):** `/build` **MA-FU-M7.9** — модалка «Статусы объявлений» (`suppressZeroCountDisabled`, строка «Сбросить», `MY_ADS_STATUS_MODAL_RESET_FILTERS_ID`); Jest `ModalOptionRow` / `useAdvertisementStatusListItems`; правки `Advertisement.screen.test`, `HowToOrder* tests`; `tasks.md` Phase D; § Execution plan / Test plan.
- **2026-04-11 (13):** `/build` **MA-FU-M7.8** — Jest `useAdvertisementSortLabels.test.tsx`; `tasks.md` Phase D; § Execution plan / Test plan.
- **2026-04-10 (12):** `/build` **MA-FU-M7.7** — Jest `advertisementMyAdsMapping.backendToUi.test.ts` (`mapBackendToUiItem`); `tasks.md` Phase D; § Execution plan / Test plan.
- **2026-04-09 (11):** `/build` **MA-FU-M7.6** — Jest `useAdvertisementSortingAndResetHandler.test.tsx`; `tasks.md` Phase D; § Execution plan / Test plan.
- **2026-04-08 (10):** `/build` **MA-FU-M7.5** — `advertisementStatusListCounts.ts`, `advertisementStatusListCounts.test.ts`, рефактор `useAdvertisementStatusListItems`; `tasks.md` Phase D; § Execution plan / Test plan.
- **2026-04-07 (9):** `/build` **MA-FU-M7.4** — Jest `advertisementCardStatusSpec.test.ts`; `tasks.md` Phase D; § Execution plan / Test plan.
- **2026-04-06 (8):** `/build` **MA-FU-M7.3** — Jest `myAdsPaginationReducer.cache.test.ts` (`myAdsCacheReducer`); `tasks.md` Phase D; § Execution plan.
- **2026-04-06 (7):** `/build` **MA-FU-M7.2** — Jest `myAdsPaginationReducer.queryKey.test.ts` (`buildMyAdsQueryKey`); `tasks.md` Phase D; § Execution plan.
- **2026-04-06 (6):** `/build` **MA-FU-M7.1** — Jest `advertisementMyAdsMapping.test.ts` (`mapSortToBackend`, `mapMyAdsStatusFilterToBackend`, page size); `tasks.md` Phase D; § Execution plan.
- **2026-04-06 (5):** `/build` **MA-FU-M7.0** — Jest `useMyAdsRemoteInvalidateSubscription.test.tsx`; `tasks.md` Phase D; § Execution plan — **MA-FU-M7.0** / уточнён **MA-FU-M7**; `progress.md`.
- **2026-04-06 (4):** `/microtasks` — `tasks.md`: **MA-FU-M0** (done), Phase A–D, атомарные **M1.Q1–Q9** + **M1.Q11**; Backlog: пятая строка статуса, дробление `Advertisement.screen.tsx`; § Execution plan — строка **MA-FU-M0** в таблице.
- **2026-04-06 (3):** Продуктовая семантика: бейдж хедера = **активные статус-фильтры** (0/1), не count «Все»; § Business requirements + Scope; код: `useAdvertisementScreenViewModel`, JSDoc `AdvertisementViewProps.cartCount`, фикстура/тест.
- **2026-04-06 (2):** `/sync_rfc` @ Open questions — матрица Q↔MA-FU-M*↔`contracts.md`, строки **Связь** в Q1–Q11, исправлена формулировка Q10, Decision log **D1–D11**.
- **2026-04-06:** `/sync_rfc` — метаданные, Scope/Data contracts/Edge cases, Architecture/R&D, таблица microtasks, Coverage checklist, обновление Document links → hub + `contracts.md`.
- **2026-04-05:** черновик RFC: контекст экрана, связь с RFC 2026-03-27, список открытых вопросов и план работ.
