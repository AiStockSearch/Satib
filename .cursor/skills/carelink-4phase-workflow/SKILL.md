---
name: carelink-4phase-workflow
description: 'Carelink Mobile 4-phase development workflow: IDEA (RFC/ADR/R&D) → PLAN (microtasks) → RESULT (implementation) → DOCS (reflection/archive). Use when starting features, planning sprints, or managing technical decisions across React Native + Redux development.'
argument-hint: 'phase [start|check|transition], e.g. /carelink-4phase-workflow phase start'
user-invocable: true
disable-model-invocation: false
---

# Carelink 4-Phase Development Workflow

## Related skill

- **memory-bank-feature-lifecycle** — узкий слой «граф ссылок» в Memory Bank (обособлен от фаз): `SKILL.md` + подробности в `link-graph-playbook.md` в той же папке. Используйте при `/sync_rfc`, `/adr`, `/archive`, `/rfc-check` и при фиксации артефактов.

## Project Context
- **App**: Carelink Mobile (React Native + Expo)
- **Architecture**: Clean Architecture + Atomic Design (Triple-Split pattern)
- **Stack**: TypeScript, Redux Toolkit, Jest + React Native Testing Library
- **State**: Redux with Thunk for async operations
- **Testing**: Table-Driven Tests for complex logic, Jest coverage targets
- **Memory**: Session-persistent context via Memory Bank (`/memory-bank/` directory)

## Global Invariant
```
IDEA → PLAN → RESULT → DOCS (ALWAYS)
```
Phases execute in strict order. No skipping phases. No backtracking to earlier phases without explicit reset.

---

## PHASE 1: IDEA
**Goal**: Gather requirements and technical specifications before any implementation.

**Inputs**: Feature request, user story, or bug report  
**Outputs**: RFC (design document), ADR (architecture decision record), R&D (research & discovery)

### Commands in Phase 1
| Command | Purpose | When |
|---------|---------|------|
| `/van` | Intake new feature/task | Start-of-phase; validates against backlog |
| `/step1` to `/step4` | Gather requirements | Sequential: understand problem → explore solutions → make trade-offs → confirm approach |
| `/generate_rfc` | Create RFC from steps | After step 4 complete; documents execution plan |
| `/sync_rfc` | Persist RFC to `memory-bank/rfc.md` | Before moving to PHASE 2 |
| `/generate_adr` | Create ADR from open choices | When tech decision needed; uses RFC context |
| `/generate_rnd` | Create R&D report | When risk/uncertainty identified; documents research |

### Phase 1 Rules
- **RFC is mandatory**: No implementation without RFC documenting Execution Plan section
- **ADR blocks implementation**: Open technical choices (TBD in RFC) must have ADR before PHASE 3
- **R&D blocks implementation**: High-risk items must be researched; R&D file must exist before code
- **Backlog tracking**: Discovered tasks tagged with `[discovered-by: van]`

### Phase 1 Exit Criteria
✅ RFC file exists (`memory-bank/rfc.md`) with:
- Problem Statement
- Execution Plan (numbered steps)
- Success Criteria

✅ ADR file exists (`memory-bank/adr.md`) if RFC contains open technical choices  
✅ R&D file exists (`memory-bank/rnd.md`) if high-risk items identified  
✅ Backlog (`memory-bank/tasks.md`) updated with discovered work

---

## PHASE 2: PLAN
**Goal**: Break down requirements into implementable microtasks with clear interfaces.

**Inputs**: RFC Execution Plan  
**Outputs**: Ordered microtasks in `tasks.md`, component structure plan

### Commands in Phase 2
| Command | Purpose | When |
|---------|---------|------|
| `/plan` | Derive microtasks from RFC Execution Plan | Convert RFC steps to 1-2 hour tasks |
| `/plan-creative` | Explore architectural alternatives | If complex structure; evaluates 3+ options |
| `/microtasks` | Detail each task with acceptance criteria | Break into subtasks; define done |

### Phase 2 Rules
- **RFC-first**: Microtasks must reference RFC section they implement
- **Scope validation**: Each task ≤ 2 hours; larger tasks split further
- **Dependency order**: Tasks ordered left-to-right: independent → integration points

### Phase 2 Exit Criteria
✅ `tasks.md` contains ordered microtasks:
- Linked to RFC Execution Plan
- Acceptance criteria defined
- Dependencies explicit

✅ Component structure confirmed (or awaiting PHASE 3 discovery)

---

## PHASE 3: RESULT
**Goal**: Implement features while keeping specifications concurrent and up-to-date.

**Inputs**: Microtasks from PHASE 2  
**Outputs**: Working code + updated RFC/ADR/R&D + feature-structure documentation

### Commands in Phase 3
| Command | Purpose | When |
|---------|---------|------|
| `/build` | Start implementation | Pre-flight: checks RFC/ADR/R&D exist; validates against backlog |
| `/testify` | Implement Jest + RNTL tests | Before actual code; Table-Driven Tests for complex logic |
| `/feature-structure` | Document component tree and interfaces | After code complete; validates against RFC |
| Update RFC section | Reflect actual implementation changes | When RFC assumptions invalidated by code |
| Update ADR section | Confirm decisions made during implementation | When tech choices finalized (were TBD) |
| Update R&D section | Document learnings and research outcomes | When hypotheses validated |

### Phase 3 Rules
- **ADR/R&D cannot be bypassed**: Open choices (TBD in RFC/ADR) stop implementation
- **Tests first**: Jest/RNTL tests written before implementation code
- **Flow-test mandatory for auth-like features**: for authentication/registration/recovery flows add end-to-end flow matrix:
  - happy-path + invalid input + retry/cooldown
  - cold-start bootstrap (`hydrate -> hasToken -> signIn/signOut`)
  - transient network timeout path (must not force logout)
  - terminal auth path (must force logout)
  - storage persistence path (save, reload, clear)
- **Triple-Split enforced**: Component files follow `index.ts`, `connected.ts`, `screen.tsx` pattern
- **RFC updates concurrent**: As code deviates from RFC Execution Plan, update RFC
- **Backlog tracking**: New discoveries tagged with `[discovered-by: build]`
- **Type safety**: Strict TypeScript; all Redux actions typed; no `any` without TSIgnore comment

### Phase 3 Exit Criteria
✅ All microtasks completed and committed  
✅ Test coverage meets acceptance criteria  
✅ Flow tests cover critical user journeys (auth/registration when applicable)  
✅ Feature-structure document exists (maps RFC → code)  
✅ RFC updated with actual implementation details  
✅ ADR finalized (no TBD choices remaining)  
✅ R&D summarized (research findings documented)

---

## PHASE 4: DOCS
**Goal**: Capture learning, create archival record, and update AI context for future sessions.

**Inputs**: Implementation code + updated RFC/ADR/R&D  
**Outputs**: Reflection document, archived snapshot, Cursor/Copilot instruction update

### Commands in Phase 4
| Command | Purpose | When |
|---------|---------|------|
| `/reflect` | Write file-based reflection (learning + decisions) | MANDATORY for L2+ complexity |
| `/archive` | Create snapshot of RFC/ADR/RND/feature-structure | After reflection; enables quick context restore |
| `/commit-docs` | Create final git commit with Phase 4 outputs | After archive complete |
| `/debrief` | Sync Memory Bank (progress tracking) | After all work complete |
| `/change-cursor` | Propose `.cursor/` updates for AI context | If learnings apply to future tasks |

### Phase 4 Rules
- **Reflection is mandatory for L2-4**: Complexity levels 2+ require file-based reflection document
- **Archive pre-checks**: Reflection exists ✓, ADR exists ✓, R&D exists ✓ (before archiving)
- **Git commits required**: Phase 4 work must be committed with narrative commit message
- **Memory Bank sync**: All session outputs saved to persistent storage

### Phase 4 Exit Criteria
✅ Reflection document exists in `memory-bank/reflection-<date>.md`  
✅ Archive snapshot created in appropriate directory  
✅ Git commits created with semantic commit messages  
✅ `.cursor/` updates proposed (if applicable)  
✅ Session marked complete in `memory-bank/activeContext.md`

---

## Phase Transitions

### IDEA → PLAN
**Trigger**: `/sync_rfc` completes  
**Check**: 
- [ ] RFC file persists (`memory-bank/rfc.md`)
- [ ] Execution Plan has 3+ numbered steps
- [ ] ADR exists if technical choices made (ADR file present)

**Action**: Run `/plan` to start PHASE 2

---

### PLAN → RESULT
**Trigger**: Phase 2 scope complete  
**Check**:
- [ ] Microtasks ordered and scoped
- [ ] Acceptance criteria defined
- [ ] Component structure confirmed

**Action**: Run `/build --phase3` to start PHASE 3

---

### RESULT → DOCS
**Trigger**: All microtasks completed  
**Check**:
- [ ] All commits created for implementation
- [ ] Feature-structure document written
- [ ] RFC/ADR/R&D updated with implementation learnings

**Action**: Run `/reflect` to start PHASE 4

---

## Context Restoration

**At session start**, run `/ctx` to restore:
- Last active RFC/ADR/R&D files
- Current phase and active microtasks
- Backlog with discovery tags
- Previous learnings from archived snapshots

This ensures continuity across extended development cycles.

---

## Backlog Lifecycle

Tasks are tagged by discovery source:
```markdown
- [ ] Task description [discovered-by: van|build|reflect|archive]
      - Subtask 1
      - Subtask 2
```

**Discovered-by indicators**:
- `[discovered-by: van]` → From initial VAN intake (PHASE 1)
- `[discovered-by: build]` → From implementation (PHASE 3)
- `[discovered-by: reflect]` → From reflection/learning (PHASE 4)
- `[discovered-by: archive]` → From archived patterns

Backlog closes only when:
1. Task is **done** (implementation + tests + docs complete)
2. **OR** explicitly descoped with reason: `[wontfix: reason]` or `[defer-to-phase-X]`

---

## Key Files Reference

| File | Phase | Purpose |
|------|-------|---------|
| `memory-bank/rfc.md` | IDEA | Requirements + Execution Plan |
| `memory-bank/adr.md` | IDEA/RESULT | Architecture decisions |
| `memory-bank/rnd.md` | IDEA/RESULT | Research & findings |
| `memory-bank/tasks.md` | PLAN | Ordered microtasks with criteria |
| `memory-bank/reflection-*.md` | DOCS | Learning capture |
| `memory-bank/activeContext.md` | META | Current phase + phase state |
| `memory-bank/progress.md` | META | Session progress tracking |

---

## Common Workflows

### Small Feature (L1 - 2-4 hours)
1. `/van` (quick intake)
2. `/step1-4` (light requirements)
3. `/generate_rfc` (simple RFC)
4. `/plan` → `/build` → `/testify` (direct implementation)
5. Brief reflection; archive

### Medium Feature (L2 - full day)
1. `/van` + `/step1-4` (detailed intake)
2. `/generate_rfc` + `/generate_adr` (RFC + architecture decision)
3. `/plan` + `/plan-creative` (microtasks + structure exploration)
4. `/build` → `/testify` → `/feature-structure` (implementation)
5. `/reflect` + `/archive` (full documentation)

### Complex Feature (L3-4 - multi-day)
1. `/van` + extended `/step1-4` (stakeholder alignment)
2. `/generate_rfc` + `/generate_adr` + `/generate_rnd` (full spec + research)
3. `/plan-creative` (3+ architecture options; pick best)
4. `/build` with concurrent ADR/RFC updates (long implementation)
5. `/reflect` (deep learning); `/archive` (snapshot); `/change-cursor` (update AI context)

---

## Quick Reference Commands

```bash
# Start feature
/van

# Gather requirements
/step1 → /step2 → /step3 → /step4

# Transition from IDEA to PLAN
/generate_rfc
/sync_rfc    # Persist RFC
/plan

# Implement (PHASE 3)
/build       # Pre-flight checks
/testify     # Write tests
# Code implementation
/feature-structure
# Update docs
Update RFC section
Update ADR section
Update RND section

# Finish feature (PHASE 4)
/reflect
/archive
/commit-docs
/debrief
/change-cursor  # (if applicable)

# Session context
/ctx    # Restore session at next startup
```

---

## Rules Enforcement

**Cannot skip phases**: IDEA phase must complete before PLAN; PLAN before RESULT; RESULT before DOCS.

**Cannot backtrack**: Once RFC synced, PHASE 2 begins. Can only return to PHASE 1 with explicit phase reset.

**ADR/R&D blocking**: If RFC has open choices (marked TBD) or high-risk items, corresponding ADR/R&D files must exist before `/build` command will execute.

**Test-first in PHASE 3**: `/testify` tests written before implementation code; tests define acceptance criteria.

**Reflection mandatory for L2+**: Complexity level 2+ requires file-based `/reflect` output; cannot skip.

---

## Integration with Cursor / Copilot

This skill activates when you mention:
- "4-phase workflow" or "4 phases"
- "IDEA → PLAN → RESULT → DOCS"
- "RFC" or "ADR" or "R&D" in context of workflow
- Carelink Mobile feature development
- Phase transitions (e.g., "move to PLAN phase")

The AI will reference this skill's phase definitions, command recommendations, and exit criteria when guiding you through Carelink feature work.
