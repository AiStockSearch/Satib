# Active Context

**Updated:** 2026-04-05 (`/build` **`react-cosmos-coverage-max-2026-04-06`** — **CC-W1.1–W1.4** ✅ волна 1)

## Current Focus

- **Активная задача:** **`react-cosmos-coverage-max-2026-04-06`** — **волна 1 закрыта** (**CC-W1.1–W1.4** ✅): **10** колокированных фикстур + `satib/cosmos/cc-w1-wave1.fixture.test.tsx`; hub **102** / **70**; эпик открыт до **CC-Z.1–Z.2** и волн **2+**. Следующий шаг: **`/build` CC-W2.1** (или **`/microtasks`** для блока W2) либо ручной Cosmos на W1-фикстурах перед merge.
- **Закрыто ранее (`/microtasks` 2026-04-06):** (1) ✅ **`satib-quality-gates-2026-04-06`** — **QG-M1–M8**. (2) ✅ **`satib-screens-cosmos-crystal-followup-2026-04-06`** — **SC-M1–M10**.
- **Follow-up чатов (2026-04-05 reflect):** ADR `adr-20260405-chat-dialog-keyboard-read-receipts.md` — композер/KAV + read-all входящих; Backlog: bulk read на бэкенде, **403 на `GET /users/:id`** для CH-M8.
- **Задача `details-existing-chat-preview-2026-04-06`:** ✅ **ARCHIVED** — `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (reflection / ADR / R&D / cursor proposal остаются в канонических путях `memory-bank/`).
- **Задача `crystal-phase-e-residual-2026-04-06`:** ✅ **закрыта** — **E-M0–E-M6** выполнены; волна **E9** (тесты + фикстуры) и строка RFC §Phase E обновлены (`/build` 2026-04-04).
- **Следующий фокус sprint:** исполнение **CC-M0.x** эпика Cosmos max coverage; параллельно — приоритеты из § **Backlog** (чаты, QG residual и т.д.) по продукту.
- **Верификация:** `/build` 2026-04-06 — полный **`pnpm exec tsc --noEmit`** + **`pnpm test`** в `satib/` (**932** test) зелёный после SC-M8–M10; **2026-04-05** — повторный полный прогон (**932** test) зелёный.
- **Архив (последний):** `details-existing-chat-preview-2026-04-06` → `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (ранее: reviews-hub `…1200-reviews-hub-2026-04-05/`).
- **Reviews:** эпик **закрыт** (build + reflect + archive); блокер «Мои оценки» — **бэкенд `GET /reviews/by-buyer`** (Backlog).

## Next Steps

1. **`/build`** — **CC-W2.x** эпика **`react-cosmos-coverage-max-2026-04-06`** (следующая волна из hub) **или** ручной **`pnpm cosmos`** на фикстурах W1.
2. Опционально: **`/change-cursor`** по `cursor-update-proposal-details-existing-chat-preview-2026-04-06.md`, `cursor-update-proposal-reviews-hub-2026-04-05.md`, или profile bundle proposal.
3. Backlog по чат-превью: см. `tasks.md` § Backlog (`[discovered-by: reflect|archive]`).

## Notes

- **Чаты (`satib-chats-ux-sync-epic-2026-04-04`):** ✅ **v1 закрыт** — CH-M1–M14; **CH-M9** опционально (long-press + дизайн); **CH-M15** (MMKV) вне v1. Последний `/build`: CH-M14 (RNTL модалки поиска) + Crystal **E-M5** partial: все `satib/**/*.test.tsx` без произвольного hex/rgba по `rg`.
- **Продуктовый пакет `details-reviews-product-polish-2026-04-06`:** ✅ **DR-M1–M10**, **DR-M12**; эпик отмечен **[x]** в `tasks.md` (scope без опционального **DR-M11**). Иммутабельный снапшот эпика — по **`/reflect`** → **`/archive`** при необходимости; опционально **DR-M11** после QA по handoff похожих.
- **Reviews hub:** оркестрация вынесена в **`useReviewsHubFlow`** (**DR-M8**); блокер исходящей ленты — **`GET /reviews/by-buyer`** на бэкенде (Backlog).
- **Auth transport (as-is):** в `satib` сейчас **только Bearer**; пункты про cookie-session в Backlog не тянуть до появления реального cookie-клиента.
- Handoff notification settings: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.
- Skill **memory-bank-feature-lifecycle** — см. `.cursor/skills/memory-bank-feature-lifecycle/SKILL.md` при следующем RFC/sync.
