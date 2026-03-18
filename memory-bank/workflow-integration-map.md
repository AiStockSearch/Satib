# Workflow Integration Map

**Purpose**: Visual guide showing how RFC, Tasks, GitHub Issues, Phase Results, and Memory Bank are connected.

---

## Full Workflow: IDEA → PLAN → RESULT → DOCS

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         PHASE 1: IDEA (Specification)                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  /van → /step1-4 → /generate_rfc → /sync_rfc                               │
│                                                                              │
│  Output: RFC file (Problem Statement + Execution Plan)                      │
│  File: memory-bank/rfc.md                                                   │
│        ├─ Problem Statement                                                 │
│        ├─ Execution Plan: RFC§1, RFC§2, RFC§3 (3 steps)                    │
│        └─ Related: ADR (if tech choices), RND (if risks)                   │
└─────────────────────────────────┬───────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                       PHASE 2: PLAN (Task Decomposition)                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  /plan → /plan-creative → /microtasks                                       │
│                                                                              │
│  Input: RFC Execution Plan steps                                            │
│  Process: Convert RFC§1 → TASK#1, RFC§2 → TASK#2, etc.                    │
│  Output: Ordered microtasks with acceptance criteria                        │
│  File: memory-bank/tasks.md                                                 │
│        ├─ TASK #1: [Name]                                                  │
│        │   ├─ RFC Link: ../rfc.md§1                                         │
│        │   ├─ Files: [List created/modified files]                         │
│        │   ├─ Test Coverage: 90%                                           │
│        │   ├─ Flow: Diagram                                                │
│        │   └─ Code Examples                                                │
│        ├─ TASK #2: [Name]                                                  │
│        └─ TASK #3: [Name]                                                  │
│                                                                              │
│  Format: GitHub Issues compatible                                           │
│  Ready for: /gh issue create [from tasks]                                   │
└─────────────────────────────────┬───────────────────────────────────────────┘
                                  │
                                  ▼ (Manual: Create GitHub Issues)
           ┌──────────────────────────────────────────────────────┐
           │    GITHUB ISSUES (Centralized tracking)              │
           ├──────────────────────────────────────────────────────┤
           │  Issue #123: TASK #1: [Feature]                     │
           │  - Title: From tasks.md                             │
           │  - Labels: feat/[name], L2, phase-3-result         │
           │  - Body: RFC link, Files, Test Coverage            │
           │  - Assignee: @developer                            │
           │  - Milestone: Sprint 5                             │
           └──────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    PHASE 3: RESULT (Implementation)                         │
├─────────────────────────────────────────────────────────────────────────────┤
│  /build → /testify → Code implementation → /feature-structure               │
│                                                                              │
│  Implementation Process:                                                    │
│  1. Read: RFC + Tasks (what to build, how to split)                        │
│  2. Code: Create files per tasks.md list                                   │
│           ├─ src/features/.../index.ts (export)                           │
│           ├─ src/features/.../connected.ts (Redux connected)              │
│           ├─ src/features/.../screen.tsx (UI component)                   │
│           ├─ src/features/.../__tests__/screen.test.tsx (tests)           │
│           └─ src/store/slices/[name].ts (Redux slice)                     │
│  3. Test: Table-Driven Tests → 90% coverage                               │
│  4. Update: RFC/ADR/R&D keep concurrent with code                         │
│  5. PR: Link GitHub issue "Fixes #123"                                     │
│                                                                              │
│  Outputs:                                                                   │
│  - Working code (5 files created, 5 modified)                             │
│  - Updated RFC (Execution Plan matches reality)                            │
│  - Updated ADR (no TBD choices)                                            │
│  - Updated R&D (research validated)                                        │
│  - Git commits with semantic messages                                      │
│  - PR merged with issue link                                              │
│                                                                              │
│  GitHub Issue: Automatically closes on PR merge ✅                         │
└─────────────────────────────────┬───────────────────────────────────────────┘
                                  │
                                  ▼ (After implementation complete)
           ┌──────────────────────────────────────────────────────┐
           │      PHASE 3 RESULT SUMMARY (New)                   │
           ├──────────────────────────────────────────────────────┤
           │  File: memory-bank/phase-result.md                  │
           │                                                      │
           │  Contains:                                          │
           │  ✅ What was built (outcome)                       │
           │  ✅ Implementation flow (with diagrams)            │
           │  ✅ Files created/modified (exact paths)           │
           │  ✅ Test coverage (94%)                            │
           │  ✅ RFC alignment (execution plan match)           │
           │  ✅ ADR validation (decisions confirmed)           │
           │  ✅ R&D findings (research applied)                │
           │  ✅ Git commits (abc123d, def456a, ...)            │
           │  ✅ Performance metrics                            │
           │  ✅ GitHub Issue link (#123)                       │
           └──────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    PHASE 4: DOCS (Learning & Archive)                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  /reflect → /archive → /commit-docs → /debrief                             │
│                                                                              │
│  Outputs:                                                                   │
│  1. Reflection file: memory-bank/reflection-2026-03-18.md                 │
│     - What worked                                                          │
│     - What was hard                                                        │
│     - Learnings & recommendations                                          │
│                                                                              │
│  2. Archive snapshot: memory-bank/archive/feature-name-2026-03-18/        │
│     ├─ rfc.md (final specification)                                        │
│     ├─ adr.md (decisions made)                                            │
│     ├─ rnd.md (research findings)                                         │
│     ├─ feature-structure.md (component tree + interfaces)                 │
│     ├─ reflection.md (learnings)                                          │
│     └─ metadata.json (snapshot info)                                      │
│                                                                              │
│  3. Git commits: docs(phase-4): [feature] complete + learnings            │
│                                                                              │
│  4. Memory Bank sync: Update activeContext.md, progress.md                │
│                                                                              │
│  5. Cursor updates (optional): Propose new patterns to .cursor/           │
│                                                                              │
│  All artifacts now persisted for next session ✅                           │
└─────────────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼ (Next session)
           ┌──────────────────────────────────────────────────────┐
           │    CONTEXT RESTORATION (/ctx)                        │
           ├──────────────────────────────────────────────────────┤
           │  /ctx reads:                                         │
           │  - activeContext.md (current feature + phase)       │
           │  - rfc.md (feature specification)                   │
           │  - tasks.md (active tasks)                          │
           │  - archive/ (historical features)                   │
           │                                                      │
           │  Result: Full context restored 🎯                   │
           │  Ready to: Continue work or start new feature       │
           └──────────────────────────────────────────────────────┘
```

---

## File Dependencies & References

### Hierarchy

```
RFC
├─ Execution Plan (3 steps)
│
└─→ Tasks (3-5 tasks derived from RFC steps)
    ├─ Task created with RFC link: ../rfc.md§1
    ├─ Files listed (created/modified)
    ├─ Test coverage target: 90%
    ├─ Code examples included
    │
    └─→ GitHub Issue (Manual creation)
        ├─ Link to RFC in issue body
        ├─ PR created: Fixes #123
        ├─ Code implemented
        ├─ Tests pass: 94%
        │
        └─→ Phase Result (phase-result.md)
            ├─ Files: exact paths created/modified
            ├─ Flow: implementation diagram
            ├─ Coverage: 94%
            ├─ RFC alignment: validated
            ├─ GitHub Issue: #123 (linked)
            │
            └─→ Archive (archive/feature-name-2026-03-18/)
                ├─ RFC: final specification
                ├─ ADR: decisions made
                ├─ R&D: research findings
                ├─ Reflection: learnings
                └─ Ready for: future reference
```

### Cross-References

```
memory-bank/
│
├─ RFC (what to build)
│  ├─ Referenced by: tasks.md (RFC§X links)
│  ├─ Updated by: phase-result.md (alignment check)
│  └─ Archived in: archive/feature-name/rfc.md
│
├─ ADR (how to build)
│  ├─ Referenced by: tasks.md (ADR decision links)
│  ├─ Validated by: phase-result.md (ADR decisions confirmed)
│  └─ Archived in: archive/feature-name/adr.md
│
├─ R&D (why - research)
│  ├─ Referenced by: tasks.md (R&D findings links)
│  ├─ Applied and validated: phase-result.md (research confirmed)
│  └─ Archived in: archive/feature-name/rnd.md
│
├─ Tasks (what to do)
│  ├─ Input: RFC Execution Plan (PHASE 2)
│  ├─ Output: GitHub Issues (manual creation)
│  ├─ Status: Tracked in activeContext.md
│  ├─ Progress: Updated in progress.md
│  └─ Final: Reflected in phase-result.md
│
├─ Phase Result (outcome summary)
│  ├─ Shows: Files created/modified (exact paths)
│  ├─ Shows: Test coverage %
│  ├─ Shows: Implementation flow
│  ├─ Links: RFC, ADR, R&D (validation)
│  ├─ Links: GitHub Issue (#123)
│  ├─ Links: Git commits
│  └─ Input to: archive snapshot + reflection
│
└─ Archive (historical snapshots)
   ├─ Contains: RFC, ADR, R&D, Phase Result, Reflection
   ├─ Used by: /ctx (context restoration)
   └─ Purpose: Reference for future work
```

---

## Data Flow: From RFC to Result

```
┌──────────────────────────────────────┐
│     RFC.md (Specification)           │
│  - Problem Statement                 │
│  - Execution Plan (RFC§1, §2, §3)   │
│  - Success Criteria                  │
│  - Architecture                      │
└──────────┬───────────────────────────┘
           │
           │ PHASE 2: /plan derives tasks
           │
           ▼
┌──────────────────────────────────────┐
│     tasks.md (Microtasks)            │
│  TASK #1:                            │
│  - RFC Link: ../rfc.md§1             │
│  - Files: [list]                     │
│  - Test Target: 90%                  │
│  - Code Examples                     │
│                                      │
│  TASK #2:                            │
│  - RFC Link: ../rfc.md§2             │
│  - Files: [list]                     │
│  - Test Target: 90%                  │
└──────────┬───────────────────────────┘
           │
           │ Manual: Create GitHub Issues
           │
           ▼
┌──────────────────────────────────────┐
│   GitHub Issues (#123, #124, #125)   │
│  Issue #123:                         │
│  - Title from tasks.md               │
│  - Body: RFC link + Files + Tests    │
│  - Labels: feat/[name]               │
└──────────┬───────────────────────────┘
           │
           │ PHASE 3: Implementation
           │ PR created: "Fixes #123"
           │
           ▼
┌──────────────────────────────────────┐
│   Code Implementation (PHASE 3)      │
│  - Files implemented per tasks.md    │
│  - Tests written: 94% coverage       │
│  - RFC updated concurrently          │
│  - ADR decisions finalized           │
│  - R&D validated                     │
│                                      │
│  PR merged → Issue closes ✅         │
└──────────┬───────────────────────────┘
           │
           │ After implementation complete
           │
           ▼
┌──────────────────────────────────────────────────────┐
│   phase-result.md (Outcome View)                     │
│  - What was built                                    │
│  - Files created/modified (exact paths from tasks)  │
│  - Test coverage: 94%                               │
│  - Implementation flow (diagram)                     │
│  - RFC alignment: ✅ Execution Plan matched         │
│  - ADR validation: ✅ Decisions confirmed           │
│  - R&D applied: ✅ Research findings used           │
│  - GitHub Issue: #123 (linked)                      │
│  - Git commits: abc123d, def456a                    │
└──────────┬───────────────────────────────────────────┘
           │
           │ PHASE 4: Archive
           │
           ▼
┌──────────────────────────────────────────────────────┐
│  archive/feature-name-2026-03-18/ (Snapshot)        │
│  ├─ rfc.md (completed specification)               │
│  ├─ adr.md (finalized decisions)                   │
│  ├─ rnd.md (validated research)                    │
│  ├─ phase-result.md (outcome summary)              │
│  ├─ reflection.md (learnings captured)             │
│  └─ Ready for: Next session context restoration    │
└──────────────────────────────────────────────────────┘
```

---

## Who Uses What

### Developer (Implementation)

**Read**:
- ✅ `rfc.md` — What to build (Execution Plan)
- ✅ `tasks.md` — How to split work
- ✅ GitHub Issue #123 — Detailed requirements

**Write**:
- ✅ Code files (create per tasks.md)
- ✅ PR with "Fixes #123"
- ✅ Tests (90%+ coverage)

**Output**:
- ✅ Merged PR (automatic issue close)
- ✅ Updated RFC (if implementation deviates)

---

### Tech Lead (Review)

**Read**:
- ✅ `rfc.md` — Overall design
- ✅ `adr.md` — Tech decisions
- ✅ `rnd.md` — Research findings
- ✅ GitHub Issue + PR — Code + tests
- ✅ `phase-result.md` — Outcome summary

**Review**:
- ✅ Does implementation match RFC?
- ✅ Quality: tests, naming, patterns
- ✅ Performance impact
- ✅ RFC/ADR/R&D updated?

---

### Team (Tracking)

**View**:
- ✅ GitHub Issues (label: `phase-3-result`)
- ✅ `phase-result.md` (what shipped)
- ✅ `archive/` (historical patterns)

**Report**:
- ✅ Issues closed this sprint
- ✅ Test coverage %
- ✅ Files changed
- ✅ Performance impact

---

### Future Developer (Context)

**Restore**:
```bash
/ctx  # Loads from memory-bank/
```

**Access**:
- ✅ `archive/feature-name/` — Past feature details
- ✅ `rfc.md` — Similar features specifications
- ✅ `decisionLog.md` — Project decisions
- ✅ `.cursor/templates/` — Code patterns

---

## Quick Lookup: Finding Information

| Need | Where to Look |
|------|---------------|
| **What to build** | `rfc.md` (Execution Plan) |
| **How to split work** | `tasks.md` (TASK #1-5) |
| **Task details** | GitHub Issue #123 |
| **Implementation & tests** | GitHub PR #456 |
| **What was built** | `phase-result.md` (outcome summary) |
| **Files created** | `phase-result.md` (Files section) |
| **Test coverage %** | `phase-result.md` (Test Coverage Report) |
| **Tech decisions** | `adr.md` or `decisionLog.md` |
| **Research findings** | `rnd.md` |
| **Past features** | `archive/` (snapshots) |
| **Session status** | `activeContext.md` (phase + checklist) |
| **Time tracking** | `progress.md` (session duration) |
| **Git commits** | `phase-result.md` (commits linked) |

---

## Integration Points

### ✅ Connected

```
RFC ←→ Tasks ←→ GitHub Issues ←→ PRs ←→ Phase Result ←→ Archive
 ↓      ↓           ↓             ↓        ↓              ↓
Specs   Work  Centralized    Implementation  Outcome   Historical
        Items Tracking      Tracking        Summary    Reference
```

### ✅ Traceable

```
RFC§1 (step) → TASK #1 (what to do) → Issue #123 (requirement)
           → PR #456 (implementation) → phase-result.md (outcome shown)
           → archive/feature/ (stored for reference)
```

### ✅ Retrievable

```
Next session: /ctx reads activeContext.md
           → Finds: feature-name in archive/
           → Loads: RFC + ADR + R&D + phase-result
           → Developer: Ready to continue work
```

---

## File Sizes & Performance

| File | Size | Load Time |
|------|------|-----------|
| `rfc.md` | 2-5 KB | <1ms |
| `tasks.md` (5 tasks) | 8-12 KB | <1ms |
| `phase-result.md` | 15-20 KB | <5ms |
| Single archive snapshot | 30-50 KB | <10ms |
| Total memory-bank/ | ~150 KB | <100ms |

**Total context restore time**: ~100ms (negligible)

---

## Related Documentation

- **Memory Bank README**: `README.md` (main guide)
- **GitHub Issues Guide**: `github-issues-guide.md` (integration details)
- **Skills**: `.cursor/skills/carelink-4phase-workflow/` (workflow reference)
- **Phase Result Template**: `phase-result.md` (outcome example)
- **Tasks Format**: `tasks.md` (GitHub Issues compatible)
