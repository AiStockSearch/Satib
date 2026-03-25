# Active Context

**Current Session**: 2026-03-24  
**Last Updated**: 2026-03-24 (`/debrief`: синхронизация контекста после волны opportunistic `/build` — тесты `remTokenToPx`, `probeImageUrl`, `savedSearchQueries`, RNTL `AppImage`; Crystal RFC B–D закрыт ранее; см. `progress.md` + `decisionLog.md`.)  
**Previous**: 2026-03-26 (`/reflect`: **CategoryFiltersMapPicker UX follow-up** — валюта, JS-кластеры, YaMap vs ClusteredYamap, полигон снят; см. `reflection-category-filters-map-picker-ux-followup-2026-03-26.md` + ADR `adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`.)  
**Earlier**: 2026-03-26 (`/archive`: wallet-context-promotions-autorenew → `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/`); до этого 2026-03-24 — `/sync_rfc` Crystal **RFC B–D** в `tasks.md`, индекс `memory-bank/rfc.md` → `restyle-polaris-theme`.  
**User**: developer-name

---

## Current Feature / Work Item

**Feature Name**: Ready for next task intake  
**Status**: ✅ Archive complete (searchable-list-modal follow-up; wallet-context-promotions-autorenew); open follow-ups в Backlog  
**Complexity Level**: Level 3  
**Phase**: IDEA

### Current Focus (Now)

- **Debrief (2026-03-24):** активные микротаски Crystal / modal-unification / map-picker core в `tasks.md` помечены выполненными; последняя работа — **качество и VCS**: unit-тесты для `theme/remTokenToPx`, `ListingDetailsContent/utils/probeImageUrl` (+ коммит `probeImageUrl.ts` и export), `utils/savedSearchQueries` (+ модуль в репозитории), RNTL для `AppImage` (стабильный сценарий `showStatusLabel` на ошибке). Новых ADR в этой волне нет. Следующий шаг: **`/van`** или пункт из **Backlog** в `tasks.md`.
- Reflect **wallet-context-promotions-autorenew** (2026-03-26) + **архив**:
  - `memory-bank/reflection/reflection-wallet-context-promotions-autorenew-2026-03-26.md`
  - ADR: `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`
  - R&D: `memory-bank/creative/rnd-wallet-context-financial-state-mobile.md`
  - Proposal: `memory-bank/reflection/cursor-update-proposal-wallet-context-promotions-2026-03-26.md`
  - Archive: `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/README.md`
  - Follow-up в `tasks.md` → Backlog (API per-listing, UI sync, PaymentMethodModal guard, RNTL хука).
- Архив (ранее): `memory-bank/archive/2026-03-24T2253-searchable-list-modal-followup/`
- Открытые продолжения вынесены в `tasks.md -> Backlog`:
  - `M7` callback-contract hardening,
  - shared keyboard viewport helper,
  - device-level smoke checklist для searchable modal.
- Контекст готов к запуску новой задачи через `/van`.
- Hotfix sync (2026-03-24): устранена runtime-regression `Unable to resolve module ./WalletPaymentIcon` после консолидации payment icons:
  - единый source-of-truth для рендера: `satib/assets/icons/payment/paymentMethodIcons.tsx` (`renderPaymentMethodIcon`);
  - удалены битые component exports из `satib/assets/icons/payment/index.ts`;
  - `PaymentMethodModal.connected` и `MyWallet.connected` выровнены на единый icon renderer.
- Build + sync (2026-03-25): реализован flow пополнения `MyWallet`:
  - submit -> open browser (Chrome приоритет, web fallback);
  - возврат в app -> success `StatusModal`;
  - fail/timeout -> `ActionModal` retry/cancel;
  - loading lock на интерактивных элементах (input/chips/method/button) с сохраненным scroll.
- Reflect (2026-03-25): оформлены артефакты по `mywallet-topup-browser-return`:
  - reflection: `memory-bank/reflection/reflection-mywallet-topup-browser-return-2026-03-25.md`
  - ADR: `memory-bank/decisions/adr-20260325-mywallet-topup-browser-return-flow.md`
  - R&D: `memory-bank/creative/rnd-mywallet-topup-browser-return-flow.md`
  - cursor update proposal: `memory-bank/reflection/cursor-update-proposal-mywallet-topup-browser-return-2026-03-25.md`
  - в backlog добавлены follow-up пункты по backend-confirmed success, shared external-flow hook и analytics lifecycle.
- Новый RFC синхронизирован для search/filter направления:
  - `memory-bank/rfc/rfc-category-filters-search-provider-2026-03-24.md`
  - Фокус: разделение `SearchProvider` и `FamousProvider`, prefill `CategoryFilters`, map source modal (`list|geolocation|yandex|webview`).
  - Sync status: execution plan steps M10-M16 отражены в `tasks.md`, follow-ups вынесены в Backlog.
  - Актуализация 2026-03-24: в RFC зафиксированы **`diagonal: string[]`** + `normalizeDiagonals` (legacy string), аккордеоны диагонали/рейтинга, мультивыбор диагонали чекбоксами, `SmoothToggleSwitch` для обмена; индекс: `memory-bank/rfc.md` → `category-filters-search-provider`.
  - `/sync_rfc` (2026-03-23): полный **индекс RFC** (15 записей: sorting modal, modal system/batch, payment modal, universal search, github automation и др.); в **category-filters RFC** добавлены абзацы про **глобальные Molecules/Organisms** фильтров и **Cosmos** (`cosmos.imports`, fixture-тесты).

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
