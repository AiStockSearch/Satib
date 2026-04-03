# Active Context

**Updated:** 2026-04-06 (`/microtasks` → **DR-M1…DR-M12** для `details-reviews-product-polish-2026-04-06`)

## Current Focus

- **Активная задача (sprint):** **`crystal-phase-e-residual-2026-04-06`** — закрытие **Crystal Phase E** (остаточный hex), микротаски **E-M0–E-M6** в `memory-bank/tasks.md` § Active Tasks; SoT RFC `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md` §Phase E.
- **/build 2026-04-06:** ✅ **E-M0**, ✅ **E-M4**, ✅ **E-M1** (production paths Details/Listing/Sort/Home header/Recommendations grid / ActivePromotions border); дальше **E-M5** (fixtures/tests) → **E-M2/E-M3** хвосты → **E-M6**.
- **Архив (последний):** `reviews-hub-2026-04-05` → `memory-bank/archive/2026-04-06T1200-reviews-hub-2026-04-05/README.md` (также: profile bundle `…2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/`).
- **Reviews:** эпик **закрыт** (build + reflect + archive); блокер «Мои оценки» — **бэкенд `GET /reviews/by-buyer`** (Backlog).

## Next Steps

1. **`/build`** по чеклисту **E-M0 → E-M6** (или выбрать первый незакрытый M).
2. Опционально: **`/van`** — другая задача, если Crystal E не приоритет.
3. Опционально: **`/change-cursor`** по `cursor-update-proposal-reviews-hub-2026-04-05.md` или `cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`.

## Notes

- **Продуктовый пакет (подтверждено пользователем 2026-04-06):** Lingui на **Details** + **оркестрация Reviews** + **похожие объявления** — **RFC:** `memory-bank/rfc/rfc-details-reviews-product-polish-2026-04-06.md` (synced, **approved**), **ADR i18n A/B:** `memory-bank/decisions/adr-20260406-listing-details-i18n-boundary-options.md`, **hub:** `memory-bank/features/details-reviews-product-polish-2026-04-06/README.md`; **исполнение:** `memory-bank/tasks.md` § **Active Tasks** — **DR-M1…DR-M12** (маппинг к RFC **D1–D7**); детальный intake — § Backlog.
- **VAN 2026-04-04 (Reviews vs `satib-home-screen-playbook`, сравнение с `Details`):** см. ответ ассистента — блокер исходящей ленты `GET /reviews/by-buyer`; Reviews уже на Triple Split + `data/` + `buildReviewsOverlayMode` + `ScreenOverlayState`; до эталона Home не хватает вынесенного оркестратора/навигационных хендлеров (толстый `Reviews.connected`). `Details` — хороший пример разбиения на `hooks/*`, но есть хардкод строк в модалках/хедере вместо Lingui.
- **Auth transport (as-is):** в `satib` сейчас **только Bearer**; пункты про cookie-session в Backlog не тянуть до появления реального cookie-клиента.
- Handoff notification settings: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md`.
- Skill **memory-bank-feature-lifecycle** — см. `.cursor/skills/memory-bank-feature-lifecycle/SKILL.md` при следующем RFC/sync.
