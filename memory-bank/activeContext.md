# Active Context

**Updated:** 2026-04-06 (**/microtasks** `satib-chats-ux-sync-epic-2026-04-04`; предыдущий фокус — Crystal Phase E)

## Current Focus

- **Задача `details-existing-chat-preview-2026-04-06`:** ✅ **ARCHIVED** — `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (reflection / ADR / R&D / cursor proposal остаются в канонических путях `memory-bank/`).
- **Задача `crystal-phase-e-residual-2026-04-06`:** ✅ **закрыта** — **E-M0–E-M6** выполнены; волна **E9** (тесты + фикстуры) и строка RFC §Phase E обновлены (`/build` 2026-04-04).
- **Следующий фокус sprint:** взять следующий незакрытый пункт из `memory-bank/tasks.md` § **Active Tasks** или Backlog; недавно: **Jest EXPO_OS**; RNTL smoke **`useDetailsExistingChatForAd`** (`/build` 2026-04-06).
- **Архив (последний):** `details-existing-chat-preview-2026-04-06` → `memory-bank/archive/2026-04-06T1730-details-existing-chat-preview-2026-04-06/README.md` (ранее: reviews-hub `…1200-reviews-hub-2026-04-05/`).
- **Reviews:** эпик **закрыт** (build + reflect + archive); блокер «Мои оценки» — **бэкенд `GET /reviews/by-buyer`** (Backlog).

## Next Steps

1. **`/build`** / **`/plan`** — следующий приоритет из § **Active Tasks** (Crystal Phase E close-out завершён).
2. Опционально: **`/change-cursor`** по `cursor-update-proposal-details-existing-chat-preview-2026-04-06.md`, `cursor-update-proposal-reviews-hub-2026-04-05.md`, или profile bundle proposal.
3. Backlog по чат-превью: см. `tasks.md` § Backlog (`[discovered-by: reflect|archive]`).

## Notes

- **Чаты (`satib-chats-ux-sync-epic-2026-04-04`):** ✅ **v1 закрыт** — CH-M1–M14; **CH-M9** опционально (long-press + дизайн); **CH-M15** (MMKV) вне v1. Последний `/build`: CH-M14 (RNTL модалки поиска) + Crystal **E-M5** partial: все `satib/**/*.test.tsx` без произвольного hex/rgba по `rg`.
- **Продуктовый пакет `details-reviews-product-polish-2026-04-06`:** ✅ **DR-M1–M10**, **DR-M12**; эпик отмечен **[x]** в `tasks.md` (scope без опционального **DR-M11**). Иммутабельный снапшот эпика — по **`/reflect`** → **`/archive`** при необходимости; опционально **DR-M11** после QA по handoff похожих.
- **Reviews hub:** оркестрация вынесена в **`useReviewsHubFlow`** (**DR-M8**); блокер исходящей ленты — **`GET /reviews/by-buyer`** на бэкенде (Backlog).
- **Auth transport (as-is):** в `satib` сейчас **только Bearer**; пункты про cookie-session в Backlog не тянуть до появления реального cookie-клиента.
- Handoff notification settings: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.
- Skill **memory-bank-feature-lifecycle** — см. `.cursor/skills/memory-bank-feature-lifecycle/SKILL.md` при следующем RFC/sync.
