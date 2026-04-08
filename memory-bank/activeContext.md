# Active Context

**Updated:** 2026-04-08 (**`/build`** — эпик **LAS** закрыт по коду: persist + media + **retryFailed** DRY; дальше **`/reflect`** → **`/archive`**)

## Current Focus

- Текущий приоритет: **`create-listing-preview-details-2026-04-07`** — Step7 предпросмотр объявления **в стиле `Details`** на базе `ListingDetailsContent`, собранный из `ListingWizardDraft + schema` и проверенный через React Cosmos; RFC: `memory-bank/rfc/rfc-create-listing-preview-details.md`.
- Следующий приоритет: **`listing-wizard-create-listing-structure-batch-upload-2026-04-06`** — Phase **C** закрыта (**LW-CL-C1/C2** — **[x]** 2026-04-08); при необходимости — закрытие родительского Approve-эпика или **§ Backlog** по LW-CL.
- **`listing-ad-submit-pipeline-unification-2026-04-08`** — **`/build` 2026-04-08:** **`listingAdSubmit/`** — **`runListingAdMediaPhases`**, **`runListingAdPersistPhase`**, **`computeRetryPublishMerge`**; **`usePublishListing`** — оркестратор + инъекции для тестов; **LAS-A1…D1** + retry DRY — **[x]**; родительский таск в **`tasks.md`** — **[x]**. Дальше: **`/reflect`** → **`/archive`**.
- **`my-ads-republish-prefill-2026-04-08`** — **`/build` завершён** (MA-RP-M1…M8, M2b): republish → Step7, **`republishListItem`**, **`PATCH`** через **`adsApi.updateAd`**, CTA «Опубликовать повторно», тесты + **`lingui extract`/`compile`**. **RFC** `memory-bank/rfc/rfc-my-ads-republish-prefill-2026-04-08.md` · **hub** `memory-bank/features/my-ads-republish-prefill-2026-04-08/README.md` · **contracts** `memory-bank/features/my-ads-republish-prefill-2026-04-08/contracts.md` · микротаски **MA-RP** в `memory-bank/tasks.md` — отмечены **[x]**. Дальше: **`/reflect`** → **`/archive`** (follow-up из RFC: fallback **`getAdDetails`**, PATCH + новые фото — Backlog).

- **Archive (2026-04-06):** **`listing-wizard-media-step-2026-04-06`** — archived ✅  
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-media-step-2026-04-06.md`
  - **Reflection:** `memory-bank/reflection/reflection-listing-wizard-media-step-2026-04-06.md`
  - **ADR:** `memory-bank/decisions/adr-20260406-listing-wizard-media-step3-local-media.md`
  - **R&D:** `memory-bank/creative/rnd-listing-wizard-media-picker-video-compress-2026-04-06.md`
  - **Archive:** `memory-bank/archive/2026-04-06T2359-listing-wizard-media-step-2026-04-06/README.md`

- **Done (2026-04-06):** **`listing-wizard-description-step-2026-04-06`** — Step 4 «Описание» ✅  
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-description-step-2026-04-06.md`
  - **Archive:** `memory-bank/archive/2026-04-06T1559-listing-wizard-description-step-2026-04-06/`

- **Archive (2026-04-06):** **`listing-wizard-characteristics-2026-04-06`** — archived ✅  
  - **RFC:** `memory-bank/rfc/rfc-listing-wizard-characteristics-2026-04-06.md`
  - **Reflection:** `memory-bank/reflection/reflection-listing-wizard-characteristics-2026-04-06.md`
  - **ADR:** `memory-bank/decisions/adr-20260406-satib-listing-wizard-characteristics-dynamic-schema.md`
  - **R&D:** `memory-bank/creative/rnd-listing-wizard-characteristics-dynamic-schema-2026-04-06.md`
  - **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-listing-wizard-characteristics-2026-04-06.md`
  - **Archive:** `memory-bank/archive/2026-04-06T2100-listing-wizard-characteristics-2026-04-06/`
- **Закрыто (`/build` 2026-04-05/06):** **`listing-wizard-address-map-2026-04-05`** — **LW-ADDR-A1…E3** (порт/мок/валидация, UI шага 1, карта, хук поиска/гео, guards + RNTL, Lingui extract/compile); RFC **`memory-bank/rfc/rfc-listing-wizard-address-map-2026-04-05.md`**, hub **`memory-bank/features/listing-wizard-address-map-2026-04-05/README.md`**. **Cosmos + RNTL шага 1:** **`ListingWizardStep1.fixture`**, **`ListingWizardStep1.test`**, **`ListingWizardStep1Map.test`**, **`useListingWizardStep1.test`** (`/build` 2026-04-05). **Дальше:** опционально **`/reflect`** → **`/archive`**; follow-up: production **`AddressSearchPort`** (Backlog).
- **VAN 2026-04-05 (ранее):** унификация **трёх модалок категорий** мастера с **`SearchableListModal`** — в `tasks.md` § **Backlog** (`[discovered-by: van 2026-04-05]`). **Следующий шаг:** **`/plan`** → **`/build`**, если scope остаётся узким.
- **`listing-wizard-2026-04-05` — шаг 0:** **`/generate_rfc`** ✅ + **`/sync_rfc`** ✅ + **`/microtasks`** ✅ — в `tasks.md` § **Active Tasks** чеклист **`LW-S0-O1`…`O12`** (зеркало RFC **O1–O12**). **Дальше:** аппрув **Approval gate** → **`/build`** по фазам A→E.
- **Закрыто (`/build` 2026-04-06):** **`listing-wizard-2026-04-05`** — LW-M1–M8 + **`lingui extract`/`compile`**, англ. переводы шагов мастера в `satib/locales/en.po`; эпик перенесён в `memory-bank/tasks.md` § **Reflect complete (2026-04-06)**. Дальше: опционально **`/reflect`** → **`/archive`**; Post-v1 — RFC P9 (contracts + submit).
- **RFC / PLAN:** `my-ads-screen-followup-2026-04-05` — `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md`; hub `memory-bank/features/my-ads-screen-followup-2026-04-05/README.md`; **`contracts.md`** — добавлен **As-is client behavior** (`/build` 2026-04-06), Q1–Q11 в таблицах всё ещё TBD. **`/microtasks` 2026-04-06:** **MA-FU-M0** ✅, **MA-FU-M7.0–M7.9** ✅; **MA-FU-M1** не закрыт; фазы B–D — после ответов бэка/продукта.
- **Интеграционная поставка `satib/`:** ✅ **ARCHIVED** — `memory-bank/archive/2026-04-06T1830-satib-integrated-ship-2026-04-06/README.md`; далее: merge/rebase ветки + полный **`tsc` + `pnpm test`** в `satib/`, пункты Backlog (`openapi` scripts, CI gate, опц. эвристика коммитов).
- **Эпик Cosmos max coverage (v1):** ✅ **закрыт** — **`react-cosmos-coverage-max-2026-04-06`**: hub **132** / **40** defer; **reflection + ADR + R&D + cursor proposal** — см. `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md` и **Document links** в RFC. **W5+** — по продуктовому приоритету.
- **Закрыто ранее (`/microtasks` 2026-04-06):** (1) ✅ **`satib-quality-gates-2026-04-06`** — **QG-M1–M8**. (2) ✅ **`satib-screens-cosmos-crystal-followup-2026-04-06`** — **SC-M1–M10**.
- **Follow-up чатов (2026-04-05 reflect):** ADR `adr-20260405-chat-dialog-keyboard-read-receipts.md` — композер/KAV + read-all входящих; Backlog: bulk read на бэкенде, **403 на `GET /users/:id`** для CH-M8.
- **Задача `details-existing-chat-preview-2026-04-06`:** ✅ **ARCHIVED** — `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (reflection / ADR / R&D / cursor proposal остаются в канонических путях `memory-bank/`).
- **Задача `crystal-phase-e-residual-2026-04-06`:** ✅ **закрыта** — **E-M0–E-M6** выполнены; волна **E9** (тесты + фикстуры) и строка RFC §Phase E обновлены (`/build` 2026-04-04).
- **Следующий фокус sprint:** приоритеты из § **Backlog** (чаты **CH-M9***, reviews backend, QG residual и т.д.).
- **Верификация:** `/build` 2026-04-06 — полный **`pnpm exec tsc --noEmit`** + **`pnpm test`** в `satib/` (**932** test) зелёный после SC-M8–M10; **2026-04-05** — повторный полный прогон (**932** test) зелёный.
- **Архив (последний):** `details-existing-chat-preview-2026-04-06` → `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (ранее: reviews-hub `…1200-reviews-hub-2026-04-05/`).
- **Reviews:** эпик **закрыт** (build + reflect + archive); блокер «Мои оценки» — **бэкенд `GET /reviews/by-buyer`** (Backlog).

## Next Steps

1. **`/van` / `/build`** — следующий приоритет из § **Active Tasks** / **Backlog** (**CH-M9**, **DR-M11**, **CC-W5+**, документация `openapi` scripts и т.д.).
2. После merge/rebase ветки `feature/bearer-auth` (или эквивалента): полный **`pnpm exec tsc --noEmit`** + **`pnpm test`** в `satib/`.
3. Опционально: **`/change-cursor`** по `cursor-update-proposal-satib-integrated-ship-2026-04-06.md`, `cursor-update-proposal-react-cosmos-coverage-max-2026-04-06.md`, и др.
3. Backlog по чат-превью: см. `tasks.md` § Backlog (`[discovered-by: reflect|archive]`).

## Notes

- **Чаты (`satib-chats-ux-sync-epic-2026-04-04`):** ✅ **v1 закрыт** — CH-M1–M14; **CH-M9** опционально (long-press + дизайн); **CH-M15** (MMKV) вне v1. Последний `/build`: CH-M14 (RNTL модалки поиска) + Crystal **E-M5** partial: все `satib/**/*.test.tsx` без произвольного hex/rgba по `rg`.
- **Продуктовый пакет `details-reviews-product-polish-2026-04-06`:** ✅ **DR-M1–M10**, **DR-M12**; эпик отмечен **[x]** в `tasks.md` (scope без опционального **DR-M11**). Иммутабельный снапшот эпика — по **`/reflect`** → **`/archive`** при необходимости; опционально **DR-M11** после QA по handoff похожих.
- **Reviews hub:** оркестрация вынесена в **`useReviewsHubFlow`** (**DR-M8**); блокер исходящей ленты — **`GET /reviews/by-buyer`** на бэкенде (Backlog).
- **Auth transport (as-is):** в `satib` сейчас **только Bearer**; пункты про cookie-session в Backlog не тянуть до появления реального cookie-клиента.
- Handoff notification settings: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.
- Skill **memory-bank-feature-lifecycle** — см. `.cursor/skills/memory-bank-feature-lifecycle/SKILL.md` при следующем RFC/sync.
- **Create Listing / шаг 2 (характеристики, 2026-04-06):** строки списка — **`FilterSelectField`** (как категории на шаге 0), не `ModalOptionRow`; **`FilterSelectField`** поддерживает **`disabled`** + состояния opacity; у лейбла добавлен **`marginBottom`**; **`ListingWizardStep2.styles`** — `rowWrap` упрощён (без отдельной «карточки» фона, только отступ снизу). Текстовый ввод по полям — через **`ActionModalTextInputSheet`**.
