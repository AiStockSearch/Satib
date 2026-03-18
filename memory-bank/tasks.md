# Tasks & Backlog

**Status**: 🔴 Empty (Ready for PHASE 2 PLAN)  
**Updated**: 2026-03-18  
**Relates to RFC**: `memory-bank/rfc.md`  
**Discovery Source**: `[discovered-by: van]` or `[discovered-by: build]` or `[discovered-by: reflect]`

---

## Active Tasks (This Sprint)

*Ordered by dependency; max 2-hour scope per task*

### 1. [Task Name] `[discovered-by: van]`
- **Scope**: 1-2 hours
- **Depends on**: None / Task X
- **RFC Section**: RFC§1 (Execution Plan step)

**Acceptance Criteria**:
  - [ ] Subtask 1.1: Description
  - [ ] Subtask 1.2: Description
  - [ ] Tests: Jest coverage for logic
  - [ ] Code: Component implemented + styled

**Definition of Done**:
  - Code reviewed (`reviewed-by: @username`)
  - Tests passing
  - Merged to main

---

### 2. [Task Name] `[discovered-by: van]`
- **Scope**: 1-2 hours
- **Depends on**: Task 1
- **RFC Section**: RFC§2

**Acceptance Criteria**:
  - [ ] Subtask 2.1: Description
  - [ ] Subtask 2.2: Description
  - [ ] Tests: Jest coverage

**Definition of Done**:
  - Code reviewed
  - Tests passing
  - Merged to main

---

### 3. [Task Name] `[discovered-by: van]`
- **Scope**: 1-2 hours
- **Depends on**: None
- **RFC Section**: RFC§3

**Acceptance Criteria**:
  - [ ] Subtask 3.1: Description
  - [ ] Tests: Integration tests

**Definition of Done**:
  - Code reviewed
  - Tests passing
  - Merged to main

---

## Backlog (Future Sprints)

*Lower priority work discovered during implementation*

- [ ] [Deferred Task] `[discovered-by: build]` `[defer-to-sprint-2]`
      - Description: Work not in RFC but found during implementation
      - Estimated scope: 2-4 hours
      
- [ ] [Won't Fix] `[wontfix: out-of-scope]`
      - Description: Why not addressing this
      
---

## Completed Tasks

*Archive of finished work*

- ✅ [Completed Task] (Date completed)
      - Merged commit: `abc123def456`
      - Test coverage: 95%

---

## Process Notes

**Backlog Tags**:
- `[discovered-by: van]` — From initial PHASE 1 VAN intake
- `[discovered-by: build]` — From PHASE 3 implementation discovery
- `[discovered-by: reflect]` — From PHASE 4 reflection learnings
- `[discovered-by: archive]` — From archived patterns
- `[defer-to-sprint-X]` — Intentionally deferred beyond current sprint
- `[wontfix: reason]` — Explicitly won't address; reason documented

**Task Workflow**:
1. Created in PHASE 1 or discovered in PHASE 3
2. Ordered & scoped in PHASE 2 (`/plan`)
3. Implemented in PHASE 3 (`/build` + `/testify`)
4. Validated in PHASE 4 (`/reflect`)

**Scope Rule**: Each task ≤ 2 hours; if larger, split into subtasks

---

## Summary Stats

- **Total Tasks**: X
- **In Progress**: X
- **Completed**: X
- **Backlog**: X
- **Won't Fix**: X

---

## Related Documents

- RFC: `memory-bank/rfc.md` (Execution Plan)
- ADR: `memory-bank/adr.md` (Technical decisions)
- R&D: `memory-bank/rnd.md` (Research findings)
- Progress: `memory-bank/progress.md` (Session tracking)
