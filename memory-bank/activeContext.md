# Active Context

**Status**: RFC synced — готов `/build` (users-service-profile-stack)  
**Last Updated**: 2026-03-26 (`/sync_rfc`)

## Note (2026-03-25)

- Archived quick cleanup: `memory-bank/archive/2026-03-25T2300-cta-button-cleanup/`

## Recently done

- Archive: `memory-bank/archive/2026-03-25T1900-auth-cookie-transport/`
- Archive: `memory-bank/archive/2026-03-26T2000-cta-button-ui-kit/` (UI Kit — CTA buttons)
- Reflect: `memory-bank/reflection/reflection-cta-button-replacements-2026-03-26.md` (CTA buttons replacements)
- Archive: `memory-bank/archive/2026-03-26T2100-cta-button-replacements/` (CTA buttons replacements — Approach B)
- Reflect: `memory-bank/reflection/reflection-cosmos-fixtures-and-test-hardening-2026-03-26.md` (Cosmos fixtures + Jest hardening + auth resend UX)
- Reflect: обновление стилей `HomeOfferCardFeatured` и mock-картинок аккордеона в `HomeSectionListMockBuilder`

## Next

- **Активная задача:** `users-service-profile-stack-2026-03-26` — микротаски **M0.1–M6.2** в `memory-bank/tasks.md`; RFC + § Sync patch; **ADR** `memory-bank/decisions/adr-20260326-users-service-profile-stack.md`.
- **Следующий шаг:** **`/build`** по фазам M0→M6.
- Технический долг: `AppNavigator.tsx` → `SettingsStack`: `Stack.Screen` внутри `ProfileStack.Navigator` — исправление в RFC execution plan.

- Start a new task with `/van` (or pick from `memory-bank/tasks.md` → Backlog).

- Инициализирован VAN для унификации модальных окон в `satib/components/Modal`.
- Зафиксирована задача в `memory-bank/tasks.md` с microtasks M1-M9:
  - shared molecules (`ModalHeader`, варианты option-row),
  - normalization typography/styles,
  - refactor пропсов + tests + Cosmos fixtures.
- Создан RFC-драфт:
  - `memory-bank/rfc/rfc-modal-system-unification-2026-03-24.md` (Step 1: business requirements, NFR, unknowns).
- Зафиксированы решения Step 1:
  - controlled visual cleanup допустим;
  - единый close contract: `showCloseButton?: boolean`, `closeLabel?: string`;
  - добавлен mandatory scope на unified `empty/error` state для модалок.
- Step 2 (scan) выполнен:
  - определены зоны impact (`satib/components/Modal/*`, `Molecules/Modal/*`, fixtures/tests, modal index exports);
  - зафиксированы ключевые риски миграции (`testID` stability, callback regressions, typography drift);
  - findings добавлены в `tasks.md` с тегом `[discovered-by: step2_scan]`.
- Дополнительные требования пользователя зафиксированы:
  - единый `ModalButton` contract (size/weight/variants);
  - отдельный `ModalAppHeader`/`ModalHeader`;
  - вынос modal utils/assets в dedicated слой;
  - migration `expo-symbols` -> SVG в модалках.
- Step 3 (data) выполнен:
  - зафиксированы новые shared type contracts (`ModalHeader`, `ModalButton`, `ModalState`, `ModalOptionItem`, `ModalIconName`);
  - описан data flow миграции (connected -> mapper -> shared molecules);
  - добавлены Step3 findings в `tasks.md` (`F3`, `F4`, `F5`).
- Step 4 (edge) выполнен:
  - добавлены edge-cases для close/buttons/options/state/SVG migration;
  - зафиксированы деградационные сценарии и observability events для modal lifecycle;
  - добавлены Step4 findings в `tasks.md` (`F6`, `F7`, `F8`).
- `/sync_rfc` выполнен:
  - RFC дополнен секциями Architecture Decisions и R&D References;
  - создан ADR `memory-bank/decisions/adr-20260324-modal-system-unification.md`;
  - создан R&D `memory-bank/creative/rnd-modal-system-unification.md`;
  - задача в `tasks.md` синхронизирована с RFC/ADR/R&D ссылками.
- `/microtasks` выполнен:
  - восстановлен canonical RFC `memory-bank/rfc/rfc-modal-system-unification-2026-03-24.md` с `Execution Plan (Microtasks)`;
  - активная задача в `tasks.md` разложена в 13 атомарных microtasks по фазам (contracts -> migration -> quality gates);
  - у каждого microtask явно заданы scope, dependencies и DoD.
- `/sync_rfc` (повторно, с каноничным контентом) выполнен:
  - RFC обновлен полным содержимым (sections Step1-Step4 + Execution Plan + Test Plan);
  - ADR файл восстановлен из пустого состояния;
  - R&D файл восстановлен и привязан к активной задаче.
- `/microtasks` (повторно) выполнен:
  - проверено соответствие `tasks.md` блоку `Step-by-step Execution Plan` в RFC;
  - структура микротасков уже консистентна (13 атомарных шагов, scope/depends on/DoD присутствуют);
  - новые backlog пункты не выявлены.
- Следующий рекомендуемый шаг: `/build` для реализации.

### Recently Archived

- `home-marketing-organisms`:
  - Archive: `memory-bank/archive/2026-03-19T1525-home-marketing-organisms/`
  - Reflection: `memory-bank/reflection/reflection-home-marketing-organisms-2026-03-19.md`
  - RFC: `memory-bank/rfc/rfc-home-marketing-organisms.md`
  - Post-reflect sync: test coverage and open items updated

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
