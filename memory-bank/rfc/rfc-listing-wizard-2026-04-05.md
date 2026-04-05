# RFC: Satib — мастер размещения объявления (7 шагов)

**Task ID:** `listing-wizard-2026-04-05`  
**Date created:** 2026-04-05  
**Last synced:** 2026-04-05 (**`/sync_rfc`** — выравнивание **Document links** с кодом: `CreateListing/`, `contracts` TBD; hub + **decisionLog**) · см. **Changelog** за историю intake **2026-04-06** (`/step1`…`/generate_rfc`, **Implementation Plan LW-S0**, `/microtasks`)  
**Phase:** PLAN → **BUILD** (каркас **LW-M1–M8** закрыт; **LW-S0** — Backlog + § Implementation Plan)  
**Status:** draft  
**Complexity:** Level 2–3

**IDEA trace:** `/step1` проблема → `/step2` варианты (single screen + FlatList vs multi-route) → `/step3` ADR → `/step4` edge cases + sign-off вопросы → **`/generate_rfc`** (этот документ).

---

## Document links

- **task_id:** `listing-wizard-2026-04-05`
- **RFC file:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260405-satib-listing-wizard-seven-step-architecture.md`
- **R&D:** — (при необходимости вынести trade-offs FlatList vs stack в `memory-bank/creative/rnd-listing-wizard-2026-04-05.md`)
- **Backend / contracts:** **—** (файл `memory-bank/features/listing-wizard-2026-04-05/contracts.md` не создан; TBD после Q-BE* — см. **Feature hub** README)
- **Feature hub:** `memory-bank/features/listing-wizard-2026-04-05/README.md`
- **Product brief:** —
- **Impact map:** § **Scope & Impact Analysis** (ниже)
- **Test matrix:** § **Test plan**
- **Runbook:** —
- **Engineering changelog:** `memory-bank/progress.md`, `memory-bank/decisionLog.md` (по мере `/build`)
- **Microtasks (PLAN):** `memory-bank/tasks.md` § **Active Tasks** — **`LW-S0-O1`…`LW-S0-O12`** (`/microtasks`, зеркало таблицы **O1–O12** ниже); каркас **LW-M1–M8** — родительский пункт `[x]` / § Reflect complete; продуктовый контекст **LW-S0** дополнительно в **Backlog** (`[discovered-by: van|step2|step4_edge]`).
- **PR / commits:** —
- **Archive (when done):** `memory-bank/archive/<timestamp>-listing-wizard-2026-04-05/`
- **Model (code):** `satib/features/listing-wizard/`
- **Screen (канон):** `satib/screens/CreateListing/` — Triple Split (`*.connected.tsx`, `*.screen.tsx`, `index.ts`)
- **Legacy re-export:** `satib/screens/CreateListingScreen.tsx` — `@deprecated`, прокси на `@/screens/CreateListing`
- **Смежный RFC:** `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md`

---

## Summary

Один full-screen флоу из **7 шагов** с **Context + `useReducer`**, горизонтальным **`FlatList`** (`pagingEnabled`), скрытием **нижних табов** на время флоу и фиксированным **CTA** внизу. Черновик — **`ListingWizardDraft`**; публикация и редактирование с бэкендом — вне v1-каркаса до контракта.

---

## Implementation Plan (`/generate_rfc` 2026-04-06)

Сводный план внедрения **LW-S0** (продуктовый **шаг 0** визарда) после прохождения цепочки **`/step1` → `/step2_scan` → `/step3_data` → `/step4_edge`**. Детали контрактов, edge и тестов — в соответствующих § ниже; здесь — **исполняемый чек-лист** для `/build`.

### Problem / Goal (LW-S0)

| Проблема | Цель |
|----------|------|
| Шаг 0 — плейсхолдер | Реальный UI: **заголовок** (multiline, **16–80**), **цепочка модалок** по дереву до **листа**, данные из **`GET /categories/tree`** ([swagger](https://dev.satib.uz/serverApi/categories/docs/swagger.json)). |
| Draft не поддерживает глубину дерева | Ввести **`categoryPath`** + **`DRAFT_SET_CATEGORY_PATH`**, shim **`categoryId`/`subcategoryId`**, сброс **`characteristics`** (§ Data Contracts, **E3**). |
| Нет валидации перед шагом 1 | **E1-S0**: не dispatch **`WIZARD_NEXT`** при невалидном шаге 0; свайп не оставляет пользователя на шаге 1 с битым черновиком (**Q-UX1**). |

### Non-goals (этот PR / ветка LW-S0)

- Полная реализация **шагов 1–6** (отдельные задачи; плейсхолдеры остаются).
- **`POST /ads`**, серверные черновики, **`contracts.md`** для публикации.
- Клиентский **If-None-Match** / 304 для дерева (follow-up).
- Отдельный **base URL** для Category Service (до смены инфраструктуры).

### Архитектурный снимок

| Слой | Изменения |
|------|-----------|
| **Domain** | `categoryTreeWalk.ts` — `nodeIsLeaf`, `getChildNodes`, при необходимости `findNodeById`. |
| **Model** | `constants.ts` (min/max title); `listingWizardState.ts` — `categoryPath`, initial; `listingWizardActions.ts` — `DRAFT_SET_CATEGORY_PATH`; `listingWizardReducer.ts` — обработка + shim + clear characteristics. |
| **Data** | `useQuery` с ключом `['listing-wizard','categories-tree', …]` → `categoriesApi.getCategoriesTree` (полная глубина); `market`/`locale`/`version` как на Home. |
| **Presentation** | `ListingWizardStep0/` (или эквивалент): title field, две picker-строки, модалки со списком уровня; стили colocation. |
| **Composition** | `CreateListing.connected.tsx` — query, валидация, modal stack state, `dispatch`; `CreateListing.screen.tsx` — подключить шаг 0 вместо placeholder для `item === 0`; отдельный **header title** для шага 0 (**«Категория товара»**). |
| **i18n** | Lingui: все новые строки в connected / messages; `yarn extract` / `compile` в `satib/`. |

### Execution plan (пошагово, файлы)

| # | Действие | Файлы / артефакты |
|---|----------|-------------------|
| O1 | Константы min/max title | `satib/features/listing-wizard/constants.ts` (новый), экспорт из `features/listing-wizard/index.ts` при необходимости |
| O2 | Pure helpers дерева | `satib/features/listing-wizard/domain/categoryTreeWalk.ts` (+ при необходимости `*.test.ts`) |
| O3 | Тип **`ListingWizardCategorySegment`**, поле **`categoryPath`** в draft, `initialListingWizardDraft` | `listingWizardState.ts` |
| O4 | Action **`DRAFT_SET_CATEGORY_PATH`**, тип в union | `listingWizardActions.ts` |
| O5 | Reducer: path + clear characteristics + shim `categoryId`/`subcategoryId` | `listingWizardReducer.ts` |
| O6 | Функция **`isListingWizardStep0Valid(draft)`** (или рядом) | `satib/features/listing-wizard/domain/` или `model/` + **Jest** |
| O7 | React Query хук или inline query в connected | `CreateListing.connected.tsx` или `useListingWizardCategoriesTree.ts` рядом с экраном |
| O8 | UI шага 0: поле, строки категорий, модалки | `satib/screens/CreateListing/components/ListingWizardStep0/*` |
| O9 | Интеграция в пейджер | `CreateListing.screen.tsx`, `CreateListing.types.ts` — прокинуть props |
| O10 | Валидация **E1-S0**, primary CTA disabled или toast; **E21** BackHandler при модалках | `CreateListing.connected.tsx` |
| O11 | Jest: reducer + `isListingWizardStep0Valid` | `listingWizardReducer.test.ts`, новый тест для valid fn |
| O12 | RNTL: блокировка Next + happy path с моком API | `CreateListing.connected.test.tsx` (и/или integration) |

### Edge cases & testing (сводка)

- Полный перечень: § **Edge cases** (**E1-S0**, **E12–E24**, **E3**, **E21**).
- Матрица приёмки: **A-S0-1 … A-S0-6** в том же §.
- DoD Backlog: `memory-bank/tasks.md` — **`[discovered-by: step4_edge]`**.

### Open points (оставить на `/build` или продукт)

| ID | Тема |
|----|------|
| Q-UX1 | Свайп между шагами при невалидном шаге 0 — блокировать или откатывать индекс (минимум см. **E1-S0**). |
| COPY-1 | Один финальный **placeholder** title (пример товара vs длинная фраза из ТЗ) — выбрать в PR. |
| UI-1 | **E24** / вторая строка при `path.length === 1` — плейсхолдер vs скрыть строку. |

### Definition of Done (LW-S0)

1. Все пункты **O1–O12** выполнены или явно отложены с тикетом.  
2. § **Success criteria** (включая **Доп. gates для PR (LW-S0)**) выполнены.  
3. `pnpm exec tsc --noEmit` и `pnpm test` в `satib/` зелёные.  
4. Нет регрессий каркаса LW-M1–M8 (пейджер, табы, 7 шагов).

### Approval gate (перед merge LW-S0)

> **Требуется явное подтверждение** владельца продукта / техлида: план **Implementation Plan (`/generate_rfc`)** и открытые пункты **Q-UX1** / **COPY-1** / **UI-1** согласованы или зафиксированы решением в PR.  
> До аппрува — не считать LW-S0 **production-ready**; допускается **draft PR** для ревью кода.

---

## Business Requirements (`/step1` 2026-04-06)

**Источник контракта категорий:** OpenAPI **Category Service** — [swagger.json](https://dev.satib.uz/serverApi/categories/docs/swagger.json) (`dev.satib.uz`). Зафиксировано по запросу стейкхолдера на шаге intake.

### Шаг 0 — «Заголовок и категория» (продукт)

| Элемент | Требование |
|---------|------------|
| Заголовок экрана (nav / шапка) | Акцент на **выбор категории** (в духе макета «Категория товара» / выбор категории). |
| Название объявления | Стандартный проектный **multiline** input (**App TextField**), **минимум 16**, **максимум 80** символов (макет + `/step3_data`), счётчик **x/80**, хелпер под полем про min length; placeholder — Lingui (вариант из макета: пример товара **или** фраза «Укажите название. Это заголовок вашего объявления.» — выбрать один в **`/build`**). |
| Выбор категории | Не одна модалка: **цепочка модальных окон** по **иерархии дерева** — выбрали узел с детьми → открывается следующая модалка со списком **прямых потомков** → повторять до **листа** (узел без детей или `isLeaf` в плоском словаре). |
| Состояние черновика | В редьюсере хранить **идентификатор финальной (leaf) категории** и при необходимости **путь/breadcrumbs** для отображения «Категория / Подкатегория / …» (см. E3: смена категории сбрасывает зависимые поля). |

### API дерева категорий (мобильный клиент)

**Рекомендуемый основной эндпоинт для шага 0:** публичное **локализованное дерево**.

- **`GET /serverApi/categories/tree`** — `operationId`: `PublicCategoriesController_tree`  
  - Query: **`market`** (обяз.), **`locale`** (обяз., BCP-47), опционально **`version`**.  
  - Заголовок: опционально **`If-None-Match`** → ответ **304 Not Modified** при совпадении ETag.  
  - **200:** схема **`CategoriesTreeResponseDto`**: `market`, `version`, `locale`, **`root`** (узел с вложенными **`children`** — рекурсивное дерево с заголовками на выбранной локали).

**Версия снапшота (кэш / инвалидация):**

- **`GET /serverApi/categories/version?market=`** — `PublicVersionsController_current`: текущая опубликованная **`version`**, **`etag`**; поддержка условного GET.

**Альтернатива (плоский словарь, если понадобится офлайн-поиск или свой UI):**

- **`GET /serverApi/categories/categories/dictionary`** — все узлы с **`path`**, **`slugPath`**, **`categoryId`**, **`depth`**, **`isLeaf`** (query: `market`, `locale`, опционально `version`).  
  Для UX «модалка за модалкой» по уровням проще опираться на **`/tree`**; словарь — для денормализации, тестовых фикстур в форме API или вторичных сценариев.

**NFR (из описания API):** дерево кэшируется на стороне сервиса; клиенту разумно использовать **ETag + 304** и локальный кэш (например React Query) с ключом `market` + `locale` + `version`.

### Закрытые неизвестности (после `/step1`)

- **Источник дерева для продакшена:** публичные эндпоинты Category Service выше; **fixture/MSW** в тестах — с тем же shape, что **`CategoriesTreeResponseDto`**, без обязательной зависимости от dev-сети.

### Открытые вопросы продукту / платформе (остаток)

1. ~~**Минимальная длина заголовка**~~ — **закрыто `/step3_data`:** **min 16**, max **80** (макет шага 0).  
2. **Базовый URL на мобилке:** по умолчанию **тот же** `EXPO_PUBLIC_SATIB_SERVER_API_URL` + `/serverApi` (как сейчас `categoriesApi`); отдельный env — только если бэкенд вынесет Category Service на другой host (тогда новый ключ + фабрика клиента).

**Следующий шаг по методологии:** **`/step4_edge`** (при необходимости уточнить чек-лист шага 0) → **`/build`** (**LW-S0**).

---

## Problem statement

| Текущее | Желаемое |
|---------|----------|
| Экран **CreateListing** — заглушка; маршрут может быть не подключён к `AppNavigator` | Рабочий каркас визарда с 7 шагами и единым состоянием |
| Нет единой модели полей черновика | Один редьюсер + типизированные actions |
| CTA «Разместить» ведёт в пустой UX | Предсказуемый пошаговый сценарий (сториборд продукта) |

---

## Goals

1. Пошаговый UX без нижних табов на время флоу.
2. Один источник правды: **`stepIndex` + `draft`**.
3. Навигация только **React Navigation** (без Expo Router).
4. Тестируемость: редьюсер в Jest; connected — RNTL по мере появления.

---

## Non-goals (v1 каркаса)

- Реальный **`POST /ads`** и успешный ответ с `adId` (до контракта — заглушка с явным UX).
- Серверные **черновики** (autosave).
- Полная схема **динамических характеристик** по категории (v1: `Record<string, string>` + минимальные/placeholder поля).
- Локализация всех строк до стабилизации копирайта (строки из connected-слоя по playbook).

---

## Architecture

**Канонические решения** зафиксированы в ADR `adr-20260405-satib-listing-wizard-seven-step-architecture.md`. Кратко:

| Слой | Ответственность |
|------|-----------------|
| **`model/`** | `ListingWizardState`, actions, `listingWizardReducer`, `ListingWizardProvider`, `useListingWizard` |
| **Connected** | `CreateListing.connected.tsx` (или эквивалент): Lingui, `useBottomTabsVisibility` + `useFocusEffect`, валидация шага, синхрон FlatList ↔ `dispatch`, заголовок/CTA |
| **View** | `CreateListing.screen.tsx`: layout, `FlatList`, фиксированный footer CTA, композиция шагов |
| **`ui/steps/`** | Презентационные шаги 0…6: props in → UI out |

**Навигация:** один экран в `AppStack` с внутренним горизонтальным пейджером. Синхронизация: `WIZARD_GO_STEP` / `WIZARD_NEXT` / `WIZARD_BACK` + `onViewableItemsChanged` (см. E1/E10).

**Табы:** `useBottomTabsVisibility` — hide on focus, show on blur/unmount.

---

## State machine (логическая)

```mermaid
stateDiagram-v2
  [*] --> Step0
  Step0 --> Step1 : WIZARD_NEXT
  Step1 --> Step2 : WIZARD_NEXT
  Step2 --> Step3 : WIZARD_NEXT
  Step3 --> Step4 : WIZARD_NEXT
  Step4 --> Step5 : WIZARD_NEXT
  Step5 --> Step6 : WIZARD_NEXT
  Step6 --> [*] : publish success (TBD API)
  Step1 --> Step0 : WIZARD_BACK
  Step0 --> [*] : navigation back + reset
```

Переходы **свайпом** ограничиваются ответом на **Q-UX1** (см. Edge cases E1).

---

## User flow (целевое)

```mermaid
flowchart LR
  CTA[Центральная CTA] --> W[CreateListing + Provider]
  W --> S0[0: Заголовок + категория]
  S0 --> S1[1: Карта / адрес]
  S1 --> S2[2: Характеристики]
  S2 --> S3[3: Фото]
  S3 --> S4[4: Описание]
  S4 --> S5[5: Цена + опции + телефон]
  S5 --> S6[6: Превью + Опубликовать]
  S6 -->|после API| OK[Успех / переход]
```

---

## Scope & Impact Analysis

| Область | Путь / артефакт | Риск регрессии |
|---------|-----------------|----------------|
| Регистрация маршрута | `satib/navigation/AppNavigator.tsx`, `satib/navigation/types.ts` | Дубли имён, несовпадение с `APP_ROUTER.CreateListing` |
| Корневой CTA | `satib/navigation/RootNavigator.tsx` | Навигация уже dispatch на `CreateListing` — после регистрации экран должен открываться |
| Табы | `useBottomTabsVisibility`, `uiEventBus` | Забытый `show` при crash/unmount → табы скрыты глобально |
| Новые файлы | `satib/features/listing-wizard/**`, `satib/screens/CreateListing/*` (Triple Split) | — |
| Тесты | `listingWizardReducer.test.ts`, новый `CreateListing.connected.test.tsx` | — |

### `/step2_scan` (2026-04-06) — шаг 0, дерево категорий, затрагиваемые модули

**Уже есть в коде (переиспользование)**

| Модуль | Назначение |
|--------|------------|
| `satib/api/categories/categoriesApi.ts` | `getCategoriesTree`, `getCategoryById`; нормализация `CategoriesTreeResponseDto` / `CategoryTreeNodeDto`; `baseURL` = `buildServerApiUrl` → фактически **`…/serverApi` + `/categories/tree`** (совпадает с путями [Category Service swagger](https://dev.satib.uz/serverApi/categories/docs/swagger.json)). |
| `satib/api/categories/categoriesEndpoints.ts` | Пути `/categories/tree`, `/categories/:id`. |
| `satib/screens/Home/data/useHomeCategoriesData.ts` | Паттерн **React Query** + `categoriesApi.getCategoriesTree({ market, locale, version, normalizeDepth })`; `staleTime` 2h; для Home задан **`normalizeDepth: 1`** (только верхний уровень). **Визард:** либо полное дерево (`normalizeDepth` по умолчанию = полная рекурсия), либо отдельная политика кэша/queryKey. |
| `satib/screens/Home/domain/homeCategoriesMapper.ts` | Тип **`CategoryTreeNode`**, `flattenTopLevelCategories(root)` — удобно для корня; для drill-down по уровням понадобятся **чистые функции** «дети узла по id» / обход пути (вынести в `features/listing-wizard/domain` или `api/categories` utils, без импорта Home-экрана). |
| `satib/api/http/axiosClient.ts` + `config.ts` | Авторизованный клиент; **Q-BE4:** публичный `GET /categories/tree` в swagger помечен как Public, но текущий клиент **всегда с Bearer** — совместимо с комментарием в `categoriesApi` («иначе 401»). Отдельный base URL для категорий **не** заведён: один `EXPO_PUBLIC_SATIB_SERVER_API_URL`. |
| `satib/components/Molecules/AppTextField/*` | Стандартный input; **multiline / maxLength** через **`inputProps`** (`TextInputProps`). Счётчик **x/80** — `rightAccessory` или строка под полем в View шага (не внутри атома, если нет готового паттерна). |
| Модалки с полем поиска | Референс UX: `AdvertisementTitleSearchModal`, `PaymentsSearchModal` — `AppTextField` внутри модалки; для **списка категорий** — свой презентационный компонент (FlatList + row) или bottom sheet по дизайн-гайду. |

**Точки изменения под продукт шага 0**

| Область | Файлы | Риск / заметка |
|---------|--------|----------------|
| UI шага 0 | `satib/screens/CreateListing/components/` — новый **`ListingWizardStep0`** (или аналог), подключение в `CreateListing.screen.tsx` вместо `ListingWizardStepPlaceholder` для `item === 0`. | Уменьшает «толстый» screen; colocation по playbook. |
| Connected | `CreateListing.connected.tsx` | Поднять **query дерева** (или прокинуть из хука), **market/locale/version** как на Home (`useHomeRuntimeSettings` / аналог); handlers модалок + `dispatch` title/category. |
| Заголовок шага | Тот же connected | Сейчас `headerTitle` = название шага из `steps[stepIndex]` («Заголовок и категория»). Продукт просит акцент «**категория**» — отдельная строка Lingui для шага 0 или общий title. |
| Модель черновика | `listingWizardState.ts`, `listingWizardActions.ts`, `listingWizardReducer.ts`, **все** тесты `listingWizard*.test.*` | **Конфликт с глубиной дерева:** в draft только **`categoryId` + `subcategoryId`**; для цепочки модалок до листа нужны **leaf `categoryId`** и опционально **цепочка id/title** (breadcrumbs). Варианты: (a) одно поле `leafCategoryId` + `categoryPath: { id; title }[]`; (b) оставить `subcategoryId` как «финальный leaf», а промежуточные только в UI до подтверждения — уточнить при `/step3_data`. Редьюсер **E3** (смена категории сбрасывает характеристики) нужно обобщить на смену **любого префикса пути**. |
| CTA «Далее» | `CreateListing.connected.tsx` | Сейчас на шаге 0 валидации нет. После Q-BE4 — проверка **title** (min/max) + **выбран лист**. |
| API слой | `categoriesApi.ts` | Нет передачи **`If-None-Match`** (304 из swagger) — опциональный follow-up; не блокер MVP UI. |
| Индексация тестов | `CreateListing.*.test.tsx`, фикстуры | Мок **`categoriesApi`** или MSW; не тянуть реальный dev в unit-тесты. |

**Конфликты и пробелы** *(актуализация после `/step3_data`)*

1. **Двухуровневая модель draft** — решение в § **Data Contracts** + реализация в **O3–O5** плана **`/generate_rfc`**.  
2. **Дублирование типов:** `CategoryTreeNode` (Home) vs `CategoryTreeNodeDto` (api) — хелперы визарда в **`features/listing-wizard/domain`**, без импорта Home.  
3. **React Query ключи:** как в § Data Contracts; опционально слияние ключа с Home позже.

---

## Data Contracts & Types (`/step3_data` 2026-04-06)

### Граница scope (явно)

- Этот раздел описывает **только шаг 0** (заголовок + выбор категории до листа).  
- **Шаги 1–6:** отдельные задачи / ветки; контракты полей, API публикации, карта, фото и т.д. **не** расширяются здесь — позже пополняют `contracts.md` и контекст эпика.

### Константы валидации (шаг 0)

| Константа | Значение | Назначение |
|-----------|----------|------------|
| `LISTING_WIZARD_TITLE_MIN_LENGTH` | **16** | Блок **«Далее»** и/или `status='error'` под полем, если короче (после trim — по решению `/build`). |
| `LISTING_WIZARD_TITLE_MAX_LENGTH` | **80** | `maxLength` + обрезка ввода / счётчик **x/80**. |

Размещение в коде: `satib/features/listing-wizard/constants.ts` (или рядом с `listingWizardState.ts`), импорт в connected + тесты.

### Черновик: категория (замена двух полей на N-уровневое дерево)

**Проблема as-is:** `categoryId` + `subcategoryId` не покрывают глубину >2.

**Целевая модель (канон для нового кода):**

```ts
/** Один выбранный уровень пути (id стабилен для API; title — для UI/Lingui не подставлять сырой бэк в домен без нормализации). */
export type ListingWizardCategorySegment = {
  id: string;
  title: string;
};

// В ListingWizardDraft (дополнения):
/** Полный путь от корневого ребёнка дерева до выбранного листа включительно. Пустой массив = не выбрано. */
categoryPath: ListingWizardCategorySegment[];
```

**Производные:**

- **`leafCategoryId`** = `categoryPath.length ? categoryPath[categoryPath.length - 1].id : null` (не обязательно дублировать в state, можно селектором; если удобнее для сериализации — хранить явно и синхронизировать в редьюсере).

**Обратная совместимость при `/build`:**

- Либо **миграция:** удалить `categoryId` / `subcategoryId`, обновить все actions/тесты.  
- Либо **переходный период:** при `DRAFT_SET_CATEGORY_PATH` выставлять `categoryId = path[0]?.id ?? null`, `subcategoryId = path[1]?.id ?? null` для кода, который ещё читает старые поля (до рефакторинга шага 2), и **очищать** `characteristics` при любом изменении пути (обобщение E3).

**Рекомендуемый action:**

```ts
| { type: 'DRAFT_SET_CATEGORY_PATH'; path: ListingWizardCategorySegment[] }
```

Семантика: полная замена выбора категории; **`characteristics: {}`**; сброс любых производных от старой пары `categoryId`/`subcategoryId`.

### UI-мэппинг двух строк («Категория» / «Подкатегория») из `categoryPath`

| Строка на макете | Источник (MVP) |
|------------------|----------------|
| **Категория** | `categoryPath[0]?.title` или плейсхолдер «Категория». |
| **Подкатегория** | Если `path.length >= 2`: отобразить **хвост** `path.slice(1).map(s => s.title).join(' › ')` (глубина >2 не ломает UI); если `path.length === 1` и узел — лист: вторая строка может дублировать leaf или оставаться плейсхолдером — **уточнить визуально в `/build`** (предпочтение: при листе с одним уровнем показывать только первую строку заполненной). |

Открытие модалок: первая модалка — **`root.children`** из ответа `getCategoriesTree`; каждый следующий уровень — **`children`** выбранного узла; при выборе узла с **пустым/отсутствующим `children`** — завершение, пуш сегмента в path и закрытие цепочки.

### DTO ↔ клиент (уже в приложении)

| Swagger / сервер | Клиент |
|------------------|--------|
| `GET /serverApi/categories/tree` → `CategoriesTreeResponseDto` | `categoriesApi.getCategoriesTree` → нормализованный `root` + рекурсивные `children` ([swagger](https://dev.satib.uz/serverApi/categories/docs/swagger.json)). |
| Узел дерева | `CategoryTreeNodeDto` в `categoriesApi.ts` (совместим с доменным обходом; для чистых функций визарда можно использовать тот же shape без нового типа). |

**Запрос дерева для визарда:** без `normalizeDepth: 1` (полная глубина), те же `market` / `locale` / `version`, что и на Home — через **`useHomeRuntimeSettings`** или общий хук **`useSatibListingLocale()`** (избегать дублирования магических строк).

### React Query (шаг 0)

```ts
queryKey: ['listing-wizard', 'categories-tree', market, locale, version ?? 'current']
queryFn: () => categoriesApi.getCategoriesTree({ market, locale, version, /* normalizeDepth omitted */ })
staleTime: согласовать с Home (например 2h) или чуть короче, если нужна свежесть при долгой сессии
```

Опционально позже: общий ключ с Home `['home','categories-tree', …]` для дедупликации — тогда один кэш на оба экрана.

### Чистые функции домена (рекомендуемый файл)

`satib/features/listing-wizard/domain/categoryTreeWalk.ts` (имя по вкусу):

- `getChildNodes(node: CategoryTreeNodeDto): CategoryTreeNodeDto[]`  
- `findNodeById(root: CategoryTreeNodeDto, id: string): CategoryTreeNodeDto | null` (DFS/BFS) — для отладки / восстановления пути при необходимости  
- `nodeIsLeaf(node: CategoryTreeNodeDto): boolean` = `!node.children?.length`

Без импортов из `screens/Home/*`.

### Публичный контракт шага 0 для следующих шагов

После валидного шага 0 в черновике гарантируется:

- `draft.title.trim().length` ∈ **[16, 80]**  
- `draft.categoryPath.length >= 1` и последний сегмент — **лист** дерева (проверка на клиенте в момент финального выбора).

Дальнейшие шаги визарда могут опираться на **`leafCategoryId`** (из path) для **`GET /serverApi/categories/{id}/schema`** и т.д. — описание в будущих задачах.

---

## Execution plan (для `/plan` / `/build`)

1. **P1 — Навигация:** зарегистрировать `CreateListing` в `AppNavigator`; убедиться, что CTA открывает экран; при необходимости обновить типы стека.
2. **P2 — Провайдер:** обернуть экран в `ListingWizardProvider` (на уровне screen или отдельного wrapper-компонента в `screens/CreateListing/`).
3. **P3 — Triple Split:** `index.ts` + `CreateListing.connected.tsx` + `CreateListing.screen.tsx`; вынести заглушку из монолитного `CreateListingScreen.tsx` или заменить импорты на новую папку.
4. **P4 — Пейджер:** `FlatList` horizontal, `pagingEnabled`, 7 элементов, `getItemLayout` или `onLayout` + отложенный `scrollToIndex`; синхрон `stepIndex` ↔ viewability (уточнить под Q-UX1: `scrollEnabled={false}` vs полная синхронизация).
5. **P5 — Табы:** `useFocusEffect` + hide/show по ADR.
6. **P6 — CTA footer:** фиксированная кнопка «Далее» / «Назад» / на шаге 6 «Опубликовать» + заглушка публикации (toast/modal).
7. **P7 — Шаги UI:** placeholder-тела для 0…6 (минимальный текст/поля по мере нужды).
8. **P8 — Тесты:** RNTL connected (шаг, CTA, emit табов); при необходимости — интеграционный тест навигации.
9. **P9 (после бэкенда):** `contracts.md`, маппинг `draft → DTO`, реальный submit, обработка ошибок.

### Execution Plan (Microtasks)

**SoT для чекбоксов и зависимостей:** `memory-bank/tasks.md` § **Active Tasks** → **`listing-wizard-2026-04-05`** (**`/microtasks` 2026-04-06**).

| RFC | tasks.md | Phase |
|-----|----------|--------|
| P1 | **LW-M1** | 0 Foundation |
| P2 | **LW-M2** | 1 Shell |
| P3 | **LW-M3** | 1 Shell |
| P4 | **LW-M4** | 2 UX core |
| P5 | **LW-M5** | 2 UX core |
| P6 | **LW-M6** | 2 UX core |
| P7 | **LW-M7** | 2 UX core |
| P8 | **LW-M8** | 3 Quality |
| P9 | *(отдельный milestone после бэкенда)* | — |

**Цепочка depends:** LW-M1 → LW-M2 → LW-M3 → LW-M4 → (LW-M5 ∥ LW-M6 после M4; в `tasks.md` M5 зависит от M3, M6 от M4); LW-M7 после M4; LW-M8 после M3 + M5 (полный сценарий — после M6).

---

## Success criteria & acceptance (`/build` gates)

**Технические (PR v1):**

1. `CreateListing` в `AppNavigator`, переход с CTA без краша.
2. `ListingWizardProvider` на экране; `useListingWizard` только внутри дерева провайдера.
3. Видны **7** страниц пейджера (допускаются плейсхолдеры).
4. `stepIndex` согласован с видимой страницей (программно + свайп — в рамках ответа E1/E10).
5. `hideBottomTabs` on focus, `showBottomTabs` on blur/unmount.
6. Нижний CTA зафиксирован; шаг 6 — «Опубликовать» + явная заглушка до API.
7. `pnpm exec tsc --noEmit` и `pnpm test` зелёные; редьюсер покрыт Jest; минимум один RNTL на connected после P3–P6.
8. Нет `expo-router`.

**Продукт / после sign-off (Q-*):** шаг 0 — валидация title + категория зафиксированы в § Edge (**E1-S0**, **E12–E24**); остальные шаги — по Q-UX/Q-BE и `contracts.md`.

**Доп. gates для PR (LW-S0, шаг 0):**

1. Заголовок шага 0 в nav — согласован с продуктом (**«Категория товара»** / Lingui).
2. Поле названия: multiline, **16–80** (после **trim** для проверки min — см. **E18**), счётчик **x/80**, хелпер min length.
3. Цепочка модалок до **листа**; `categoryPath` + сброс **characteristics** при смене пути (**E3**, **E16**).
4. «Далее» на шаге 0 не вызывает `WIZARD_NEXT`, пока шаг невалиден (**E1-S0**); без двойного перехода (**E17**).
5. Ошибка/пустое дерево категорий — осмысленный UX + retry (**E12**, **E13**).
6. Jest: `DRAFT_SET_CATEGORY_PATH`, валидация шага 0 (pure fn); RNTL: минимум один сценарий выбора + блокировка «Далее».

---

## Edge cases (`/step4`)

### Каркас визарда (все шаги)

| # | Ситуация | Ожидаемое поведение (согласовано для `/build`) |
|---|-----------|--------------------------------------------------|
| E1 | Свайп вперёд при невалидном шаге | **Q-UX1:** либо блок свайпа, либо только кнопки + ошибка на «Далее». v1-каркас: синхронизировать индекс с viewability; валидацию на CTA. **На шаге 0** см. **E1-S0**. |
| E2 | `scrollToIndex` до layout | Не кидать исключение; `onLayout` / `getItemLayout`. |
| E3 | Смена категории / пути | При **`DRAFT_SET_CATEGORY_PATH`** (или смене корня ветки): сброс **`characteristics`**; при переходном shim — обновить `categoryId`/`subcategoryId` из префикса пути. Любая смена **листа** трактуется как смена ветки для полей шага 2+. |
| E4 | Выход с непустым черновиком | **Q-UX2:** v1 — `WIZARD_RESET` на уходе или TODO + лог. |
| E5 | Android back на шаге 0 | Pop экрана + `showBottomTabs`. **Если открыта модалка категорий** — см. **E21**. |
| E6 | Android back на шаге > 0 | `WIZARD_BACK`, не pop всего флоу. |
| E7 | Повторный вход | После reset — чистое состояние; resume не в v1. |
| E8 | Нет фото | **Q-BE1** |
| E9 | Невалидные цена/телефон | **Q-UX3** — блок «Опубликовать» + сообщение. |
| E10 | Дрожь viewability | Debounce / `viewabilityConfig`. |
| E11 | Нет маршрута в навигаторе | Исправить в P1. |

### Шаг 0 — LW-S0 (`/step4_edge` 2026-04-06)

| # | Ситуация | Ожидаемое поведение |
|---|-----------|---------------------|
| **E1-S0** | «Далее» при невалидном шаге 0 | Не вызывать `WIZARD_NEXT`. Варианты UX: кнопка **disabled**, или **enabled** + toast/подсветка полей (title / категория). Свайп с шага 0 на шаг 1 при невалидности — **запретить** или откатить индекс (согласовать с **Q-UX1**; минимум — не оставлять пользователя на шаге 1 с невалидным черновиком). |
| E12 | Ошибка сети / 5xx / таймаут **`getCategoriesTree`** | Сообщение + **Повторить**; черновик не портить; не падать. |
| E13 | Успешный ответ, но **нет детей** у корня (пустой каталог) | Пустое состояние + объяснение; выбор категории недоступен; «Далее» заблокировано. |
| E14 | Пользователь закрыл модалку **без** выбора (крест / отмена / swipe dismiss) | `categoryPath` **не** меняется; открыта только закрытая модалка. |
| E15 | Меняют только **title** | `categoryPath` не трогаем. |
| E16 | Меняют выбор категории после заполненного пути | Новый путь **полностью** заменяет старый; **characteristics** очищены (**E3**). |
| E17 | Двойной тап «Далее» при валидном шаге 0 | Один переход на шаг 1 (идемпотентность / `disabled` на время анимации пейджера — по возможности). |
| E18 | Пробелы в начале/конце title | Для **min 16** и отображения ошибки использовать **trim**; `maxLength` 80 — на «сырой» ввод или на trim — выбрать одно правило в коде и зафиксировать в тесте (рекомендация: **trim** для валидации, счётчик по длине ввода как в дизайне **x/80** без trim). |
| E19 | Вставка текста **> 80** символов | Обрезать до 80 на уровне `TextInput` / `onChangeText` (**maxLength**), без падения. |
| E20 | Узел с непустым `children` в кэше, фактически лист после обновления | При открытии уровня: если `children` пустой — трактовать как **лист**, завершить выбор (избежать тупика). |
| E21 | **Android back** при открытой цепочке модалок | Сначала закрывается **верхняя** модалка; только когда модалок нет — стандартное **E5**/**E6**. |
| E22 | **Refetch** дерева (React Query) во время выбора | Не сбрасывать уже выбранный `categoryPath` молча; при смене `version` в ответе — опционально toast «Категории обновлены» без ломки текущего UX (MVP: не инвалидировать path до ухода со шага 0). |
| E23 | Синтетический **root** в DTO | Первый экран выбора — только **`root.children`**, сам root не показывать как строку выбора (если нет title). |
| E24 | Путь из **одного** сегмента (лист на 1-м уровне) | Вторая строка «Подкатегория» — плейсхолдер или скрыта; не требовать второй тап для фиктивного уровня. |

**Race / concurrency (шаг 0):**

- Не запускать два параллельных `getCategoriesTree` без нужды (React Query dedupe).
- Открытие модалки уровня N: список из **снимка** узла-родителя на момент тапа (из дерева в памяти), без блокировки UI.

---

### Acceptance checklist (тесты / DoD для LW-S0)

| ID | Критерий | Слой |
|----|-----------|------|
| A-S0-1 | `listingWizardReducer`: `DRAFT_SET_CATEGORY_PATH` задаёт путь и чистит `characteristics` | Jest |
| A-S0-2 | Смена пути с тем же префиксом, другой leaf — характеристики очищены | Jest |
| A-S0-3 | `isListingWizardStep0Valid(draft)` (или эквивалент): false при title &lt; 16 (после trim), &gt; 80, пустом path, «последний сегмент не лист» (если проверяем) | Jest |
| A-S0-4 | Connected: при невалидном шаге 0 `WIZARD_NEXT` не dispatchится | RNTL |
| A-S0-5 | Connected: мок дерева → выбор до листа → «Далее» → `stepIndex === 1` | RNTL (опционально интеграция) |
| A-S0-6 | Ошибка запроса дерева → виден retry / сообщение, без краша | RNTL или ручной smoke |

---

## Вопросы стейкхолдерам (sign-off)

| ID | Кому | Вопрос |
|----|------|--------|
| Q-UX1 | Product | Свайп между шагами без валидации или только кнопки? |
| Q-UX2 | Product | Диалог «Черновик будет потерян» при выходе? |
| Q-UX3 | Product | Мин. длина описания, телефон обязателен?, формат цены. |
| Q-BE1 | Backend | Мин/макс фото, размер, multipart. |
| Q-BE2 | Backend | `POST` создания vs черновик + `PATCH`; ответ `id`, модерация. |
| Q-BE3 | Backend | Схема характеристик по `categoryId`. |
| Q-BE4 | Product / Backend | ~~Мин. длина заголовка~~ → **16** (`/step3_data`). Осталось: отдельный host для categories только при смене инфраструктуры. |

**Sign-off:** обновить E1/E4/E8/E9; создать `contracts.md`; **`/sync_rfc`** с датой.

---

## Test plan (матрица)

| Область | Что проверять |
|---------|----------------|
| Reducer | Шаги, hydrate, reset, смена категории (Jest — есть). **+ LW-S0:** `DRAFT_SET_CATEGORY_PATH`, валидация шага 0 (**A-S0-1…3**). |
| Navigation | Регистрация, back шаг 0 vs N. **+ E21:** back с открытой модалкой. |
| Tabs | Spy `uiEventBus` hide/show. |
| UI | 7 страниц, CTA, заглушка на шаге 6. **+ LW-S0:** шаг 0 — title, счётчик, модалки (smoke), **E12–E14**. |
| Categories API | Мок `categoriesApi.getCategoriesTree` в тестах; кейсы **E12–E13**, **E20**. |

---

## Coverage checklist (sync)

- [x] Индекс `memory-bank/rfc.md` содержит `listing-wizard-2026-04-05`.
- [x] `decisionLog.md` — запись **`/sync_rfc`** с ссылками на RFC, hub, ADR, tasks (в т.ч. повторный проход **2026-04-05** — Document links ↔ код).
- [x] `tasks.md` — **LW-M1–M8** отражены в § закрытого эпика; **LW-S0** — Backlog + Implementation Plan.
- [x] **Document links** — честные пути: `contracts.md` = **—** до создания файла; экран = `CreateListing/`.
- [ ] `contracts.md` в hub — после ответов Q-BE* / sign-off.
- [ ] Reflection / archive — после закрытия эпика `/reflect` → `/archive`.

---

## Changelog

- **2026-04-05** — `/step4`: edge cases, acceptance, sign-off, test plan.
- **2026-04-06** — **`/generate_rfc`:** problem statement, architecture, state machine, scope & impact, execution plan P1–P9, объединённые success/acceptance, расширенные Document links, IDEA trace.
- **2026-04-06** — **`/sync_rfc`:** индекс RFC, decisionLog, Active Tasks + microtasks LW-M1–M8, Coverage checklist.
- **2026-04-06** — **`/microtasks`:** Phase 0–3, явные **depends** (M1→M2→M3→M4; M5 после M3; M6/M7 после M4; M8 после M3+M5), таблица P↔LW-M; Backlog: толстый screen, Maestro.
- **2026-04-06** — **`/step1`:** секция **Business Requirements** — шаг 0 (multiline title 80, цепочка модалок по дереву), контракт **Category Service** из [swagger.json](https://dev.satib.uz/serverApi/categories/docs/swagger.json) (`/tree`, `/version`, опционально `/categories/dictionary`); закрыт open «источник дерева»; добавлен **Q-BE4**.
- **2026-04-06** — **`/step2_scan`:** подсекция в **Scope & Impact** — переиспользование `categoriesApi`, Home RQ-паттерна, `AppTextField`, конфликт **draft (2 уровня) vs N-уровневое дерево**, точки правок CreateListing / reducer / тесты; опционально ETag.
- **2026-04-06** — **`/step3_data`:** секция **Data Contracts & Types** — граница **только шаг 0**; константы title **16/80**; `categoryPath` + `DRAFT_SET_CATEGORY_PATH`; мэппинг двух строк UI; RQ key; доменные хелперы; закрыт min-length в Q-BE4; шаги 1–6 вне scope (отдельные задачи).
- **2026-04-06** — **`/step4_edge`:** подсекции Edge — **каркас** vs **шаг 0 (LW-S0)**; строки **E1-S0**, **E12–E24**; race; **Acceptance A-S0-1…6**; расширены **Success criteria** и **Test plan** под LW-S0; уточнён **E3** под `categoryPath`.
- **2026-04-06** — **`/generate_rfc`:** секция **Implementation Plan (LW-S0)** — goal/non-goals, архитектурный снимок, таблица **O1–O12**, ссылки на Edge/DoD, **Open points**, **Definition of Done**, **Approval gate**; Document links → LW-S0; актуализация «Конфликты» в `/step2_scan`.
- **2026-04-05** — **`/sync_rfc`:** **Last synced**; **Document links** — канон **`satib/screens/CreateListing/`**, legacy `CreateListingScreen.tsx`; **contracts** → **—** (TBD в hub); **Microtasks** — уточнение: LW-M1–M8 закрыты в tasks, **LW-S0** в Backlog + § Implementation Plan; **Coverage checklist** дополнен проверкой путей.
- **2026-04-11** — **`/microtasks`:** в **`tasks.md`** § **Active Tasks** — блок **LW-S0** с фазами A–E и чекбоксами **`LW-S0-O1`…`O12`**; **Document links** обновлены; Backlog +1 (**Cosmos** fixture шага 0, `[discovered-by: microtasks]`).
