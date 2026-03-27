# Active Context

**Active task_id**: `home-backend-feed-integration-2026-03-27`  
**Status**: RESULT completed (`/build`) for Home backend integration; ready for `/reflect`  
**Last Updated**: 2026-03-27

## Current phase

### PHASE: RESULT → DOCS

- Реализация интеграции `Home` с backend завершена (`ads-service` + `categories-service`).
- `Home.connected` переведен на backend VM hook; fallback на mock сохранен.
- Следующий шаг по 4-phase: `/reflect` и затем `/archive`.

## Notes

- Creative doc: `memory-bank/creative/creative-home-backend-feed-integration-2026-03-27.md`.
- Релевантные ADR/R&D переиспользованы, новый ADR не требуется.
- RFC задачи создан: `memory-bank/rfc/rfc-home-backend-feed-integration-2026-03-27.md`.
- M1–M6 отмечены как выполненные в `memory-bank/tasks.md`.
# Active Context

**Active task_id**: `my-ads-ads-service-full-actions-2026-03-27`  
**Status**: `/reflect` завершен для `satib/screens/advertisement-screen` (экран “Мои объявления”).  
**Last Updated**: 2026-03-27

## Goal (Sprint)

Подключить “полный набор” действий экрана **«Мои объявления»**:

- список (`GET /serverApi/ads/my`) + фильтры/поиск + пагинация;
- рекламирование (`POST /serverApi/ads/{id}/promote`);
- автопродление (`POST /serverApi/ads/{id}/bump-free`);
- деактивация/архив (`PATCH /serverApi/ads/{id}/archive`);
- **без `bulk`**.

Всё, что сейчас неясно/не закрыто контрактом (редактирование, `reels`, несостыковки DTO/метрик, неизвестные `paidStatus`) — показывать через модалку **«В разработке»** с причиной.

## Current phase

### PHASE: RESULT → DOCS

- Результаты реализации и reflect-артефакты зафиксированы в `memory-bank/reflection/`, `memory-bank/decisions/`, `memory-bank/creative/`.
- Следующий шаг: выполнить `/archive` для immutable snapshot задачи `my-ads-ads-service-full-actions-2026-03-27`.

---

## Active Phase Details

### PHASE: IDEA

**Goals**: Gather requirements and create RFC, ADR, R&D if needed

**Commands Completed**:
- [x] `/van` — Feature intake
- [x] `/step1_business` — Business requirements
- [x] `/step2` through `/step4` — Requirements gathering
- [x] `/generate_rfc` — RFC created/updated
- [x] `/sync_rfc` — RFC persisted to `memory-bank/rfc.md`
- [x] `/generate_adr` — ADR created (if needed)
- [x] `/generate_rnd` — R&D created (if needed)

**Exit Checklist** (Ready for PHASE 2?):
- [x] RFC file exists with Problem Statement + Execution Plan
- [x] ADR exists if RFC has TBD choices
- [x] R&D exists if high-risk items identified

**Blockers**: —

---

### PHASE: PLAN

**Goals**: Derive microtasks from RFC Execution Plan

**Commands Completed**:
- [x] `/plan` — Microtasks derived
- [x] `/plan-creative` — Explore 3+ architecture options (optional)
- [x] `/microtasks` — Acceptance criteria detailed

**Exit Checklist** (Ready for PHASE 3?):
- [x] `tasks.md` populated with ordered microtasks
- [ ] Each task ≤ 2 hours in scope
- [x] Dependencies explicit

**Blockers**: —

---

### PHASE: RESULT

**Goals**: Implement features with concurrent RFC/ADR/R&D updates

**Commands Completed**:
- [x] `/build` — Pre-flight checks passed
- [x] `/testify` — Jest + RNTL tests written
- [x] *Manual implementation* — Code written
- [ ] `/feature-structure` — Component tree documented

**Concurrent Updates**:
- [x] RFC updated for implementation changes
- [ ] ADR finalized (no TBD choices)
- [ ] R&D documented findings

**Exit Checklist** (Ready for PHASE 4?):
- [x] All microtasks completed
- [ ] Test coverage meets criteria
- [ ] RFC/ADR/R&D current and consistent

**Blockers**: —

---

### PHASE: DOCS

**Goals**: Capture learnings and archive work

**Commands Completed**:
- [x] `/reflect` — Learning file created
- [x] `/reflect` — Learning capture for `AvatarUpload/useImagePicker/Settings/ProfileSummary/SettingsActionBlock`
- [x] `/archive` — Snapshot stored
- [ ] `/commit-docs` — Git commits created
- [x] `/debrief` — Memory Bank synced
- [ ] `/change-cursor` — Cursor updates proposed (optional)

**Exit Checklist** (Work complete?):
- [x] Reflection document exists (`reflection-<date>.md`)
- [x] Archive snapshot stored
- [ ] Git commits with semantic messages
- [ ] Session marked complete

**Blockers**: —

---

## Key Files Status

| File | Phase | Status | Last Updated |
|------|-------|--------|--------------|
| `rfc-bottom-tab-bar.md` | IDEA | ✅ Updated | 2026-03-18 |
| `adr.md` | IDEA | 🟡 See `memory-bank/decisions/*` | 2026-03-18 |
| `rnd.md` | IDEA | ✅ Updated | 2026-03-18 |
| `tasks.md` | PLAN | 🟡 In Progress | 2026-03-18 |
| `reflection-*.md` | DOCS | ✅ Created | 2026-03-18 |
| `progress.md` | META | ✅ Exists | 2026-03-18 |

---

## Discovered Work (Backlog)

*Work found outside initial RFC scope*

- [x] Typography system + font integration (satib)
  - **Scope**: UI infra (не из Bottom Tab Bar RFC)
  - **Done**:
    - `satib/hooks/useFontLoader.tsx`: регистрация `Inter*`, `InterDisplay*`, `SpaceMono` + safe SplashScreen в Cosmos
    - `satib/App.cosmos.tsx`: загрузка шрифтов в Cosmos через `useFontLoader`
    - `satib/components/Typography/*`: `Typography` + variants `title/h1/t/span`, `TypographyProbe`, multi-fixture для Cosmos
    - `.cursor/rules/isolation_rules/Core/typography-component-usage.mdc`: правило “использовать Typography для текста”
    - DOCS: reflection + archive
      - `memory-bank/reflection/reflection-typography-system-2026-03-18.md`
      - `memory-bank/archive/2026-03-18T2246-typography-system/`
    - Tests/Refactor:
      - `satib/components/Typography/Typography.test.tsx`
      - `satib/components/ExternalLink.fixture.tsx` переведён на `Typography`

- [x] HowToOrder component decomposition (satib)
  - **Scope**: refactor/maintainability (без изменения UX flow)
  - **Done**:
    - `satib/screens/HowToOrder/components/HowToOrderContent.tsx`: стал composition-only
    - `satib/screens/HowToOrder/components/HowToOrderHeader.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderStepSection.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderSupportCard.tsx`
    - `satib/screens/HowToOrder/components/InfoNote.tsx`
    - `satib/screens/HowToOrder/components/HowToOrder.data.ts`
  - RFC: `memory-bank/rfc/rfc-how-to-order-component-decomposition.md`

---

## Notes & Reminders

- **Phase Gate**: Only move forward after all exit criteria checked
- **RFC-First**: No implementation without RFC in `memory-bank/rfc.md`
- **ADR/R&D Blocking**: Cannot run `/build` until ADR/R&D exist (if RFC requires them)
- **Reflection Mandatory**: L2-4 complexity requires file-based `/reflect` output
- **Context Restore**: Run `/ctx` at next session startup to reload context
 - **Current RFC draft**: `memory-bank/rfc/rfc-token-management.md` + `memory-bank/rfc/rfc-core-infra-event-bus.md` (core TokenManager runtime + core infra)

---

## Session Timeline

| Time | Phase | Action | Notes |
|------|-------|--------|-------|
| 2026-03-18 10:00 | — | Session started | `/ctx` run to restore context |
| 2026-03-18 10:15 | IDEA | `/van` started | Feature intake |
| — | — | — | — |

---

## Quick Access

- **RFC**: `./rfc.md`
- **Tasks**: `./tasks.md`
- **Progress**: `./progress.md`
- **Reflection**: `./reflection-<date>.md`
- **Archive**: `./archive/<feature-name>/`
- **Skills**: `.cursor/skills/carelink-4phase-workflow/SKILL.md`
