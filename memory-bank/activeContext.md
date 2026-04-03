# Active Context

**Updated:** 2026-04-04 (`/plan` profile-stack bundle)

## Current Focus

- **Активная задача:** `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` — RFC + **детальный план** (`/sync_rfc` + **`/plan` 2026-04-04**): `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`. Реализация: `memory-bank/tasks.md` → **Implementation plan** + M1–M11. Open Questions Q1–Q2 блокируют только M7–M11.
- Базовые RFC эпиков: `memory-bank/rfc/rfc-users-service-profile-stack-2026-03-26.md`; уведомления — `memory-bank/rfc/rfc-notifications-backend-integration-2026-03-25.md`, `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md` (EC-08).
- Последний архив: **`home-require-cycle-hygiene-2026-04-04`** → `memory-bank/archive/2026-04-04T1800-home-require-cycle-hygiene-2026-04-04/`.

## Next Steps

1. **`/build`** — M1–M6 можно сразу; M7–M11 после ответов Q1–Q2 в RFC (или зафиксировать ответы в чате и обновить RFC). Skill: `.cursor/skills/satib-notifications/SKILL.md` для B3.
2. Опционально: **`/change-cursor`** по `cursor-update-proposal-home-require-cycle-hygiene-2026-04-04.md` (отдельно от этой задачи).

## Notes

- **Auth transport (as-is):** в `satib` сейчас **только Bearer**; пункты про cookie-session в Backlog не тянуть до появления реального cookie-клиента.
- Handoff notification settings: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.
- Skill **memory-bank-feature-lifecycle** — см. `.cursor/skills/memory-bank-feature-lifecycle/SKILL.md` при следующем RFC/sync.
