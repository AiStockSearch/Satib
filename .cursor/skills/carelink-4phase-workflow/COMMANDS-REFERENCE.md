# Command-to-Phase Mapping Reference

## PHASE 1: IDEA — Specification & Strategy

### Intake & Requirements
- **`/van`** — Feature/task intake; validates backlog
  - Entry point for new work
  - Scope: sizing, audience, priority
  - Output: Backlog entry tagged `[discovered-by: van]`

### Requirements Gathering
- **`/step1`** — Understand the problem
  - What needs to change? Why?
  - Current state vs. desired state
  - User/system benefits

- **`/step2`** — Explore solution space
  - Multiple approaches considered
  - Trade-offs documented
  - Feasibility assessed

- **`/step3`** — Make architectural decisions
  - Component structure
  - State management approach
  - API/interface boundaries

- **`/step4`** — Confirm approach with stakeholders
  - Architecture sign-off
  - Edge cases identified
  - Success criteria agreed

### Specification Artifacts
- **`/generate_rfc`** — Create RFC from steps
  - Generates: Problem Statement, Execution Plan (numbered), Success Criteria, Architecture
  - Requires: All 4 steps completed
  - Output: RFC document (chat-based, not yet persisted)

- **`/sync_rfc`** — Persist RFC to Memory Bank
  - Saves RFC to: `memory-bank/rfc.md`
  - **This is the gate to PHASE 2**
  - Unlocks `/plan` command

### Decision Documents (Blocking)
- **`/generate_adr`** — Architecture Decision Record
  - When: RFC has open choices (TBD markers)
  - Creates: ADR file
  - Output: `memory-bank/adr.md`
  - **Blocks PHASE 3 `/build`** if RFC has unresolved tech choices

- **`/generate_rnd`** — Research & Discovery Report
  - When: High-risk or novel technical approach
  - Creates: R&D research document
  - Output: `memory-bank/rnd.md`
  - **Blocks PHASE 3 `/build`** if RFC identifies risks

---

## PHASE 2: PLAN — Decomposition & Scheduling

### Task Derivation
- **`/plan`** — Break RFC Execution Plan into microtasks
  - Input: RFC with Execution Plan
  - Process: Convert each plan step → 1-2 hour tasks
  - Output: Ordered task list in `memory-bank/tasks.md`
  - Prerequisite: `/sync_rfc` completed

- **`/plan-creative`** — Explore 3+ architectural options
  - When: Complex component structure or state patterns
  - Output: Pros/cons for each option
  - Informs: Final `/plan` task ordering
  - Optional: Skip if architecture is straightforward

### Task Refinement
- **`/microtasks`** — Detail acceptance criteria per task
  - Breaks each task into 30-min subtasks
  - Defines "done" for each subtask
  - Identifies test cases
  - Output: Enhanced `memory-bank/tasks.md`

**PHASE 2 Gate to PHASE 3**: `/plan` output exists with scoped, ordered tasks

---

## PHASE 3: RESULT — Implementation & Concurrent Updates

### Pre-Flight
- **`/build`** — Start implementation phase
  - Pre-flight checks:
    - RFC exists? ✓
    - ADR exists if RFC has TBD choices? ✓
    - R&D exists if RFC identified risks? ✓
  - Unlocks: Implementation work
  - Starts: Concurrent RFC/ADR/R&D updates
  - **Blocks if checks fail**

### Test-First Implementation
- **`/testify`** — Jest + React Native Testing Library workcycle
  - When: Before implementation code
  - Pattern: Table-Driven Tests for complex logic
  - Scope: Unit tests for business logic; integration tests for Redux flows
  - Output: Test file(s) in `__tests__/`
  - Prerequisite: `/build` checks passed

### Code Implementation
- *Manual work*: Implementation guided by:
  - RFC Execution Plan (what to build)
  - Tasks from `/plan` (scope & ordering)
  - Tests from `/testify` (acceptance criteria)
  - Rules: Triple-Split pattern (index.ts, connected.ts, screen.tsx)

### Concurrent Documentation
- **Update RFC** — Reflect actual implementation
  - When: RFC assumptions invalidated by code
  - Example: "Expected Redux Thunk, but used Redux Saga" (update RFC Execution Plan rationale)
  - Gate: RFC must remain consistent with code

- **Update ADR** — Finalize tech decisions
  - When: TBD choices in ADR become concrete decisions
  - Example: "Chose React Context over Recoil" (confirm in ADR)
  - Gate: No TBD markers remain in ADR

- **Update R&D** — Document research outcomes
  - When: Hypotheses validated or invalidated
  - Example: "Performance impact of large Redux store: benchmarked at X ms" (update R&D findings)

### Feature Documentation
- **`/feature-structure`** — Document component tree + interfaces
  - When: Implementation code complete
  - Output: Maps RFC sections → implemented components
  - Validates: Architecture adhered to plan
  - Requires: All tests passing, code reviewed

### Discovery Backlog
- **Backlog updates** — Tag new discoveries
  - Tag: `[discovered-by: build]`
  - Scope: Work not in RFC but discovered during implementation
  - Handled: Either done in-phase or deferred to next sprint

**PHASE 3 Gate to PHASE 4**: All microtasks done, tests passing, RFC/ADR/R&D current

---

## PHASE 4: DOCS — Learning & Archival

### Reflection (Mandatory for L2+)
- **`/reflect`** — File-based learning capture
  - Complexity L1: Optional (fast feature)
  - Complexity L2-4: **MANDATORY**
  - Creates: `memory-bank/reflection-<timestamp>.md`
  - Content:
    - What worked
    - What was hard
    - Decisions made & rationale
    - Surprises / learnings
    - Recommendations for future use
  - Gate: Must be file-based output, not just chat

### Snapshot & Archive
- **`/archive`** — Create persistent snapshot
  - Pre-checks:
    - Reflection file exists? ✓
    - ADR file exists? ✓ (for L2+)
    - R&D file exists? ✓ (if was needed)
  - Output: Stores RFC/ADR/R&D/feature-structure in archive directory
  - Enables: Quick context restoration in future sessions

### Git Persistence
- **`/commit-docs`** — Create PHASE 4 git commits
  - When: Archive created, reflection written
  - Content: Semantic commit message with phase summary
  - Pattern: `docs(phase-4): <feature-name> - reflection + archive`

### Memory Bank Sync
- **`/debrief`** — Update Memory Bank tracking
  - Updates: `memory-bank/activeContext.md` (marks phase complete)
  - Updates: `memory-bank/progress.md` (session tracking)
  - Prepares: Context files for next session via `/ctx`

### AI Context Updates
- **`/change-cursor`** — Propose Cursor/Copilot updates
  - When: Pattern/learning applies to future tasks
  - Example: "Add TypeScript union type pattern to `.cursor/templates/`"
  - Output: Proposed `.cursor/` file changes
  - Optional: Skip if no generalizable learnings

**PHASE 4 Complete**: Reflection + Archive + Git + Debrief done; ready for next feature

---

## Quick Command Index by Complexity

### L1 Smart Fix (30 min - 2 hours)
```
/van → /step1-4 → /generate_rfc → /sync_rfc
/plan → /build → /testify → (code) → Brief reflection
```

### L2 Feature (4-8 hours)
```
/van → /step1-4 → /generate_rfc → /generate_adr → /sync_rfc
/plan → /plan-creative → /build → /testify → (code) → /feature-structure
Update RFC/ADR as needed → /reflect → /archive → /commit-docs
```

### L3 Complex Feature (1-3 days)
```
/van → /step1-4 → /generate_rfc → /generate_adr → /generate_rnd
/plan-creative + /plan → /build (concurrent updates)
/testify → (deep implementation with tests) → /feature-structure
/reflect (detailed) → /archive → /commit-docs → /change-cursor
```

### L4 Platform Work (3+ days)
```
/van → Extended /step1-4 → /generate_rfc → /generate_adr → /generate_rnd
/plan-creative (multiple iterations) → /plan
/build with heavy concurrent RFC/ADR/R&D updates
/testify (comprehensive) → (code) → /feature-structure
/reflect (architectural) → /archive (snapshots) → /commit-docs → /change-cursor
```

---

## Blocking Rules (Cannot Skip)

| Rule | Enforced | Consequence |
|------|----------|-------------|
| ADR exists if RFC has TBD | `/build` command | ❌ Build fails; create ADR first |
| R&D exists if RFC has risks | `/build` command | ❌ Build fails; research first |
| RFC-first PHASE 1 → PHASE 2 | `/syncRfc` required | ❌ `/plan` unavailable until RFC persisted |
| Test-first in PHASE 3 | `/testify` before code | ⚠️ Enforced by workflow; tests define acceptance |
| L2-4 reflection required | PHASE 4 → PHASE 1 | ❌ `/debrief` fails; create reflection first |
| Phase ordering: 1→2→3→4 | Global invariant | ❌ Cannot skip; cannot backtrack without reset |

---

## File Persistence Pattern

All phase outputs must persist to `memory-bank/` directory:

```
memory-bank/
├── rfc.md                        # PHASE 1 output (RFC → Execution Plan)
├── adr.md                        # PHASE 1 output (if decisions needed)
├── rnd.md                        # PHASE 1 output (if research needed)
├── tasks.md                      # PHASE 2 output (microtasks + criteria)
├── reflection-2026-03-18.md      # PHASE 4 output (learning capture)
├── archive/
│   └── <feature-name>/           # PHASE 4 snapshot
│       ├── rfc.md
│       ├── adr.md
│       ├── rnd.md
│       └── feature-structure.md
├── activeContext.md              # Session state (updated each phase)
└── progress.md                   # Session progress tracking
```

All files survive session -> session via `/ctx` command.
