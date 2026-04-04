# RFC: Details i18n (Lingui) + Reviews orchestration + Similar listings on Details

**Task ID:** `details-reviews-product-polish-2026-04-06`  
**Date created:** 2026-04-06  
**Last synced:** 2026-04-06 (`/build` DR-M12: docs sync; эпик scope закрыт без DR-M11)  
**Status:** approved  
**Complexity:** Level 2  

**Document links**

- **task_id:** `details-reviews-product-polish-2026-04-06`
- **RFC file:** `memory-bank/rfc/rfc-details-reviews-product-polish-2026-04-06.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260406-listing-details-i18n-boundary-options.md` (**Accepted** — вариант **A**, copy из connected); `memory-bank/decisions/adr-20260406-reviews-hub-dual-list-infinite-overlay.md` (смежный Reviews); **`memory-bank/decisions/adr-20260406-details-chat-preview-react-query-sync.md`** (превью чата на Details + RQ sync — отдельный `task_id`, см. архив ниже)
- **R&D:** `memory-bank/creative/rnd-reviews-hub-2026-04-05.md` (контекст Reviews hub)
- **Backend / contracts:** **`memory-bank/backend-handoff-ads-details-similar-items-2026-04-06.md`** (`similarItems` в `GET /ads/:id`); при fallback — `categoryId` / `GET …/similar` (**DR-M11**); `GET /reviews/by-buyer` — **вне scope** (отдельный backlog)
- **Feature hub:** `memory-bank/features/details-reviews-product-polish-2026-04-06/README.md`
- **Product brief:** —
- **Impact map:** § Scope & Impact; детальный intake — `memory-bank/tasks.md` § Backlog (тот же `task_id`); исполнение — § Active Tasks (**DR-M1…DR-M12**)
- **Test matrix:** § Edge Cases & Acceptance; `Details.*.test`, `Reviews.*.test`, integration fixtures
- **Runbook:** —
- **Engineering changelog:** `memory-bank/decisionLog.md`, `memory-bank/progress.md`
- **PR / commits:** —
- **Archive (when done):** `memory-bank/archive/<timestamp>-details-reviews-product-polish-2026-04-06/`
- **Смежный архив (ask / chat preview, другой task_id):** `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (`details-existing-chat-preview-2026-04-06`)

**Non-goals:** не менять контракт `GET /reviews/by-buyer` (отдельный backlog); не смешивать с закрытием Crystal Phase E без явного приоритета.

---

## Summary

Единый эпик для трёх связанных направлений:

1. **Локализация экрана объявления (Details)** и связанных организмов `ListingDetailsContent` через Lingui, с выравниванием под Triple Split / playbook.
2. **Рефакторинг Reviews hub:** вынести оркестрацию (~616 LOC в `Reviews.connected.tsx`) в именованные хуки по образцу Home (`useHomeBackendViewModel` + тонкий connected).
3. **Похожие объявления на Details:** опереться на `AdDetailsResponseDto.similarItems`; при необходимости — контракт с бэкендом и/или клиентский fallback с отдельным query и ключами кэша.

Исходные шаги intake: **step1** (business-намерение пользователя), **step2_scan**, **step3_data**, **step4_edge** — сведены в этот документ; детальный чеклист импакта остаётся в `memory-bank/tasks.md` § Backlog у того же `task_id`. **Микротаски D1–D7** — в `memory-bank/tasks.md` § Active Tasks.

---

## User Flows & Diagrams

Текстовые флоу (отдельная диаграмма в репо на эту фазу не обязательна):

1. **Details:** пользователь открывает карточку → видит локализованный chrome (кнопки, секции, модалки) → избранное / чат / карта / жалоба — сообщения на активной локали.
2. **Reviews:** переключение вкладок / модалки действий — поведение эквивалентно текущему; оркестрация в именованном хуке.
3. **Похожие:** при данных — тап по карточке → `push` Details; при пустоте — empty state с локализованным copy.

При усложнении fallback «похожие» — опционально sequence в `memory-bank/flows/` (отдельный шаг).

---

## Business Requirements

- Пользователь видит **строки интерфейса Details** на выбранной локали (ru/en), без «немых» пустых полей там, где ожидается подпись.
- Экран **Отзывы** остаётся функционально эквивалентным; код проще сопровождать и тестировать за счёт **явной оркестрации**.
- Блок **«Похожие объявления»** либо заполняется данными с сервера, либо имеет **прозрачно описанный** fallback и пустое состояние без обмана.

---

## Non-goals

- Редизайн визуальной сетки Details / Reviews.
- Реализация **backend** для `GET /reviews/by-buyer` (отдельный high backlog).
- Полный перевод доменного контента объявления (заголовок, описание от продавца) — только **UI chrome** и системные сообщения.

---

## Scope & Impact Analysis

### Details + Lingui

| Область | Пути |
|--------|------|
| Connected / screen | `satib/screens/Details/Details.connected.tsx`, `Details.screen.tsx`, `Details.types.ts` |
| Хуки | `satib/screens/Details/hooks/useDetailsListingHandlers.ts`, `useDetailsAskSellerFlow.ts`, `useDetailsScreenData.ts`, `useDetailsReportComplaintFlow.ts` |
| Utils | `satib/screens/Details/utils/listingReportComplaint.ts`, `mergeListingSellerWithUserProfile.ts` |
| Организмы | `satib/components/Organisms/ListingDetailsContent/**` (в т.ч. `components/*`, `utils/formatListingMeta.ts`) |
| Локали | `satib/locales/*` — extract/compile |

### Reviews

| Область | Пути |
|--------|------|
| Основной рефактор | `satib/screens/Reviews/Reviews.connected.tsx` → новый `hooks/useReviewsHubFlow.ts` (имя может быть уточнено) |
| Существующие модули | `data/useReviewsInfiniteQueries.ts`, `hooks/buildReviewsOverlayMode.ts`, `utils/*` |
| Тесты / фикстуры | `Reviews.connected.test.tsx`, `Reviews.integration.fixture.tsx` |

### Похожие объявления

| Область | Пути |
|--------|------|
| API / типы | `satib/api/ads/ads.types.ts` (`similarItems`, при расширении — `categoryId`) |
| Маппинг | `satib/screens/Details/utils/toDetailsViewModel.ts`, `satib/api/ads/adsApi.ts` (`mergeAdDetailsResponse`) |
| UI | `ListingDetailsSimilarSection.tsx` |

### Конфликты

- Ветки с недавним UX Details и **Crystal Phase E** (hex в fixtures) — не смешивать без нужды в одном PR.

---

## Data Contracts & Types

### Lingui

- Каталоги: стандартный pipeline **Lingui** в `satib`.
- **Канон (ADR Accepted):** UI chrome `ListingDetailsContent` — тип **`ListingDetailsUiCopy`** (или сегменты по секциям) собирается в `Details.connected`, передаётся в `DetailsView` → `ListingDetailsContent` (**не** `useLingui` внутри секций для chrome).
- **Отклонённый вариант:** `useLingui()` внутри организмов этого дерева для chrome — см. ADR; исключения только вне `ListingDetailsContent`, если уже есть локальный паттерн.
- Причины жалобы: в domain хранить **`id`**; **`label`** для UI — из connected через `t` по `id` / `labelKey`.
- `formatListingMeta`: расширить зависимостью от локали (`i18n` или параметр), если уходим от жёстко русских шаблонов.

### Reviews orchestrator

- **Query keys (не менять):**  
  `['reviews','bySeller', sellerId, 'paged']`, `['reviews','byBuyer', buyerId, 'paged']`; инвалидация `['reviews']` после мутаций.
- **useReviewsHubFlow (черновик контракта):** входы — `meId`, params роута `Reviews`, режим seller/my, таб, `setMyTab`, `i18n`, `queryClient`, `navigation`; выходы — пропсы/колбэки для `ReviewsView`, модалки, мутации. Опционально **`useReviewsNavigationHandlers`**.

### Similar listings

- **Источник:** `AdDetailsResponseDto.similarItems: AdDetailsSimilarItemDto[]` совместим с `SimilarListingModel` при прямом пробросе из `toDetailsViewModel`.
- **Пробел:** в DTO **нет** `categoryId` — клиентский `getAds({ categoryId })` невозможен без расширения OpenAPI.
- **Fallback (выбор при реализации):**  
  - **(a)** только бэкенд наполняет `similarItems`;  
  - **(b)** опциональный `categoryId` в ответе деталей + `useQuery` + адаптер `AdListItemDto` → `SimilarListingModel`;  
  - **(c)** `GET /ads/:id/similar` в handoff.  
- **Кэш вторичного запроса:** например `['ads','similar', itemId]`; `enabled` после успеха деталей и при пустом `similarItems` (когда fallback согласован).

---

## Edge Cases & Acceptance Criteria

- Lingui: нет краша при отсутствии `en`; новые msgid с непустым `en`; смена локали обновляет UI; a11y-лейблы на активной локали; тело ошибки API — plain text.
- Reviews: двойной submit заблокирован `isPending`; смена вкладки не смешивает `selectedReviewId`; нет `setState` после unmount; исходящая лента при недоступном `by-buyer` — без краша.
- Похожие: пустой список — empty copy; при fallback — исключить текущий `id`, устойчивый `keyExtractor`, race при смене `itemId` (queryKey + `enabled`).
- Логи новых запросов — с `redactFields`, без текста отзывов/жалоб в info.

**Definition of Done (эпик):**

- [x] Details: нет критичных русских литералов в production-путях без `t`/`Trans` (кроме исключений в ADR) — **DR-M2–M7**.
- [x] `pnpm extract` + `compile` зелёные; новые id по зоне `screens/Details/` с заполненным `en` (**DR-M7**); глобальный долг `en` вне Details — отдельный tech-debt.
- [x] Reviews: тонкий connected; оркестрация в именованном хуке; тесты зелёные.
- [x] Похожие: задокументирован контракт + handoff и чеклист верификации (**DR-M10**); подтверждение наполнения на стейдже — вне репо; fallback — только после решения (**DR-M11**).
- [ ] Нет утечек состояния после ухода с экрана (Reviews модалки).

---

## Execution Plan (Microtasks)

| ID | Scope | Описание | DoD | Status |
|----|--------|----------|-----|--------|
| **D1** | decision | Зафиксировать **Lingui strategy** для `ListingDetailsContent`: copy-props vs `useLingui` в организмах; обновить ADR до Accepted. | ADR + RFC согласованы | [x] |
| **D2** | mobile | Lingui: `Details.connected` + хуки Details (Alert, модалки, overlay copy). | extract/compile, тесты по затронутым connected | [x] |
| **D3** | mobile | Lingui: `Details.screen` + пропсы в `ListingDetailsContent` **или** проход по организмам по стратегии D1. | Нет голого RU в целевых файлах | [x] |
| **D4** | mobile | `listingReportComplaint` + `ReviewReportModal`: labels по `id` из connected; при необходимости `formatListingMeta` + locale. | RNTL/ручная проверка жалобы | [x] |
| **D5** | mobile | `useReviewsHubFlow` (+ опц. `useReviewsNavigationHandlers`); урезать `Reviews.connected`. | `Reviews.connected.test` + integration fixture green | [x] |
| **D6** | data / backend | Похожие: проверить прод/стейдж ответ `getAdDetails`; при пустом — handoff или DTO `categoryId` / новый endpoint; клиентский query при согласовании. | Handoff **`backend-handoff-ads-details-similar-items-2026-04-06.md`** + чеклист QA (**DR-M10**); клиентский fallback — **DR-M11** при согласовании | [x] |
| **D7** | docs | Обновить `memory-bank/progress.md` / `activeContext` после merge крупной части; при закрытии — `/archive` снапшот. | Согласовано с фактом кода (**DR-M12**) | [x] |

**Атомарный чеклист:** **DR-M1…DR-M12** (фазы, scope, depends, DoD) — `memory-bank/tasks.md` § **Active Tasks** → этот `task_id` (`/microtasks` 2026-04-06). Маппинг: D1→DR-M1; D2–D4→DR-M2–M7; D5→DR-M8–M9; D6→DR-M10–M11; D7→DR-M12.

Порядок рекомендуемый: **D1 → D2+D3+D4** (Details i18n) параллельно планированию **D6** с бэком; **D5** можно начинать после D1 или параллельно D2 при разных ветках; **D7** в конце.

---

## Architecture Decisions

- **Граница Lingui в `ListingDetailsContent`:** **вариант A (Accepted)** — см. `memory-bank/decisions/adr-20260406-listing-details-i18n-boundary-options.md`; copy из `Details.connected`, сгруппированный проп (реализация — **DR-M5**).
- **Reviews hub (dual list, overlay):** `memory-bank/decisions/adr-20260406-reviews-hub-dual-list-infinite-overlay.md`.
- **Playbook:** `.cursor/skills/satib-home-screen-playbook/SKILL.md` (тонкий connected, навигационные хендлеры).

## R&D References

- `memory-bank/creative/rnd-reviews-hub-2026-04-05.md` (контекст Reviews hub).
- `memory-bank/decisions/adr-20260406-reviews-hub-dual-list-infinite-overlay.md`.

---

## Open Questions

1. ~~Бэкенд гарантирует непустой `similarItems`…~~ **Резолюция (DR-M10, 2026-04-06):** клиент не требует непустого массива; наполнение и выбор **(a)/(b)/(c)** — после ручной проверки API (чеклист в **`memory-bank/backend-handoff-ads-details-similar-items-2026-04-06.md`**). **DR-M11** не стартовать без решения бэкенд/продукт.
2. ~~Lingui в организмах vs copy~~ **Закрыто (/build DR-M1, 2026-04-06):** принят **вариант A** — сгруппированный **copy** из `Details.connected` → `ListingDetailsContent`; организмы без `useLingui` для chrome.

---

## Coverage Checklist

- [x] step1_business → § Business Requirements
- [x] step2_scan → § Scope & Impact + `tasks.md` Backlog
- [x] step3_data → § Data Contracts
- [x] step4_edge → § Edge Cases & Acceptance
- [x] Document links (шапка) заполнены
- [x] ADR с вариантами i18n — `adr-20260406-listing-details-i18n-boundary-options.md`
- [x] Финальный выбор A/B — **DR-M1** → ADR **Accepted** (вариант A)
- [x] Микротаски вынесены в `memory-bank/tasks.md` § Active Tasks (**DR-M1…DR-M12**, маппинг к D1–D7)

---

*Следующие команды:* **`/reflect`** → **`/archive`** (снапшот эпика); опционально **`/build` DR-M11** после решения по fallback похожих.
