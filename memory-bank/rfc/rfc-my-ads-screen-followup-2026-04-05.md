# RFC: экран «Мои объявления» — follow-up (поиск, пуш-инвалидация, пробелы API/UX)

**Task ID:** `my-ads-screen-followup-2026-04-05`  
**Date created:** 2026-04-05  
**Last synced:** 2026-04-06 (`/sync_rfc`)  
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

На экране «Мои объявления» уже есть: пагинация `GET /serverApi/ads/my`, фильтр статусов, сортировки (в т.ч. «релевантные» без `sort` в query), дебаунс поиска, клиентский fallback-каталог, мутации из предыдущего RFC (promote / bump-free / archive), бейдж в хедере по счётчику «Все» из модалки статусов, подписка на **`my-ads:invalidate`** при push **`my_ads_update`**.

Этот RFC собирает **остаточный контекст** и **явные вопросы**, без которых нельзя честно закрыть продуктовые обещания в UI (поиск, republish, редактирование, автопродление «выкл», серверная семантика фильтров).

---

## Business requirements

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
| VM экрана | `satib/screens/advertisement-screen/hooks/useAdvertisementScreenViewModel.ts` | Собирает список, сортировку, поиск, модалки, `cartCount` = count «Все» |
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

### Q1. Семантика `search` в `GET /ads/my`

- **Вопрос:** по каким полям ищет бэкенд (только название, название + город/`locationText`, описание)?
- **Вопрос:** регистронезависимость, токенизация, языки?
- **Вопрос:** при отсутствии результатов — гарантированно пустой список или fallback?
- **Действие клиента после ответа:** обновить копирайт placeholder/подсказку (`AdvertisementViewProps.adListSearchPlaceholder` и тексты модалки поиска), при расхождении — ослабить клиентский fallback-фильтр только для dev/mock.

### Q2. Сортировка «релевантные» / отсутствие `sort` в query

- **Вопрос:** подтвердить, что отсутствие параметра `sort` = порядок по релевантности согласно бэкенду (и стабилен ли он при пагинации).
- **Риск:** рассинхрон страниц при нестабильном порядке — нужен ли серверный `cursor`/`sortKey` в метаданных.

### Q3. Фильтр «Неопубликованные» (`unpublished`)

- **Вопрос:** какой набор backend-статусов маппится в `unpublished` (один запрос или union / несколько вызовов)?
- **См. также:** предыдущий RFC § Open questions — до ответа клиент может оставаться с компромиссом или «В разработке» для части данных.

### Q4. Сортировка / фильтр «С фото» (`with-photo`)

- **Вопрос:** поддерживает ли API фильтр «только с фото»? Если нет — зафиксировать честное ограничение: post-filter только в пределах загруженных страниц (уже заложено в клиенте как компромисс).

### Q5. Push `my_ads_update`

- **Вопрос:** в каких бизнес-событиях шлётся (создание, смена статуса, модерация, оплата)?
- **Вопрос:** достаточно ли глобальной перезагрузки списка или нужна точечная подмена карточки по `adId` из payload?
- **Вопрос:** нужно ли дедуплировать частые пуши (debounce на клиенте уже может конфликтовать с «мгновенной» свежестью)?

### Q6. Редактирование объявления

- **Вопрос:** целевой UX — отдельный экран, WebView, deep link?
- **Вопрос:** какой endpoint и метод (например `GET/PATCH` объявления), нужны ли черновики?
- **Действие клиента:** заменить `onPressEdit` / пункт меню «Редактировать» на навигацию после появления контракта.

### Q7. Republish (повторная публикация)

- **Вопрос:** есть ли отдельный endpoint или это смена статуса через существующий PATCH?
- **Вопрос:** отличия для «снято с показа» vs «архив»?
- **Связь с UI:** `ListingRepublishActionsRow`, `onPressRepublish` в VM — сверить с Swagger и единым текстом ошибок.

### Q8. Автопродление: выключение и ошибки

- **Вопрос:** симметричен ли «выкл» к `bump-free` или отдельный метод?
- **Вопрос:** какие коды ошибок и тексты для кошелька / лимитов — чтобы заменить захардкоженные строки в success/fail модалках на Lingui + ключи ошибок.

### Q9. `paidStatus` / пакеты продвижения

- **Вопрос:** полный enum кодов с бэкенда и маппинг на UI-каталог (`PROMOTION_CATALOG`).
- **До ответа:** текущее поведение «неизвестный код → В разработке» остаётся валидным.

### Q10. Локализация

- **Вопрос:** нет (технический долг): перечень строк в `useAdvertisementActions`, `useAdvertisementActions.guards`, части модалок без `t`/`Trans` — пройтись и вынести в Lingui после стабилизации текстов с продуктом.

### Q11. Наблюдаемость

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

- Контрактные тесты маппинга query для `GET /ads/my` (search/sort/status) при обновлении Swagger.
- UI: сценарий «после `my-ads:invalidate` список перезапрошен» (уже зависит от `AppCoreProvider` в тестах).
- PushRouter: `my_ads_update` (уже есть в `PushRouter.test.ts`).
- Ручной / Maestro: поиск + смена статуса + действие из меню после подключения edit/republish.

---

## Execution plan (Microtasks)

Синхронизировано с `memory-bank/tasks.md` § **Active Tasks** (`my-ads-screen-followup-2026-04-05`).

| # | Microtask | Depends on | Owner | Status |
|---|-----------|------------|-------|--------|
| MA-FU-M1 | Заполнить `contracts.md` / handoff по Q1–Q5, Q7–Q9 | — | backend + mobile | [ ] |
| MA-FU-M2 | Копирайт + fallback поиска / «с фото» (Q1, Q4) | M1 (частично параллельно) | mobile | [ ] |
| MA-FU-M3 | Edit flow (Q6) | M1 | mobile | [ ] |
| MA-FU-M4 | Republish + единый контракт с меню (Q7) | M1 | mobile | [ ] |
| MA-FU-M5 | Autorenew off + i18n ошибок (Q8) | M1 | mobile | [ ] |
| MA-FU-M6 | Lingui в actions/guards/модалках (Q10) | продуктовые тексты | mobile + i18n | [ ] |
| MA-FU-M7 | Тесты: инвалидация, query mapping, регрессия | M2–M5 | tests | [ ] |

---

## Decision log (заполнять по мере согласований)

| ID | Вопрос | Решение | Дата |
|----|--------|---------|------|
| D1 | Q1 search | — | — |
| D2 | Q5 push payload | — | — |
| … | … | … | … |

---

## Coverage checklist (`/sync_rfc`)

- [x] Блок **Document links** заполнен (в т.ч. hub, contracts path, ADR/R&D)
- [x] **Scope & Impact Analysis** с конкретными путями
- [x] Контракты: канон `features/.../contracts.md` + § Data contracts
- [x] Open questions (Q1–Q11) + чеклист
- [x] Execution plan ↔ `tasks.md`
- [ ] Ответы бэкенда/продукта внесены в Decision log и contracts — *после согласований*

---

## Changelog

- **2026-04-06:** `/sync_rfc` — метаданные, Scope/Data contracts/Edge cases, Architecture/R&D, таблица microtasks, Coverage checklist, обновление Document links → hub + `contracts.md`.
- **2026-04-05:** черновик RFC: контекст экрана, связь с RFC 2026-03-27, список открытых вопросов и план работ.
