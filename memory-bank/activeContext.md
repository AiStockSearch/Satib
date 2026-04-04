# Active Context

**Updated:** 2026-04-04 (**VAN** intake `satib-chats-ux-sync-epic-2026-04-04`; предыдущий фокус — archive Details chat preview 2026-04-06)

## Current Focus

- **Задача `details-existing-chat-preview-2026-04-06`:** ✅ **ARCHIVED** — `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (reflection / ADR / R&D / cursor proposal остаются в канонических путях `memory-bank/`).
- **Активная задача (sprint):** **`crystal-phase-e-residual-2026-04-06`** — закрытие **Crystal Phase E**, микротаски **E-M0–E-M6** в `memory-bank/tasks.md` § Active Tasks; SoT RFC `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` §Phase E.
- **/build 2026-04-06:** ✅ **E-M0**, ✅ **E-M1** (prod), ✅ **E-M2** (prod screens N/S/P), ✅ **E-M3** (prod `satib/screens` + Organisms без test/fixture), ✅ **E-M4**; дальше **E-M5** (fixtures/tests hex) → **E-M6** (RFC-таблица + progress).
- **Архив (последний):** `details-existing-chat-preview-2026-04-06` → `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (ранее: reviews-hub `…1200-reviews-hub-2026-04-05/`).
- **Reviews:** эпик **закрыт** (build + reflect + archive); блокер «Мои оценки» — **бэкенд `GET /reviews/by-buyer`** (Backlog).

## Next Steps

1. **`/build`** по чеклисту **Crystal Phase E** — **E-M5** → **E-M6** (или первый незакрытый M).
2. Опционально: **`/change-cursor`** по `cursor-update-proposal-details-existing-chat-preview-2026-04-06.md`, `cursor-update-proposal-reviews-hub-2026-04-05.md`, или profile bundle proposal.
3. Backlog по чат-превью: см. `tasks.md` § Backlog (`[discovered-by: reflect|archive]`).

## Notes

- **Чаты (`satib-chats-ux-sync-epic-2026-04-04`):** ✅ **`/sync_rfc` 2026-04-04** — RFC **approved for implementation**, hub + ADR `adr-20260404-satib-chats-client-badges-rq-archive-semantics.md` + handoff + R&D. Дальше **`/microtasks`** → **`/build`** (старт **CH-M1–M2**).
- **Продуктовый пакет `details-reviews-product-polish-2026-04-06`:** ✅ **DR-M1–M10**, **DR-M12**; эпик отмечен **[x]** в `tasks.md` (scope без опционального **DR-M11**). Иммутабельный снапшот эпика — по **`/reflect`** → **`/archive`** при необходимости; опционально **DR-M11** после QA по handoff похожих.
- **Reviews hub:** оркестрация вынесена в **`useReviewsHubFlow`** (**DR-M8**); блокер исходящей ленты — **`GET /reviews/by-buyer`** на бэкенде (Backlog).
- **Auth transport (as-is):** в `satib` сейчас **только Bearer**; пункты про cookie-session в Backlog не тянуть до появления реального cookie-клиента.
- Handoff notification settings: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.
- Skill **memory-bank-feature-lifecycle** — см. `.cursor/skills/memory-bank-feature-lifecycle/SKILL.md` при следующем RFC/sync.
