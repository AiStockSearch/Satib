# Memory Bank

**Purpose**: Session-persistent context storage for the Carelink Mobile 4-phase development workflow.

**Core Principle**: All critical project context survives across development sessions via persistent files in `memory-bank/` directory.

---

## Quick Start

### At Session Start
```bash
/ctx    # Restores previous session context from Memory Bank files
```

### During Feature Work
- **PHASE 1 (IDEA)**: Populate `rfc.md`, `adr.md`, `rnd.md`
- **PHASE 2 (PLAN)**: Populate `tasks.md` with microtasks
- **PHASE 3 (RESULT)**: Keep RFC/ADR/R&D concurrent with implementation
- **PHASE 4 (DOCS)**: Create reflection + archive snapshot

### At Session End
```bash
/debrief       # Syncs Memory Bank with session work
/archive       # Creates snapshot for future reference
```

---

## File Index

### Active Session Files

| File | Purpose | Phase | Format | Status |
|------|---------|-------|--------|--------|
| `rfc.md` | Feature specification + Execution Plan | IDEA→RESULT | Markdown | Template |
| `adr.md` | Architecture Decision Record | IDEA→RESULT | Markdown | Template |
| `rnd.md` | Research & Discovery findings | IDEA→RESULT | Markdown | Template |
| `tasks.md` | Microtasks + GitHub Issues format | PLAN→RESULT | GitHub Issues | Template |
| `phase-result.md` | PHASE 3 outcome + flow + test coverage | RESULT | Report view | Template |
| `activeContext.md` | Current session state | ALL | Markdown | Template |
| `progress.md` | Session time tracking + summary | ALL | Markdown | Template |
| `decisionLog.md` | Project-wide decision history | ALL | Markdown | Template |

### Integration & Tracking

| File | Purpose | Contents |
|------|---------|----------|
| `LOCAL-WORKFLOW.md` | **PRIMARY**: Local development guide | Quick start + PHASE 1-4 steps + examples |
| `github-issues-guide.md` | **Optional/Future**: GitHub integration | RFC → Tasks → Issues → PRs → Archive |
| `archive/` | Historical feature snapshots | RFC/ADR/RND/reflection per feature |
| `archive/README.md` | Archive usage guide | How to store & restore context |

---

## Workflows

### ✅ PRIMARY: LOCAL Workflow

**Status**: Active — Use this for daily development  
**See**: [`LOCAL-WORKFLOW.md`](./LOCAL-WORKFLOW.md)

Work entirely within `memory-bank/` files using git commits for tracking:

```bash
PHASE 1 (IDEA)     → /van, /plan → rfc.md, adr.md
PHASE 2 (PLAN)     → /plan → tasks.md (what to build)
PHASE 3 (RESULT)   → /build, /testify → implement + update RFC
PHASE 4 (DOCS)     → /reflect, /archive → snapshots + learnings
```

**Key files for LOCAL workflow**:
- `rfc.md` — Specification (what to build)
- `tasks.md` — Task list + file paths (which files, what changes)
- `phase-result.md` — Outcome summary + test coverage
- Git commits — Track implementation progress

---

### 🟡 FUTURE: GitHub Issues Integration (Optional)

**Status**: Optional — Activate when team needs centralized tracking  
**See**: [`github-issues-guide.md`](./github-issues-guide.md)

For larger teams, export `tasks.md` to GitHub Issues:

```bash
tasks.md (LOCAL)  →  GitHub Issues (gh create)  →  PRs  →  Archive
```

**When to use**:
- Team collaboration needed
- Need central issue view on GitHub.com
- Tracking across multiple repos

**Quick setup**:
```bash
# For each task create an issue:
gh issue create --title "TASK #1: [Name]" \
  --label "feat/[name],L2,phase-3-result"
```

---

### ✨ Phase Result Summary

**New `phase-result.md` shows**:
- ✅ What was built (outcome)
- ✅ Final implementation flow (with diagrams)
- ✅ Files created/modified (paths tracked)
- ✅ Test coverage report (backlog + breakdown)
- ✅ RFC alignment (execution plan match)
- ✅ ADR validation (decisions confirmed)
- ✅ R&D findings applied (research used)
- ✅ Git commits + PR link
- ✅ Performance metrics
- ✅ Known issues & TODOs

**Purpose**: Executive summary of PHASE 3 result
**When to use**: After code implementation completes

---

## Memory Bank in the Workflow

### PHASE 1: IDEA — Specification

**Goal**: Specification documents persist before implementation starts

```
Input: Feature request / user story
  ↓
/van                    → Create backlog entry
/step1-4                → Gather requirements
/generate_rfc           → Create RFC document
/sync_rfc               → Persist to rfc.md ✅
/generate_adr           → Create ADR if needed
/generate_rnd           → Create R&D if needed
  ↓
Output: rfc.md, adr.md, rnd.md (persisted)
```

**Outputs persist to**:
- `memory-bank/rfc.md` — Execution Plan + Success Criteria
- `memory-bank/adr.md` — Tech decisions (if exists)
- `memory-bank/rnd.md` — Research findings (if exists)

---

### PHASE 2: PLAN — Task Derivation

**Goal**: RFC Execution Plan converts to ordered microtasks

```
Input: RFC with Execution Plan
  ↓
/plan                   → Break plan steps into tasks
/plan-creative          → Explore architecture (optional)
/microtasks             → Detail acceptance criteria
  ↓
Output: tasks.md (persisted)
```

**Updates**:
- `memory-bank/tasks.md` — Ordered microtasks ≤ 2 hours scope
- `memory-bank/activeContext.md` — Phase state updated

---

### PHASE 3: RESULT — Implementation

**Goal**: Code changes reflect in RFC/ADR/R&D; task progress tracked

```
Input: Microtasks from tasks.md
  ↓
/build                  → Pre-flight: RFC/ADR/RND exist?
/testify                → Jest + RNTL tests
*Implementation*        → Code guided by RFC + tasks
Update RFC              → Reflect actual changes
Update ADR              → Finalize tech decisions
Update R&D              → Document findings
/feature-structure      → Document final component tree
  ↓
Output: RFC/ADR/RND updated + tested code
```

**Concurrent Updates**:
- `memory-bank/rfc.md` — Execution Plan updated as code evolves
- `memory-bank/adr.md` — TBD choices become concrete decisions
- `memory-bank/rnd.md` — Research validated / findings documented

---

### PHASE 4: DOCS — Learning & Archive

**Goal**: Capture learning; create snapshot for next session

```
Input: Completed implementation + updated RFC/ADR/RND
  ↓
/reflect                → Write reflection document
/archive                → Create timestamped snapshot
/commit-docs            → Git commits with narrative
/debrief                → Sync Memory Bank files
/change-cursor          → Propose Cursor updates (optional)
  ↓
Output: Reflection file + archive snapshot + updated Cursor rules
```

**Outputs**:
- `memory-bank/reflection-<date>.md` — Learning capture
- `memory-bank/archive/<feature>-<date>/` — Feature snapshot
- `memory-bank/activeContext.md` — Phase marked complete
- Updated `.cursor/` files (if patterns established)

---

## Context Restoration

### Session Start Pattern

```bash
1. Developer opens workspace
2. Run: /ctx
3. /ctx reads Memory Bank:
   - activeContext.md (current feature + phase)
   - rfc.md (feature spec)
   - tasks.md (active tasks)
   - archive/ (recent features for reference)
4. Context fully restored ✅
5. Continue from where you left off
```

### What Gets Restored

- ✅ Current feature name + complexity level
- ✅ Active phase (IDEA/PLAN/RESULT/DOCS)
- ✅ Phase-specific checklist + completed steps
- ✅ RFC with full specification + Execution Plan
- ✅ Tasks with progress
- ✅ Architecture decisions (ADR)
- ✅ Research findings (R&D)
- ✅ Blockers and pending decisions
- ✅ Time tracking + burn rate
- ✅ Git commits from previous session

---

## File Persistence Rules

### When to Persist

| Event | Action | Files |
|-------|--------|-------|
| `/sync_rfc` completes | Persist to file | rfc.md → memory-bank/ |
| `/generate_adr` completes | Persist to file | adr.md → memory-bank/ |
| `/generate_rnd` completes | Persist to file | rnd.md → memory-bank/ |
| `/plan` completes | Persist to file | tasks.md → memory-bank/ |
| Phase gate passed | Update context | activeContext.md |
| Session checkpoint | Update progress | progress.md |
| PHASE 4 complete | Create snapshot | archive/<feature>/ |

### File Survival Rules

- ✅ All `memory-bank/` files survive session → session
- ✅ Archive snapshots are permanent reference
- ✅ Running `/ctx` at session start restores everything
- ✅ No context lost between developer sessions

---

## Backlog Tagging System

Work items tagged by discovery source:

```markdown
- [ ] Task name [discovered-by: van|build|reflect|archive]
```

**Discovery Types**:
- `[discovered-by: van]` — From initial PHASE 1 intake
- `[discovered-by: build]` — Discovered during PHASE 3 implementation
- `[discovered-by: reflect]` — From PHASE 4 reflection/learning
- `[discovered-by: archive]` — From historical patterns (previous features)

**Status Tags**:
- `[defer-to-sprint-X]` — Intentionally deferred beyond current sprint
- `[wontfix: reason]` — Explicitly not addressing; reason documented

---

## Memory Bank Stats

### File Sizes (typical)

| File | Size |
|------|------|
| `rfc.md` | 3-5 KB |
| `adr.md` | 2-4 KB |
| `rnd.md` | 2-3 KB |
| `tasks.md` | 2-3 KB |
| `reflection-*.md` | 2-4 KB |
| `activeContext.md` | 1-2 KB |
| `progress.md` | 1 KB |
| Single archive snapshot | 10-15 KB |

**Total per feature**: ~20-30 KB

### Version Control

All `memory-bank/` files are tracked in git:
```bash
git add memory-bank/
git commit -m "docs(memory): update RFC + tasks for Feature X"
```

---

## Integration with Cursor / Copilot

### Automatic Loading

When you mention workflow keywords, the Memory Bank system auto-loads:
- "4-phase workflow" → System loads skills + Memory Bank context
- "RFC" or "ADR" → Cursor/Copilot reads context files
- Feature name → Searches `activeContext.md` for current work
- "restore context" → Triggers `/ctx` equivalent

### Manual Access

Files are human-readable markdown; can be read directly:

```bash
cat memory-bank/rfc.md          # Read current RFC
cat memory-bank/tasks.md        # Read microtasks
cat memory-bank/archive/*/      # Browse past features
```

---

## Best Practices

### Keep Files Concurrent

- RFC + ADR + R&D must stay synchronized
- If RFC changes, update related ADR/R&D
- No version conflicts (single source of truth per file)

### Checkpoint Regularly

- After each phase gate → Commit to git
- After discovery → Update backlog/decision log
- Before session end → Run `/debrief` + `/archive`

### Archive After Completion

- **Don't delete** RFC/ADR/RND/tasks after feature ships
- **Archive** them for future reference via `/archive` command
- **Pattern extraction**: Quarterly review of archives for reusable wisdom

### Use Tagging

- All backlog items tagged with `[discovered-by: X]`
- All deferred work tagged with `[defer-to-X]`
- All won't-fix items tagged with `[wontfix: reason]`

---

## Example Session

```
🔵 Session Start (2026-03-18 10:00)
   /ctx → Restores memory-bank/ context

🟡 PHASE 1 (10:05-10:45)
   /van → /step1-4 → /generate_rfc → /sync_rfc
   Output: rfc.md persisted
   Commit: "feat(rfc): auth feature specification"

🟡 PHASE 2 (10:45-11:15)
   /plan → /microtasks
   Output: tasks.md persisted
   Commit: "feat(tasks): auth microtasks derived"

🟡 PHASE 3 (11:15-15:00)
   /build → /testify → Code implementation
   Update RFC/ADR concurrent with code
   Commit: "feat(auth): implement JWT flow" (code)
   Commit: "docs(rfc): reflect actual implementation" (concurrent doc)

🟡 PHASE 4 (15:00-15:30)
   /reflect → /archive → /commit-docs → /debrief
   Output: reflection-2026-03-18.md + archive snapshot
   Commit: "docs(phase-4): auth feature complete + learnings"

🔵 Session End (15:30)
   All context persisted in memory-bank/
   Ready for next session: run /ctx to restore
```

---

## Troubleshooting

### Context Lost Between Sessions?

1. Check if `memory-bank/activeContext.md` exists
2. Check if files were committed to git
3. Run `/ctx` to attempt restoration
4. If `/ctx` not available, manually read `memory-bank/` files

### RFC Out of Sync with Implementation?

1. Read `rfc.md` → Understand intended design
2. Compare with actual code in `src/`
3. Update RFC to reflect reality (`/reflect` can help)
4. Create ADR entry for any design changes

### Can't Find Prior Feature Context?

1. Check `memory-bank/archive/` for historical snapshots
2. Search `decisionLog.md` for similar decisions
3. Review git history: `git log --all -- memory-bank/`

---

## Related docs

- **Skills**: `.cursor/skills/carelink-4phase-workflow/` (Workflow reference)
- **Commands**: `.cursor/skills/carelink-4phase-workflow/COMMANDS-REFERENCE.md` (Phase commands)
- **GitHub Issues Guide**: `memory-bank/github-issues-guide.md` (RFC → Issues → PRs)
- **Phase Result**: `memory-bank/phase-result.md` (PHASE 3 outcome view)
- **Archive**: `memory-bank/archive/README.md` (Context snapshots)
- **Workflow**: `.cursor/rules/isolation_rules/Core/commands-workflow.mdc` (Execution rules)
