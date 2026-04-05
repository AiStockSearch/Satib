# Active Context

**Updated:** 2026-04-05 (**`/van`** — backlog: **LW шаг 1 — Яндекс.Карта + адрес**)

## Current Focus

- **RFC шаг 1 мастера (адрес):** **`memory-bank/rfc/rfc-listing-wizard-address-map-2026-04-05.md`** — **`/sync_rfc`** ✅ (**Last synced** 2026-04-05); hub **`memory-bank/features/listing-wizard-address-map-2026-04-05/README.md`**; микротаски **LW-ADDR-A…E** в **`tasks.md`** § Backlog. **Следующий шаг:** **`/build`** (A→E); опционально **`/microtasks`** для дробления пунктов.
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
