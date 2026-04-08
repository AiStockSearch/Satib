# RFC: «Мои объявления» — Republish в CreateListing с предзаполнением и PATCH

**Task ID:** `my-ads-republish-prefill-2026-04-08`  
**Date created:** 2026-04-08  
**Last synced:** 2026-04-08 (`/sync_rfc`)  
**Phase:** PLAN → RESULT (готов к `/build`)  
**Status:** draft (канон микротасок — **`memory-bank/tasks.md`** § **MA-RP**; RFC = спецификация + решения)  
**Complexity:** Level 2–3

---

## Document links

**Document links (canonical graph)**

- **task_id:** `my-ads-republish-prefill-2026-04-08`
- **RFC file:** `memory-bank/rfc/rfc-my-ads-republish-prefill-2026-04-08.md` (this file)
- **Related ADR:** — *(после принятия решений по PATCH vs POST / media — завести при `/reflect` или по итогам `/build`)*
- **R&D:** —
- **Backend / contracts:** `memory-bank/features/my-ads-republish-prefill-2026-04-08/contracts.md` (таблица HTTP + инварианты)
- **Swagger (source):** `https://dev.satib.uz/serverApi/ads/docs/swagger.json`
- **Feature hub:** `memory-bank/features/my-ads-republish-prefill-2026-04-08/README.md`
- **Product brief:** —
- **Impact map:** § **Scope & Impact Analysis** (ниже); при росте — `memory-bank/features/my-ads-republish-prefill-2026-04-08/impact.md`
- **Test matrix:** § **Test plan** (ниже); при росте — `memory-bank/features/my-ads-republish-prefill-2026-04-08/test-matrix.md`
- **Runbook:** —
- **Microtasks (SoT для исполнения):** `memory-bank/tasks.md` — активная задача **My Ads — Republish** (**MA-RP-M1…M8**, **MA-RP-M2b**, Gate)
- **Backlog (из `/microtasks`):** `memory-bank/tasks.md` § **Backlog** — fallback `getAdDetails`, upload при PATCH
- **Engineering changelog:** `memory-bank/progress.md` (запись `/sync_rfc` 2026-04-08)
- **PR / commits:** —
- **Related RFC:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` (контекст экрана «Мои объявления»)
- **Related RFC (CreateListing POST):** `memory-bank/rfc/rfc-listing-wizard-create-listing-structure-batch-upload-2026-04-06.md`
- **Archive (when done):** `memory-bank/archive/<timestamp>-my-ads-republish-prefill-2026-04-08/`

---

## Sync patch (`/sync_rfc` 2026-04-08)

- Созданы **feature hub** + **`contracts.md`** (канон HTTP и инварианты клиента).
- Расширен блок **Document links** (шаблон feature-lifecycle).
- **Микротаски:** полный чеклист с фазами A–E и **MA-RP-M2b** остаётся в **`memory-bank/tasks.md`** (не дублировать детальные чекбоксы в RFC — только таблица **Execution plan** как краткое оглавление).
- Следующий шаг реализации: **`/build`** по **MA-RP-M1** → … → **M8**.

---

## Summary

На экране **«Мои объявления»** по нажатию **«Опубликовать повторно»** (карточки в статусах `inactive` / `withdrawn`) пользователь должен попасть в флоу **CreateListing** с:

1. **Режимом `republish`** (отличимым от «нового объявления» для копирайта CTA и ветвления submit).
2. **Стартом на Step7** (предпросмотр как Details), с возможностью вернуться на шаги 0–6 и отредактировать всё.
3. **Предзаполнением черновика** из данных **элемента списка** `GET /serverApi/ads/my`: каноничная схема — **`components/schemas/AdListItemDto`** в swagger (включает `categoryId`, `description`, `attributes`, `price`, `currency`, флаги цены, `photos`, `region`, координаты и строки адреса — полный набор см. swagger).
4. **Отправкой на сервер не как новое объявление**, а как **обновление существующего**: **`PATCH /serverApi/ads/{id}`** с телом **`UpdateAdDto`**. Новое объявление по-прежнему создаётся через **`POST /serverApi/ads`** (`createAdDto`).

Swagger явно указывает: при изменении значимых полей у уже опубликованного объявления оно может быть **отправлено на повторную модерацию** — UX успеха остаётся согласованным с текущим флоу (модалка «на модерации» → сброс → Home).

---

## Business requirements

- Убрать заглушку **«В разработке»** у **«Опубликовать повторно»** в `useAdvertisementScreenViewModel`.
- Пользователь понимает, что это **повторная публикация**: на финальном шаге CTA — **«Опубликовать повторно»**, а не «Опубликовать» (строки через **Lingui**).
- Полный проход мастера с теми же **guards**, что и при создании (категория, локация, контакты и т.д. по текущим правилам проекта).
- **Не создавать дубликат** объявления на сервере при republish: только **`PATCH`** по **исходному `id`**.

---

## Problem / Goal

| # | Проблема | Цель |
|---|----------|------|
| 1 | UI-модель `AdvertisementItemModel` **схлопывает** ответ API (`mapBackendToUiItem`) и **теряет** поля, нужные для гидратации черновика | Хранить рядом с списком **сырой `AdListItemDto` по `id`** (или эквивалентный lookup) |
| 2 | Submit всегда идёт в `POST /ads` | В режиме republish вызывать **`PATCH /ads/{id}`** с **`UpdateAdDto`** |
| 3 | Медиа из списка — **URL на CDN** | Не прогонять remote через upload; локальные новые — по существующему pipeline; при необходимости **`photoOrder`** — только если бэкенд ожидает **id фото** из `AdPhotoDto` |
| 4 | Нет явного режима в UI | Ввести **`flowMode: 'create' \| 'republish'`** (или расширить `CreateListingFlowMode`) и прокинуть в VM/CTA |

---

## Non-goals

- Отдельный экран «Редактировать» вне CreateListing (можно позже).
- Массовый republish.
- Замена всего экрана «Мои объявления» (только точечные изменения + API слой).

---

## Data contracts & types

### HTTP (канон swagger)

| Операция | Метод / путь | Тело / ответ |
|----------|----------------|--------------|
| Список своих объявлений | `GET /serverApi/ads/my` | `AdListResponseDto` → `data[]` = `AdListItemDto` |
| Создание | `POST /serverApi/ads` | `createAdDto` |
| **Обновление (republish)** | **`PATCH /serverApi/ads/{id}`** | **`UpdateAdDto`** |

**`AdListItemDto`** (ключевые поля для гидратации — см. `components/schemas/AdListItemDto` в swagger):  
`id`, `title`, `categoryId`, `category`, `attributes`, `price`, `currency`, `isFree`, `isExchange`, `isNegotiable`, `description`, `photos[]`, `previewUrl`, `region`, координаты и адресные поля (в зависимости от версии ответа — расширить `satib/api/ads/ads.types.ts` **строго по swagger**).

**`UpdateAdDto`**: частичное обновление; поля включают `title`, `description`, `price`, `priceCurrency`, `categoryId`, `attributes`, `location` (`LocationInputDto`), `region`, `market`, `isFree`, `isExchange`, `isNegotiable`, `photoOrder`, и т.д. — **не дублировать в RFC полностью**, дублировать в **`ads.types.ts`** из swagger.

### Navigation (тонкие params)

Расширить `CreateListingFlowParamList` (корень стека), например:

- `CreateListingStep0`: `{ mode?: 'create' | 'edit'; flowMode?: 'create' | 'republish'; initialStep?: 0…7; sourceAdId?: string } | undefined`

**Draft не передаётся в params** — только `sourceAdId` + флаги; гидратация из кэша DTO или fallback.

### Внутренний слой приложения

- **`loadedDtoById: Record<string, AdListItemDto>`** (или `Map`) внутри `useAdvertisementMyAdsPagination` + проброс в VM **или** модульный реестр «последний известный DTO по id» (предпочтительно без глобального синглтона — через ref + callback в navigate).

### Domain

- **`hydrateListingWizardDraftFromAdListItem(dto: AdListItemDto): ListingWizardDraft` или patch-диспатч** — чистая функция + unit tests.
- **`buildUpdateAdDtoFromDraft` (или общий builder)** — маппинг `ListingWizardDraft` + `settings` + `resolvedLocation` → **`UpdateAdDto`** (симметрично `buildCreateAdDtoFromDraft`, но без полей только для create, если такие есть).

---

## Scope & Impact Analysis

| Область | Файлы / модули | Заметки |
|---------|----------------|---------|
| Заглушка republish | `satib/screens/advertisement-screen/hooks/useAdvertisementScreenViewModel.ts` | Заменить на navigate + установка режима republish + передача `sourceAdId` |
| Пагинация + кэш DTO | `useAdvertisementMyAdsPagination.ts`, `advertisementMyAdsMapping.ts` | При маппинге сохранять `dto` по `id` в параллельной структуре |
| Типы API | `satib/api/ads/ads.types.ts` | Расширить `AdListItemDto` по swagger |
| Endpoints / API | `adsEndpoints.ts`, `adsApi.ts` | `updateAd(adId, body: UpdateAdDto)` → `PATCH` на `getAdPath(adId)` (уже есть `getAdDetailsPath` — переиспользовать базовый путь `/ads/:id`) |
| CreateListing flow | `CreateListingFlowParamList.ts`, `CreateListingWizardVmContext.tsx`, `useCreateListingWizardConnector.tsx` | `flowMode`, `sourceAdId`, гидратация при mount |
| Publish | `usePublishListing.ts` + `domain/listingAdSubmit/runListingAdPersistPhase.ts` | Медиа и lock в хуке; **PERSIST** в domain: при **`republish` / `edit`** + `sourceAdId` — intent **`update`** → **`updateAd`**; иначе **`create`** → **`createAd`** (см. **`rfc-listing-ad-submit-pipeline-unification-2026-04-08.md`**) |
| CTA копирайт | Step6/Step7 или общий shell | Lingui: «Опубликовать повторно» vs «Опубликовать» |
| Тесты | `adsApi.test.ts`, domain tests, `Advertisement` / CreateListing integration по возможности | Минимум: API patch + гидратор |

---

## Edge cases & acceptance criteria

- **DTO не найден по `sourceAdId`**: toast + не открывать мастер **или** открыть create на Step0 без гидратации (выбрать одно поведение в `/build`; рекомендация: toast + stay).
- **Частичный DTO**: guards мастера блокируют publish до заполнения (как при create).
- **PATCH после успешного локального upload** новых фото: если бэкенд требует отдельный upload endpoint для новых файлов — зафиксировать в отдельной задаче; текущий scope: **не ломать** upload для create; remote **не** upload.
- **Двойной submit**: сохранить lock в `usePublishListing`.
- **Успех PATCH**: ответ 200 → та же модалка модерации → сброс → HomeFeed.

**DoD (технический):**

- `pnpm -C satib exec tsc --noEmit` зелёный.
- Целевые Jest зелёные (api + domain + smoke UI).
- Нет новых «сырых» пользовательских строк вне Lingui для новых CTA.

---

## Architecture decisions

1. **Republish = PATCH существующего `id`**, не POST дубликата.
2. **Источник правды для гидратации** — **`AdListItemDto` из ответа `GET /ads/my`**, типы синхронизированы со swagger.
3. **Параметры навигации тонкие**: `sourceAdId` + `flowMode` + `initialStep`, без передачи draft в route params.

---

## Execution plan (microtasks — краткое оглавление)

Канонический чеклист с **depends**, **DoD**, фазами **A–E**, шагом **MA-RP-M2b** и **Gate** — в **`memory-bank/tasks.md`** (активная задача **My Ads — Republish**).

| ID | Scope | Описание |
|----|--------|----------|
| **MA-RP-M1** | `api` + `types` | Расширить `AdListItemDto` по swagger; добавить `UpdateAdDto`, `updateAd` в `adsApi` + `getAdsByIdPath` / reuse `getAdDetailsPath` для PATCH; `adsApi.test.ts` |
| **MA-RP-M2** | `mobile` | В `useAdvertisementMyAdsPagination` накапливать `loadedDtoById`; экспорт/проброс в `useAdvertisementScreenViewModel` |
| **MA-RP-M2b** | `mobile` | `onPressRepublish`: navigate + params; DTO missing → toast + stay |
| **MA-RP-M3** | `domain` | `hydrateListingWizardDraftFromAdListItem` + Jest |
| **MA-RP-M4** | `domain` | `buildUpdateAdDtoFromDraft` (или общий слой с create) + Jest |
| **MA-RP-M5** | `mobile` | `CreateListingFlowParamList` + провайдер: при `republish` + `sourceAdId` гидратация из `loadedDtoById` |
| **MA-RP-M6** | `mobile` | `usePublishListing`: ветка `republish` → `PATCH`; upload только для локальных медиа |
| **MA-RP-M7** | `mobile` + `i18n` | CTA «Опубликовать повторно» в режиме republish; Lingui extract/compile |
| **MA-RP-M8** | `tests` | Интеграционный/смоук-тест: `flowMode=republish` (по возможности) |

---

## Open questions

1. Нужен ли **отдельный upload** для новых фото при PATCH, или бэкенд принимает только `photoOrder` существующих id — уточнить по swagger/бэку при реализации M6.
2. Если `GET /ads/my` в редких случаях отдаёт урезанный объект — **fallback** на `getAdDetails(id)` (опционально, отдельная задача).

---

## Test plan

- Unit: `hydrateListingWizardDraftFromAdListItem`, `buildUpdateAdDtoFromDraft`, `adsApi.updateAd` (mock axios).
- Integration (light): `AdvertisementScreenViewModel` — mock `loadedDtoById`, нажатие republish → navigate с params (если тестируется).
- Регрессия: create flow (POST) без изменений поведения при `flowMode=create`.

---

*Конец RFC. Следующий шаг: **`/build`** по микротаскам **MA-RP** в `memory-bank/tasks.md`.*
