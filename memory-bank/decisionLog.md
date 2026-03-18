# Decision Log

**Updated**: 2026-03-18  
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
| Testing framework | — | — | — | Jest + RNTL vs other | — |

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
