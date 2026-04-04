# Active Context

**Updated:** 2026-04-06 (**/reflect** `details-existing-chat-preview-2026-04-06`)

## Current Focus

- **Завершена рефлексия:** **`details-existing-chat-preview-2026-04-06`** — артефакты в `reflection/`, `decisions/adr-20260406-details-chat-preview-react-query-sync.md`, `creative/rnd-details-chat-preview-invalidation-2026-04-06.md`, cursor proposal; следующий шаг по задаче: **`/archive`**.
- **Активная задача (sprint):** **`crystal-phase-e-residual-2026-04-06`** — закрытие **Crystal Phase E**, микротаски **E-M0–E-M6** в `memory-bank/tasks.md` § Active Tasks; SoT RFC `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` §Phase E.
- **/build 2026-04-06:** ✅ **E-M0**, ✅ **E-M1** (prod), ✅ **E-M2** (prod screens N/S/P), ✅ **E-M3** (prod `satib/screens` + Organisms без test/fixture), ✅ **E-M4**; дальше **E-M5** (fixtures/tests hex) → **E-M6** (RFC-таблица + progress).
- **Архив (последний):** `reviews-hub-2026-04-05` → `memory-bank/archive/2026-04-06T1200-reviews-hub-2026-04-05/README.md` (также: profile bundle `…2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/`).
- **Reviews:** эпик **закрыт** (build + reflect + archive); блокер «Мои оценки» — **бэкенд `GET /reviews/by-buyer`** (Backlog).

## Next Steps

1. **`/archive`** для **`details-existing-chat-preview-2026-04-06`** (снапшот memory-bank + ссылка на коммиты в ветке).
2. **`/build`** по чеклисту **E-M0 → E-M6** (или выбрать первый незакрытый M).
3. Опционально: **`/change-cursor`** по `cursor-update-proposal-details-existing-chat-preview-2026-04-06.md`, `cursor-update-proposal-reviews-hub-2026-04-05.md`, или profile bundle proposal.

## Notes

- **Продуктовый пакет `details-reviews-product-polish-2026-04-06`:** ✅ **DR-M1–M10**, **DR-M12**; эпик отмечен **[x]** в `tasks.md` (scope без опционального **DR-M11**). **Следующий шаг:** **`/reflect`** → **`/archive`** для снапшота; опционально **DR-M11** после QA по handoff похожих.
- **Reviews hub:** оркестрация вынесена в **`useReviewsHubFlow`** (**DR-M8**); блокер исходящей ленты — **`GET /reviews/by-buyer`** на бэкенде (Backlog).
- **Auth transport (as-is):** в `satib` сейчас **только Bearer**; пункты про cookie-session в Backlog не тянуть до появления реального cookie-клиента.
- Handoff notification settings: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.
- Skill **memory-bank-feature-lifecycle** — см. `.cursor/skills/memory-bank-feature-lifecycle/SKILL.md` при следующем RFC/sync.
