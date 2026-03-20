# Decision Log

**Updated**: 2026-03-19  
**Scope**: Carelink Mobile development decisions  
**Archive**: Decisions from completed features; see `archive/` for older decisions

---

## Architectural Decisions (ADR)

*Major tech choices affecting the codebase*

| Decision | Date | Status | Related ADR | Rationale | Outcome |
|----------|------|--------|-------------|-----------|---------|
| State management approach | — | — | `adr.md` | Choose Redux vs Context | — |
| Router library | — | — | — | expo-router vs RN Navigation | — |
| Network layer | — | — | — | REST vs GraphQL | — |
| Testing framework | 2026-03-18 | ✅ Implemented | — | Нужна проверка навигационной логики таббара и CTA | Jest + RNTL (jest-expo preset) + сквозной `RootNavigator.bottomTabs` integration test |
| Core state/event runtime | 2026-03-18 | ✅ Proposed | `memory-bank/decisions/adr-20260318-core-infra-datastore-eventbus.md` | Custom `DataStore` (state-machine) + typed `EventBus` + MMKV persistence для Famous/search | Единая маршрутизация push/ws -> domain -> React providers без утечек подписок |
| Token refresh runtime | 2026-03-18 | ✅ Proposed | `memory-bank/decisions/adr-20260318-tokenmanager-refresh-strategy.md` | Hybrid refresh (exp timer + fallback 401), single-flight и идемпотентный force-logout | Единый транспортный interceptor 401->refresh->retry once |
| Famous data model | 2026-03-18 | ✅ Proposed | `memory-bank/decisions/adr-20260318-famous-payload-model.md` | Paymos/Search/Marked with MVP stub and MMKV persistence | Стабильные контракты хранения + UI обновления |
| PushRouter stub payload | 2026-03-18 | ✅ Proposed | `memory-bank/decisions/adr-20260318-pushrouter-mock-serialization.md` | JSON-safe meta with chatId; mapping into domain events | Можно мокать push и сериализовать входные события |
| Home marketing import boundary | 2026-03-19 | ✅ Accepted | `memory-bank/decisions/adr-20260319-home-marketing-import-boundary.md` | Зафиксировать migration-путь от `Home*Block` к `Marketing*` с единым public API | Снижено дублирование UI и подготовлен cleanup/follow-up план |

---

## Research Decisions (R&D)

*Investigations into unknowns and high-risk items*

| Investigation | Date | Risk Level | Status | Result | Impact |
|---|---|---|---|---|---|
| Performance: Large Redux store | — | Medium | — | Store optimized with reselect | +10% perf |
| Learning curve: Type safety patterns | — | Low | — | Strict TypeScript adopted | Better DX |
| Library compatibility | — | High | — | X library incompatible, use Y | Updated deps |

---

## Feature Decisions

*Decisions within active feature work*

### Feature: Typography system (satib)

**Decision**: Централизовать типографику через `Typography` вместо прямого `Text`
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: `satib/components/Typography/*` как единая точка правды (variants `title/h1/t/span`, `family/weight/italic`)
- **Rationale**: облегчает массовые изменения типографики и автоматические рефакторы; единый API для экранов/компонентов
- **Validation**: `pnpm -C satib type-check` проходит; в Cosmos есть `TypographyProbe` + multi-fixture

**Decision**: Регистрировать Inter/InterDisplay шрифты через `useFontLoader` и подключать его в Cosmos
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: `satib/hooks/useFontLoader.tsx` регистрирует `Inter*`, `InterDisplay*`, `SpaceMono`; `satib/App.cosmos.tsx` вызывает `useFontLoader()`
- **Rationale**: единообразная загрузка шрифтов в app и Cosmos; снижение runtime-ошибок на отсутствующих asset’ах; стабильный `fontFamily` контракт
- **Validation**: `pnpm -C satib type-check` проходит; Cosmos fixture рендерится через `App.cosmos.tsx` провайдеры

### Feature: HowToOrder component decomposition

**Decision**: Разделить `HowToOrderContent` на composition-слой + отдельные UI-блоки и data-module
- **Date**: 2026-03-19
- **Status**: ✅ Implemented
- **Chosen Option**:
  - `HowToOrderHeader`
  - `HowToOrderStepSection`
  - `HowToOrderSupportCard`
  - `InfoNote`
  - `HowToOrder.data.ts` (контент и типы)
- **Rationale**: снизить когнитивную сложность экрана и упростить точечные изменения без дублирования JSX/стилей
- **Validation**: `ReadLints` по измененным файлам — без ошибок
- **RFC**: `memory-bank/rfc/rfc-how-to-order-component-decomposition.md`

### Feature: Home marketing organisms

**Decision**: Использовать `components/Organisms/Marketing/*` как основной слой reusable маркетинговых блоков
- **Date**: 2026-03-19
- **Status**: ✅ Accepted
- **Chosen Option**: прямой импорт `Marketing*` в `HomeContent` вместо локальных `Home*Block`
- **Rationale**: уменьшение дублирования, единый контракт и переносимость блоков между экранами
- **Validation**: зафиксировано в ADR + reflection + integration test-plan
- **ADR**: `memory-bank/decisions/adr-20260319-home-marketing-import-boundary.md`
- **R&D**: `memory-bank/creative/rnd-home-marketing-organisms.md`

### Feature: [Name] (RFC reference)

**Decision 1**: Component state strategy
- **Date**: 2026-03-18
- **Status**: ✅ Implemented / ⏳ Pending / ❌ Reversed
- **Chosen Option**: Redux for complex state, React state for UI-only
- **Rationale**: Simplicity for UI toggle, Redux for cross-component data
- **Validation**: Tests passing; no performance regressions
- **Commit**: `abc123def` (if implemented)

**Decision 2**: API retry logic
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: Exponential backoff with jitter
- **Rationale**: Handles transient errors without overwhelming server
- **Validation**: Tested with mock failures
- **Commit**: `def456abc`

**Decision 3**: Test harness for bottom tabs
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: Jest + React Native Testing Library с `jest-expo` preset
- **Rationale**: Надежно проверять payload’ы `CommonActions.reset/navigate` по stable `testID` без зависимости от native stack rendering
- **Validation**: тест `pnpm test -- RootNavigator.bottomTabs.test.tsx` проходит

**Decision 4**: Analytics for bottom tabs (MVP)
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: no-op adapter `utils/bottomTabsAnalytics.ts`
- **Rationale**: зафиксировать точки вызова и контракт событий без привязки к SDK; замена на реальную аналитику не потребует рефакторинга UI/навигации
- **Validation**: `RootNavigator.bottomTabs` test проверяет вызовы adapter на press/cta/longPress

**Decision 5**: Badge-dot accessibility copy (MVP)
- **Date**: 2026-03-18
- **Status**: ✅ Implemented
- **Chosen Option**: `accessibilityLabel="Чаты, новые сообщения"` (Lingui `t`)
- **Rationale**: обеспечить базовую доступность уже в MVP и иметь точку для будущего согласования copy

---

## Reversals & Learnings

*Decisions that were changed or refined*

| Original Decision | Date | New Decision | Reason | Commit |
|---|---|---|---|---|
| Use X library | 2026-01-10 | Switched to Y | Better performance | `xyz123` |
| Approach A | 2026-02-01 | Approach B | Simpler DX | `abc789` |

---

## Good Practices Established

*Decisions that became reusable patterns*

- ✅ **Pattern 1**: Redux action naming convention → `ACTION_VERB_NOUN`
  - First used in: Feature X
  - Applies to: All Redux actions henceforth
  - Documented in: `.cursor/templates/redux-action.ts`

- ✅ **Pattern 2**: Component file structure → Triple-Split (index, connected, screen)
  - First used in: Feature Y
  - Applies to: All feature components
  - Documented in: `.cursor/rules/code-style.md`

- ✅ **Pattern 3**: Jest test organization → Table-Driven Tests for logic
  - First used in: Utilities
  - Applies to: Complex business logic tests
  - Example: `.cursor/templates/jest-table-driven.ts`

---

## Pending Decisions

*Decisions that need to be made before implementation can proceed*

- ❓ **Decision 1**: Navigation pattern (stack vs tab vs drawer hybrid)
  - Affects: PHASE 3 implementation
  - Blocks: `/build` command until resolved
  - Action: Create ADR to evaluate options
  - Due: Before PHASE 2 → PHASE 3 transition

- ❓ **Decision 2**: API versioning strategy
  - Affects: Backend integration
  - Blocks: Network layer implementation
  - Action: Create ADR + R&D
  - Due: Next sprint planning

---

## Status Overview

- **Total Decisions Made**: X
- **Successful (still in place)**: X
- **Reversed/Changed**: X
- **Pending**: X
- **Blocked by Pending**: X (features waiting to proceed)

---

## Linking Decisions

*How decisions connect to artifacts:*

| Artifact | Related Decisions |
|----------|------------------|
| `rfc.md` | Describes what to build (rationale for features) |
| `adr.md` | Deciding HOW to build (technical choices) |
| `rnd.md` | Investigating WHY (research findings) |
| `.cursor/rules/` | Established patterns (good practices) |
| `.cursor/templates/` | Code templates (pattern examples) |
| `memory-bank/archive/` | Historical decisions for reference |

---

## Decision Categories

**By Type:**
- 🏗️ **Architectural**: Affects overall system design
- 🔧 **Technical**: Language / library / tool choices
- 🎨 **Design**: UI / UX / component patterns
- 📊 **Process**: Workflow / release / testing approach

**By Complexity:**
- 🟢 **Low**: Single component or utility
- 🟡 **Medium**: Feature-level impact
- 🔴 **High**: System-wide or long-term impact

**By Risk:**
- ✅ **Safe**: Well-understood, proven pattern
- ⚠️ **Moderate**: Some uncertainty, mitigated
- 🚨 **High-Risk**: Novel approach, needs strong validation

---

## Next Review

**Date**: 2026-04-18 (monthly design review)  
**To evaluate**:
- Are pending decisions blocking progress?
- Any reversals needed?
- New patterns to establish?

---

## Quick Links

- **ADR Template**: `memory-bank/adr.md`
- **R&D Template**: `memory-bank/rnd.md`
- **Active Feature RFC**: `memory-bank/rfc.md`
- **Established Patterns**: `.cursor/rules/`, `.cursor/templates/`
