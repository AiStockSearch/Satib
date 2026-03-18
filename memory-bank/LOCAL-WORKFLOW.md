# LOCAL Workflow Guide

**Quick Start**: Local development using `memory-bank/` files and git commits for tracking. No GitHub.com issues needed.

**Status**: ✅ Production-ready  
**Alternative**: See `github-issues-guide.md` if you need centralized GitHub tracking later

---

## Quick Session Pattern

```bash
# Session Start
/ctx                               # Restore Memory Bank context

# Work through phases
/van → /step1-4 → /generate_rfc   # PHASE 1: Create specification
/plan                              # PHASE 2: Derive tasks
/build → /testify → implement      # PHASE 3: Build + test
/reflect && /archive && /debrief   # PHASE 4: Learn & snapshot

# Session End
git commit -m "feat(name): ..."    # Persist to git
```

---

## PHASE 1: IDEA (Specification)

### Goal
Document **what** will be built before writing any code.

### Files
- **Input**: User story / feature request
- **Output**: `rfc.md`, `adr.md` (optional), `rnd.md` (optional)

### Command Sequence

```bash
/van                 # Create backlog entry
/step1-4             # Gather requirements interactively
/generate_rfc        # Create RFC with Execution Plan
/sync_rfc            # Persist to memory-bank/rfc.md
```

### Result
`rfc.md` contains:
- **Problem Statement**: What's broken?
- **Execution Plan**: Steps 1, 2, 3, ... (detailed)
- **Success Criteria**: Testable outcomes
- **Architecture**: Files to create/modify

### Example

```bash
$ /van
Feature: Add Authentication

$ /step1-4
Q: What types of auth?
A: JWT + refresh tokens

Q: Which files change?
A: src/features/auth/, src/middleware/, src/store/

$ /generate_rfc
[Creates RFC with structure]

$ /sync_rfc
✓ Saved to memory-bank/rfc.md
```

---

## PHASE 2: PLAN (Task Derivation)

### Goal
Convert RFC Execution Plan into ordered, concrete microtasks.

### Files
- **Input**: `rfc.md` (Execution Plan)
- **Output**: `tasks.md` (GitHub Issues format)

### Command Sequence

```bash
/plan                # Interactive task derivation
```

### Result
`tasks.md` contains:
- **TASK #1, #2, #3, ...** — Ordered microtasks (≤ 2 hours each)
- **Files**: Exact paths to create/modify
- **RFC Link**: Which Execution Plan step this task covers
- **Success Criteria**: Acceptance conditions
- **Test Coverage Target**: 90%+

### Example task from `tasks.md`

```markdown
### TASK #1: JWT Token Service

**Type**: Core Feature  
**Scope**: Create token generation/validation  
**RFC Link**: RFC§1 (JWT Service Setup)  
**Files Created**:
- `src/features/auth/service/tokenService.ts`
- `src/features/auth/service/__tests__/tokenService.test.ts`

**Success Criteria**:
- [ ] Token generated with 1-hour expiry
- [ ] Validation rejects expired tokens
- [ ] Tests cover 90%+ of service code

**Code Example (Redux Action)**:
```typescript
// src/store/auth/actions.ts
export const requestToken = createAsyncThunk(
  'auth/requestToken',
  async (creds: Credentials, { rejectWithValue }) => {
    try {
      return await tokenService.generateToken(creds);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);
```
```

---

## PHASE 3: RESULT (Implementation)

### Goal
Write code using RFC and tasks as guides. Keep RFC/ADR/R&D concurrent with implementation.

### Files
- **Input**: `tasks.md` (what to build), `rfc.md` (how it fits together)
- **Output**: Working code + updated `rfc.md` + `phase-result.md`

### Workflow

```bash
# 1. Pre-flight check
/build               # Ensures RFC/ADR/RND exist; shows backlog

# 2. Create test stubs (test-first)
/testify             # Generate Jest + RNTL test templates
# → Start tests with example structure; keep them failing
git checkout -b feature/auth

# 3. Implement per tasks.md
# Read: memory-bank/tasks.md (ordered list of files)
# Code: Create each file in order
#   src/features/auth/service/tokenService.ts (from TASK #1)
#   src/features/auth/types.ts
#   src/store/auth/actions.ts
#   ... (per tasks.md)
# Test: Run tests as you go; reach 90%+ coverage

# 4. Update RFC/ADR/R&D concurrently
# - RFC: Did Execution Plan match reality? Update it.
# - ADR: Tech decisions become concrete; add rationale
# - R&D: Document findings from implementation

# 5. Commit incrementally
git add src/features/auth/service/
git commit -m "feat(auth): add JWT token service

- Generates HS256-signed tokens (1hr expiry)
- Validates token structure and claims
- 94% test coverage (24 tests)

Files: service/tokenService.ts, __tests__/tokenService.test.ts
RFC Link: RFC§1 - JWT Service Setup
"

# 6. Continue until PHASE 3 complete
/reflect             # Check if code matches RFC
```

### Results
After PHASE 3, you have:
- ✅ Working, tested code
- ✅ Updated `rfc.md` (Execution Plan reflects reality)
- ✅ Finalized `adr.md` (tech decisions locked)
- ✅ Documented `rnd.md` (research applied)
- ✅ Git commits linking to tasks

### Directory Example

```
src/features/auth/
├── index.ts              # Public API
├── connected/
│   └── LoginScreen.tsx   # Redux-connected component
├── screen/
│   ├── LoginScreen.tsx   # Presentational component
│   └── __tests__/
│       └── LoginScreen.test.tsx
├── service/
│   ├── tokenService.ts
│   └── __tests__/
│       └── tokenService.test.ts
└── types.ts
```

---

## PHASE 4: DOCS (Learning & Archive)

### Goal
Capture learnings and create snapshot for future reference.

### Files
- **Input**: Completed implementation + updated RFC/ADR/R&D
- **Output**: Reflection + archive snapshot

### Command Sequence

```bash
/reflect             # Interactive reflection capture
# → Write what went well, what was hard, decision rationale
# → Generates: memory-bank/reflection-<date>.md

/archive             # Create timestamped snapshot
# → Copies: rfc.md, adr.md, rnd.md, reflection → archive/<feature>-<date>/
# → Future sessions can reference complete picture

/debrief             # Sync Memory Bank with session work
# → Updates: activeContext.md, progress.md, decisionLog.md
# → Prepares for next session

git commit -m "docs(auth): PHASE 4 complete - reflection captured"
```

### Outputs

```
memory-bank/
├── reflection-2024-01-15.md          # Learnings from session
├── archive/
│   └── auth-feature-2024-01-15/      # Complete snapshot
│       ├── rfc.md                     # Executed plan
│       ├── adr.md                     # Decisions made
│       ├── rnd.md                     # Research findings
│       └── reflection.md              # Session learnings
└── decisionLog.md                     # Updated with new decisions
```

### Reflection Template

```markdown
# Reflection: Auth Feature (2024-01-15)

## What Went Well
- JWT service straightforward to implement
- Redux middleware pattern clear
- Tests easy to write with React Testing Library

## What Was Hard
- Token refresh flow required ADR consultation
- Expo SecureStore availability limited on web
- Test setup time unexpected

## Decisions Made
- Use HS256 (symmetric) for simplicity (vs RS256)
- Store refresh token in Expo SecureStore only
- Web platform uses in-memory storage with warning

## For Next Session
- SecureStore timing improved
- Consider token rotation on app startup
- Document WebView limitations in ADR
```

---

## Integration with Git

### Commit Message Pattern

```bash
git commit -m "feat(auth): implement JWT token service

- Generates HS256-signed tokens (1-hour expiry)
- Validates tokens against secret key
- 94% test coverage (24 unit tests)

Files: src/features/auth/service/tokenService.ts (+187 lines)
RFC: rfc.md § Execution Plan Step 1
Task: tasks.md #1
Test: src/features/auth/service/__tests__/ (+180 lines)
"
```

### Branch Pattern

```bash
git checkout -b feature/<task-name>    # Per task in tasks.md
git push origin feature/<task-name>    # Before PHASE 4
git checkout main                      # After PHASE 4 archive
```

---

## File Reference

### Session Start (Restore Context)

```bash
# Open your terminal
/ctx

# This reads memory-bank files and displays:
# - Current feature (RFC filename)
# - Recent tasks (tasks.md summary)
# - Previous reflection (what was learned)
# - Git status (recent commits, branch)
```

### During Work

```bash
# Check requirements
cat memory-bank/rfc.md              # Specification
cat memory-bank/tasks.md            # Task list + files

# Check decision rationale
cat memory-bank/adr.md              # Tech decisions
cat memory-bank/rnd.md              # Research findings

# Track session progress
cat memory-bank/activeContext.md    # What phase are we in?
cat memory-bank/progress.md         # Time tracking, summary
```

### After Implementation

```bash
# Capture outcome
cat memory-bank/phase-result.md     # Test coverage, flow, metrics

# View learnings
cat memory-bank/reflection-*.md     # Previous session notes
ls memory-bank/archive/             # Previous feature snapshots
```

---

## GitHub Issues (Optional/Future)

If you later need centralized tracking:

```bash
# See github-issues-guide.md for integration
# Example: export tasks to GitHub Issues

gh issue create --title "TASK #1: JWT Token Service" \
  --label "feat/auth,L1,phase-3-result" \
  --body "$(grep -A 10 'TASK #1' memory-bank/tasks.md)"
```

---

## Summary

| Phase | Input | Command | Output | Duration |
|-------|-------|---------|--------|----------|
| **1: IDEA** | Story | /van, /plan, /generate_rfc | rfc.md | 1-2 hrs |
| **2: PLAN** | RFC | /plan | tasks.md | 30 min |
| **3: RESULT** | Tasks | /build, /testify, code | Working code + RFC updates | 4-8 hrs |
| **4: DOCS** | Output | /reflect, /archive | Reflection + snapshot | 30 min |

---

## Next Steps

- **Start feature**: `mkdir memory-bank && /van`
- **See examples**: Check `tasks.md` for task templates
- **Restore session**: `cd your-project && /ctx`
- **Questions?**: Review `README.md` or `.cursor/skills/carelink-4phase-workflow/SKILL.md`
