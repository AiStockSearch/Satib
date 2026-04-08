# RFC: Listing Wizard — CreateListing structure refactor + batch-upload media at publish (2026-04-06)

## Summary

Этот RFC — **Approve-документ** (план и спецификация будущих правок, **без изменения кода в рамках текущей задачи**).

Объединяет два направления:

1) **Структурные проблемы `satib/screens/CreateListing`**: нарушены границы слоёв/вложенность, есть кросс-фичевые зависимости и “god-hook”.  
2) **Доработка визарда под требование**: поддержка **нескольких видео**, хранение выбранного медиа до публикации и **batch-upload “пачкой в конце”** (на шаге publish), с безопасной деградацией и retry.

## Problem / Goal

### Problem A — CreateListing: структура и вложенность не по стандарту

Сейчас ключевая логика визарда сосредоточена в `useCreateListingWizardConnector.tsx` и смешивает:

- data (React Query категории/схемы),
- domain (валидации и правила переходов),
- composition (navigation, back handler, tab visibility),
- presentation (создание JSX слотов шагов),
- UI-механику pager’а (scroll/viewability/guards).

Дополнительно:

- кросс-фичевая зависимость `CreateListing` → `screens/Home/data/useHomeRuntimeSettings` (нарушение “feature as a box”),
- `CreateListing.types.ts` импортирует тип из `hooks/` (направление зависимостей типов),
- инлайн `renderItem` в `CreateListing.screen.tsx`,
- дубли guards (CTA и swipe/viewability).

### Problem B — Media submit: batch-upload в конце

Текущее состояние уже хранит `photoUris[]`, `videoUris[]`, `mediaMetaByUri`, и UI шага 3 позволяет добавлять несколько видео через повторные действия.

Но для “batch-upload пачкой в конце” отсутствуют:

- контракт/подсистема upload (очередь, статусы, маппинг local → server),
- единый publish-flow, который грузит медиа **перед** create-listing,
- политика деградации (частичный успех, retry failed, двойной submit lock).

### Goals

- **G1 (structure):** привести `CreateListing` к паттернам из `satib-home-screen-playbook`: connected как “пульт”, слои `data/domain/hooks`, view без API, фабрики рендереров, шаги как переиспользуемые organisms.
- **G2 (media):** обеспечить “несколько видео + хранение локально + batch-upload при publish”, без хранения бинарников в state.
- **G3 (resilience):** частичный upload обрабатывается корректно (retry failed), publish не дублируется.

## Non-goals

- Реализация эндпоинтов/контрактов бэкенда (этот RFC описывает клиентский план и предполагаемые интерфейсы).
- Глобальный персист всего черновика визарда между рестартами приложения (можно добавить как отдельный RFC/фазу; здесь — опционально).
- Миграция всего визарда на другой state-manager (оставляем текущий `useReducer` + feature provider).

## Document links

- Структурное ревью: `memory-bank/creative/rnd-create-listing-wizard-structure-review-2026-04-06.md`
- R&D варианты систематизации папок: `memory-bank/creative/rnd-create-listing-systematization-folders-2026-04-06.md`
- R&D FlatList pager vs Stack шагов (params vs store): `memory-bank/creative/rnd-listing-wizard-flatlist-vs-stack-params-2026-04-06.md`
- R&D Stack шагов: “тонкие” step screens vs “толстый” универсальный StepScreen: `memory-bank/creative/rnd-create-listing-flow-stack-thin-screens-2026-04-06.md`
- Смежные RFC (контекст уже реализованных шагов):
  - `memory-bank/rfc/rfc-listing-wizard-media-step-2026-04-06.md`
  - `memory-bank/rfc/rfc-listing-wizard-description-step-2026-04-06.md`
  - `memory-bank/rfc/rfc-listing-wizard-characteristics-2026-04-06.md`
  - `memory-bank/rfc/rfc-listing-wizard-address-map-2026-04-05.md`

## Current state (as-is) — relevant code map

- Screen:
  - `satib/screens/CreateListing/CreateListing.connected.tsx`
  - `satib/screens/CreateListing/CreateListing.screen.tsx`
  - `satib/screens/CreateListing/hooks/useCreateListingWizardConnector.tsx`
- Wizard model:
  - `satib/features/listing-wizard/model/listingWizardState.ts`
  - `satib/features/listing-wizard/model/listingWizardReducer.ts`
  - `satib/features/listing-wizard/model/listingWizardActions.ts`
- Media:
  - `satib/hooks/useMediaPicker.ts`
  - `satib/screens/CreateListing/components/ListingWizardStep3/*`
  - `satib/screens/CreateListing/components/ListingWizardStep4/*`

## Proposed architecture (to-be)

### Decision: переходим с FlatList pager на **Stack шагов** + flow-level React Context (draft = SoT)

**Принято:** `FlatList`-пейджер не является обязательным. Визард переносим на **nested Stack** (React Navigation), где **каждый шаг — отдельный screen (Triple Split)**.

**Источник правды по форме (draft):** **React Context/Store на уровне flow**, а не route params.

- route params используем только для **малых опций навигации** (mode create/edit, initialStep, source screen), но **не** для переноса всего draft (из‑за размера/серилизации и медиа URI).
- это позволяет:
  - обрабатывать ошибки publish/upload без потери состояния,
  - переиспользовать экраны (карта, фильтры, пикеры) как отдельные steps или shared screens,
  - упростить back behaviour (без ручного `FlatList scrollToIndex` как “навигатора”).

### 0) Шаги визарда как **отдельные screens** + Atomic Design

**Требование:** шаги визарда (минимум 1…5; фактически 0…6) должны быть оформлены как **отдельные экраны** по Triple Split:

- `screens/CreateListing/steps/Step1/Step1.connected.tsx`
- `screens/CreateListing/steps/Step1/Step1.screen.tsx`
- `screens/CreateListing/steps/Step1/index.ts`

и т.д. (Step2, Step3, Step4, Step5…).

**Правило слоёв:**

- **`*.screen.tsx`** — только отображение (layout), без data/navigation/side-effects.
- **`*.connected.tsx`** — бизнес-логика: wiring, загрузка/изменение данных, обработчики кнопок, подготовка props, i18n.
- Любой “сложный визуальный кусок” (grid медиа, карточки выбора, сложные списки, CTA-доки) — выносить в **Organisms** (дальше — Molecules/Atoms), чтобы переиспользовать вне контекста визарда.

**Почему важно:** сейчас шаги существуют как компоненты, но их wiring (state/dispatch/guards) сконцентрирован в одном месте. Перевод шагов в отдельные screens делает границы очевидными и снимает давление с одного “коннектора”.

### 0.1) React Context providers — в wrapper, если контекст нужен шире одного экрана

Если шаги зависят от общего React Context (например: upload-очередь, publish-flow, общие модалки), провайдер должен подключаться:

- либо в **`CreateListing.connected.tsx`** (если контекст нужен только внутри flow CreateListing),
- либо в **`satib/wrapper/AppWrapper.tsx`** / другом app-level wrapper (если контекст переиспользуется на нескольких флоу/экранах).

Запрещено “прятать” контекстные зависимости внутри произвольных компонентов шага, если это вызывает implicit coupling и усложняет тестирование.

### A) Разнесение по слоям (как в Home playbook)

**Connected (`CreateListing.connected.tsx`) — “пульт”**

- Lingui/copy (готовые строки),
- navigation handlers,
- side-effects (tab visibility, back handler),
- wiring VM/hooks,
- один JSX: `<CreateListingView … />`.

**Hooks**

- `useListingWizardViewModel()`:
  - агрегирует `state.draft`, derived validity, query states (tree/schema), компактный VM.
- `useListingWizardNavigationHandlers()`:
  - единый guard “можно ли перейти к шагу N”, который используется:
    - для CTA disabled/labels,
    - для onPressPrimaryCta,
    - для swipe/viewability попыток.
- `useListingWizardMedia()`:
  - адаптер над `useMediaPicker` + нормализация медиа-модели (см. data contracts ниже).
- `usePublishListing()`:
  - batch-upload + create-listing; возвращает VM: progress/errors/retry/lock.

**Data**

- `useListingWizardCategoriesTree(settings)` — React Query.
- `useListingWizardCategorySchema(categoryId, locale)` — React Query.
- `uploadMediaBatch(items)` — сервис (batch поверх 1..N запросов, если нет batch-эндпоинта).
- `createListing(payload)` — сервис.

**Domain**

- `canGoToStep(nextIndex, draft, deps)` + reason keys для UX.
- `buildUploadPlan(localMedia, uploadedMap)` и `buildCreateListingPayload(draft, uploadedRefs)`.

### B) Step slots: не JSX из “коннектора”, а renderers/factory во view

Цель: перестать создавать ReactNode слоты в “оркестраторе данных”.

Подход:

- `CreateListing.screen.tsx` держит конфиг шагов и рендерит их через:
  - `createListingWizardStepRenderers({ vm, handlers, copy })` **или**
  - `renderStep(stepIndex)` вынесенный из компонента.

### C) Убрать кросс-фичевую зависимость на Home

`useHomeRuntimeSettings` должен быть вынесен в общий слой (`satib/core/runtime` или `satib/hooks`) и использован и Home, и CreateListing без deep-import в `screens/Home/**`.

### D) Category picker kit — решение по унификации

**Принято (минимальный безопасный шаг):** `CategoryTreeSearchModal` остаётся tree-specific (drill-down + complete-on-leaf), но **визуальный shell и UX-паттерны** (header, search field, list container, states) унифицированы с `SearchableListModal` через общий shared-слой.

- Это устраняет «две конкурирующие системы» на уровне UI-kit/стилей, не ломая tree-drill поведение.
- Дальнейшая унификация до единого компонента возможна, но требует расширения `SearchableListModal` под chevron/drill, поэтому вынесена как follow-up (после стабилизации stack-шага).

## Data Contracts & Types (batch-upload at publish)

### Current draft (as-is)

Сейчас в `ListingWizardDraft` уже есть:

- `photoIds: LocalMediaItemId[]`
- `videoIds: LocalMediaItemId[]`
- `mediaById: Record<LocalMediaItemId, LocalMediaItem>`
- `description: string`
- `priceAmount: string` (UI string → parse на submit)

### To-be: нормализованная модель (рекомендация)

Для устойчивого batch-upload удобнее перейти к сущности с `id`, а не опираться только на `uri`:

- `LocalMediaItem { id, kind, localUri, meta…, source }`
- `UploadQueueItem { mediaId, state, attempt, errorMessage, progress01? }`
- `UploadedMediaRef { mediaId, serverId, url, kind }`

Допускается миграция мягко (с shim-слоем), но цель — единая коллекция медиа + маппинг local→server.

### Publish flow (batch)

На “Опубликовать”:

1) построить upload plan для всех медиа без uploaded refs,
2) выполнить `uploadMediaBatch()` с ограничением параллелизма,
3) при частичном fail: сохранить статус failed и дать `retryFailed`,
4) после успеха всех обязательных медиа — сформировать `CreateListingPayload` и отправить create-listing.

### Contract: create-listing (D1.1)

**Контекст:**

На момент написания RFC в проекте появился pure-builder `buildCreateListingPayload()` (см. `satib/screens/CreateListing/domain/build-create-payload/`) и upload pipeline.  
Однако swagger ads-service (`dev.satib.uz`) задаёт **другой контракт** для создания объявления — `POST /serverApi/ads` с телом `createAdDto`, где:

- нет явных полей `photos[]/videos[]` (в create),
- `location.city_name` — **required**,
- есть верхнеуровневые поля `market`, `region`, `isFree/isExchange/isNegotiable`, `attributes`, `manual_coord`.

Поэтому **клиентский `CreateListingPayload` считаем внутренним DTO (draft+upload)**, а каноничным для API — `CreateAdDto` из swagger.

**HTTP (ads-service):**

- **Method**: `POST`
- **Path**: `/ads` (baseURL уже включает `/serverApi`, см. `satib/api/http/axiosClient.ts`)
- **Auth**: Bearer JWT

**Request body (канон по swagger):**

- тип: `createAdDto`
- минимально required:
  - `title`
  - `description`
  - `categoryId`
  - `location` (минимум: `city_name`, `address`)

**Location contract (внутри `createAdDto.location`):**

- prefers: `lat/lng` (а не legacy `latitude/longitude`)
- `city_name` — required
- `address` — required
- полезные опциональные поля (если доступны):
  - `region_code`, `region_name`
  - `address_raw`
  - `geocode_precision`, `geocode_confidence`, `provider`
  - `building_id`
  - `manual_coord`

**Resolve location (required for correctness):**

Чтобы не “угадывать” `region`/`city_name`, используем swagger endpoint:

- **Method**: `POST`
- **Path**: `/ads/resolve`
- **Body**: `{ latitude: number; longitude: number }`
- **Response**: `ResolveLocationResponse` (в т.ч. `region_code` и `region_name_*`)

Клиент должен:

- заполнять `location.city_name`:
  - при наличии структурного reverse-geocode (expo-location) — использовать `city`;
  - иначе fallback: (A) `resolve` (если бэк возвращает город) **или** (B) хранить `city_name` в draft при reverse-geocode.
- маппить `region_code` → верхнеуровневый `region` (enum в `createAdDto`) через таблицу соответствий в клиенте.

**Price/options mapping:**

- `draft.options.negotiable=true` → `isNegotiable=true` и `price` omitted (или null) — уточнить в hand-off, но по swagger `price` optional.
- free/exchange:
  - `isFree=true` → `price` omitted (или 0, если бэк ожидает; зафиксировать в контракте по итогам интеграции)
  - `isExchange=true` → `price` omitted

**Media:**

Swagger `createAdDto` не содержит медиа.  
Следовательно, в рамках Phase D фиксируем:

- upload pipeline остаётся (нужен для шага 3 и будущей привязки медиа),
- **привязку медиа к объявлению** оформляем как **отдельный контракт/шаг**, пока не подтверждён hand-off:
  - либо `POST /ads/{id}/photos` / `PATCH /ads/{id}` с `photos[]`,
  - либо `createAdDto` будет расширен на бэке (и swagger обновится),
  - либо upload возвращает `url` и мы передаём `photos` как URL (но этого в swagger сейчас нет).

> Итог: **D1.1** фиксирует канон `createAdDto` + `resolve`, а внутренний `buildCreateListingPayload()` остаётся вспомогательным (draft+upload), но не является API контрактом.

## Edge Cases & Acceptance Criteria

### Media pick

- Permissions denied (camera/gallery) → понятная деградация, draft не ломается.
- Picker canceled → без изменений.
- Модуль компрессора отсутствует → видео остаётся как есть.
- URI протух к publish → item failed, есть retry/remove.
- Большой файл/ошибка сети → failed + retry.

### Publish / batch-upload

- Частичный успех → create-listing не отправляется, пока обязательные медиа не uploaded; retry только failed.
- Двойной submit → второй batch не стартует (lock).
- Offline/timeout/5xx → failed + retry.

### CreateAd / submit

- Если `resolve` не дал достаточно данных для `city_name/region` → create не отправляем, показываем понятное сообщение и переводим пользователя на Step1.
- Если create упал после upload (и медиа уже загружено) → **не теряем** `uploadedById`, повторный publish должен повторить только create-часть (без повторного upload) при отсутствии failed медиа.
- 401/refresh handled в axios interceptors; после второго 401 — деградация “нужно войти заново” без утечки PII.

### Description (Step 4)

- min length по `trim()`; max length enforced; счётчик корректен.

## Pre-implementation checklist (gate перед `/build`)

Использовать как “не забыть” перед стартом реализации.

### Navigation / Stack

- [ ] `CreateListingFlowStack` оформлен как nested stack; шаги `Step0…Step6` зарегистрированы и типизированы.
- [ ] Есть guard на вход в flow (нельзя открыть StepN без валидных prerequisites).
- [ ] “Jump to step” (если нужен) реализован через единый guard-handler (а не произвольные `navigate`).

### State / Providers

- [ ] Источник правды по draft: flow-level React Context/Store (не route params).
- [ ] Любой provider, нужный в 2+ флоу, подключается в `AppWrapper` (а не локально в шаге).
- [ ] После ошибок publish/upload можно вернуться на нужный шаг без потери draft.

### Feature boundaries

- [ ] Нет импортов из `screens/**` внутрь `CreateListing` (особенно `screens/Home/**`).
- [ ] `*.types.ts` не импортируют типы из `hooks/`/`screen`.

### Modal kit / “неправильный пикер”

- [ ] Принято решение: унифицируем пикеры (расширяем `SearchableListModal` под drill **или** делаем `CategoryTreeSearchModal` оболочкой над общим экраном/стилями).
- [ ] UX back/search/close для модалки категорий задокументирован и покрыт тестами.

### Media + batch-upload

- [ ] Нормализация `ph://` / `content://` в submit pipeline (или явная деградация + retry).
- [ ] Batch-upload: есть lock от двойного сабмита, ограничение параллелизма, retry only failed.
- [ ] После успешной публикации — политика очистки локальных файлов/черновика определена.

### Tests / i18n / a11y

- [ ] Integration: partial upload fail → retry failed → success.
- [ ] Навигационные тесты: нельзя пройти дальше без валидного шага.
- [ ] `testID`/a11y лейблы консистентны, строки вынесены в connected.

## Execution Plan (Microtasks)

> Это **план будущей реализации** (после аппрува). В текущей задаче код не меняем.

### Phase A — Structure (CreateListing refactor skeleton)

- A1. Вынести runtime settings из `screens/Home/**` в общий слой, обновить импорты.
- A2. Разделить “god hook” на `view-model`, `navigation handlers`, `copy`, `data hooks` (см. architecture).
- A3. Перенести сборку step renderers в `CreateListing.screen.tsx` (или отдельную factory), убрать JSX slots из data-коннектора.
- A4. Исправить направление зависимостей типов: `CreateListing.types.ts` не импортирует из `hooks/`.
- A5. Убрать инлайн `renderItem` в screen (вынести компонент/рендерер).

### Phase A2 — Navigation: Stack шагов вместо FlatList pager

- A2.1. Создать nested stack `CreateListingFlowStack` и зарегистрировать шаги `Step0…Step6`.
- A2.2. Подключить flow-level provider (React Context/Store) на уровне stack root: draft + publish/upload state.
- A2.3. Перенести guards переходов:
  - `onPressNext` → domain validate → `navigation.navigate(nextStep)`
  - прямые прыжки (если нужны) → через единый guard handler (без “вольного navigate”).
- A2.4. Договориться по UX: только кнопки (Next/Back) или опциональный swipe (не обязателен).

### Phase B — Media model normalization (optional but recommended)

- B1. Ввести `LocalMediaItem` и слой адаптации со старых `photoUris/videoUris/mediaMetaByUri`.
- B2. `useListingWizardMedia()` — единый контракт add/remove/reorder, без множества dispatch-колбэков.

### Phase C — Batch-upload at publish

- C1. Ввести `uploadMediaBatch(items)` data-service (batch поверх 1..N запросов).
- C2. Ввести `usePublishListing()` с lock + retry failed.
- C3. Сборка `CreateListingPayload` только из server refs.
- C4. **MEDIA + PERSIST (domain):** **`runListingAdMediaPhases`** (ensure → plan → batch) и **`runListingAdPersistPhase`** (гео → DTO → API) в **`satib/screens/CreateListing/domain/listingAdSubmit/`**; хук — оркестратор (dispatch/toast/`uiLog*`). RFC: **`memory-bank/rfc/rfc-listing-ad-submit-pipeline-unification-2026-04-08.md`**.

### Phase D — Tests / verification

- D1. Unit tests domain-функций: guards, **`buildUploadPlan`** (✅ в коде), контракт + **`buildCreateListingPayload`** + тесты. **Атомарное зеркало в `memory-bank/tasks.md`:** **LW-CL-D1.1** (контракт `createListing`) → **D1.2** (builder) → **D1.3** (Jest) → **D1.4** (опционально wiring в `usePublishListing`).
- D2. Integration tests publish-flow: partial fail + retry.
- D3. RNTL smoke: step3 (несколько видео) + publish button lock.

## Open questions

1) Нужен ли **персист черновика** между рестартами приложения (да/нет; если да — отдельная фаза)?
2) Лимиты видео: max count? max size? политика отказа (reject до upload vs fail на upload)?
3) Concurrency upload: по умолчанию последовательный или 2–3 параллельно?
4) Нужен ли “jump to step” из финального экрана ошибок (например, тап по failed media → открыть Step3)?
5) Контракт привязки медиа к объявлению: где и как `serverId` используется (фото/видео DTO vs file-store key/url)?
6) Источник `city_name`: сохраняем из reverse-geocode в draft или получаем из `/ads/resolve` (и возвращает ли resolve город)?

## Changelog

- **2026-04-08:** `/build` LAS-D1 — **C4** уточнён: **`runListingAdMediaPhases`** + **`runListingAdPersistPhase`** в `domain/listingAdSubmit/`.
- **2026-04-08:** `/build` LAS — добавлен пункт **C4** (domain `listingAdSubmit` / persist) по унификации submit-pipeline; см. **`rfc-listing-ad-submit-pipeline-unification-2026-04-08.md`**.
- **2026-04-06:** `/microtasks` — **Phase D / D1** разбит на атомарные пункты **LW-CL-D1.1–D1.4** в `memory-bank/tasks.md` (контракт → builder → тесты → опциональный вызов API); агрегат **LW-CL-D1** остаётся родителем в чеклисте спринта.

