# Tasks & Backlog (GitHub Issues Format)

**Status**: 🔴 Empty (Ready for PHASE 2 PLAN)  
**Updated**: 2026-03-18  
**Relates to RFC**: `memory-bank/rfc.md`  
**Discovery Source**: `[discovered-by: van|build|reflect|archive]`

---

## Active Tasks (This Sprint)

*Ordered by dependency; max 2-hour scope per task. Ready for `gh issue create`*

---

### TASK #1: [Feature Name]

**Type**: `feature` | **Scope**: 1-2 hours | **Depends on**: None  
**RFC Section**: RFC§1 | **Discovered by**: `[discovered-by: van]`

**Labels** (GitHub):
```yaml
- feat/[feature-name]
- L1  # Complexity
- phase-3-result
```

#### Problem & Context
- Problem statement from RFC§1
- Business value / user impact
- Related feature / spike

#### Acceptance Criteria
- [ ] Subtask 1.1: Description
- [ ] Subtask 1.2: Description  
- [ ] Tests passing: Jest coverage ≥ 90%
- [ ] RFC updated (if implementation deviates)
- [ ] Code reviewed

#### Files Involved

**Created**:
```
src/features/[feature]/index.ts
src/features/[feature]/connected.ts
src/features/[feature]/screen.tsx
src/features/[feature]/__tests__/screen.test.tsx
src/store/slices/[slice].ts (new)
```

**Modified**:
```
src/navigation/stack.ts (added route)
src/types/index.ts (added interfaces)
```

**Related Documentation**:
- **RFC**: [`../rfc.md§1`](../rfc.md#section-1) (Problem Statement, Execution Plan)
- **ADR**: [`../adr.md#State-Management`](../adr.md#decision-state-management) (Tech choice: Redux)
- **R&D**: [`../rnd.md#Performance`](../rnd.md#research-performance) (Findings on rendering perf)

#### Test Coverage

**Unit Tests** (`src/features/.../screen.test.tsx`):
```typescript
✅ Renders with props
✅ User tap/interaction handlers
✅ Redux state selectors
✅ Loading state UI
✅ Error state UI
✅ Edge cases
```

**Target Coverage**: 90% | **Current**: [pending]

**Test Commands**:
```bash
npm test -- src/features/[feature]/__tests__/screen.test.tsx
npm test -- --coverage src/features/[feature]/
```

#### Implementation Flow

```
User Action (E.g., Tap Button)
  ↓
Redux Action: dispatch(action())
  ↓
Async Thunk: API call to backend
  ↓
Loading State: UI shows spinner
  ↓
Success: dispatch(action.fulfilled())
  ↓
Redux State: data normalized in store
  ↓
Selector: useSelector(selectData)
  ↓
Component Re-render: Display data
  ↓
Output: User sees result
```

#### Code Example

**Redux Slice** (`src/store/slices/[slice].ts`):
```typescript
export const fetchData = createAsyncThunk(
  '[feature]/fetchData',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/endpoint');
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);
```

**Connected Component** (`src/features/.../connected.ts`):
```typescript
import { useSelector, useDispatch } from 'react-redux';
import { fetchData, selectData } from '../../store/slices/[slice]';

export const Connected = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectData);
  
  return (
    <Screen 
      data={data}
      onAction={() => dispatch(fetchData())}
    />
  );
};
```

**Table-Driven Tests** (`__tests__/screen.test.tsx`):
```typescript
describe('FeatureScreen', () => {
  const testCases = [
    { state: 'empty', data: null, expect: 'spinner' },
    { state: 'filled', data: mockData, expect: 'content' },
    { state: 'error', error: 'Failed', expect: 'error message' },
  ];
  
  test.each(testCases)('renders $state state', ({ data, expect }) => {
    render(<Screen data={data} />);
    expect(screen.getByTestId('content')).toHaveTextContent(expect);
  });
});
```

#### Definition of Done
- [ ] Code written following Triple-Split pattern
- [ ] Tests passing with ≥90% coverage
- [ ] Code reviewed (`reviewed-by: @username`)
- [ ] RFC updated (if assumptions changed)
- [ ] ADR finalized (no TBD choices)
- [ ] Merged to main
- [ ] Commit message: `feat(feature-name): [description]`

**GitHub Issue Creation**:
```bash
gh issue create \
  --title "[Feature Name]" \
  --label "feat/[feature-name],L1,phase-3-result" \
  --body-file - << 'EOF'
**RFC**: rfc.md§1
**Files Created**: src/features/...
**Test Coverage**: 90%
**Status**: Ready for implementation
EOF
```

---

### TASK #2: [Feature Name 2]

**Type**: `feature` | **Scope**: 1-2 hours | **Depends on**: TASK #1  
**RFC Section**: RFC§2

**[Same structure as TASK #1]**

---

### TASK #3: [Feature Name 3]

**Type**: `feature` | **Scope**: 1-2 hours | **Depends on**: None  
**RFC Section**: RFC§3

**[Same structure as TASK #1]**

---

## Backlog (Future Sprints)

**Deferred Work** `[defer-to-sprint-2]`:
- [ ] [Task Name] — `[discovered-by: build]`
      - Description: Discovered during implementation
      - Scope: 2-4 hours
      - RFC Section: —

**Won't Fix** `[wontfix: reason]`:
- [ ] [Task Name] — Out of scope / unclear value
      - Reason documented

---

## Completed Tasks (Archive)

✅ **[Completed Feature]** (Completed: 2026-03-18)
- **Files**: `src/features/...`, `src/store/slices/...`
- **Test Coverage**: 95%
- **Commits**: `abc123def456`, `def456abc789`
- **GitHub Issues**: Fixes #123
- **Related Docs**: RFC§X, ADR-Decision, RND-Finding

---

## Summary Statistics

| Metric | Value |
|--------|-------|
| **Total Tasks** | X |
| **In Progress** | X |
| **Completed** | X |
| **Avg Test Coverage** | X% |
| **Files Created/Modified** | X |
| **Git Commits** | X |
| **GitHub Issues** | #123, #124, #125 |

---

## Local Workflow (Primary) 

**Status**: ✅ Active  
**See**: [`LOCAL-WORKFLOW.md`](./LOCAL-WORKFLOW.md) for complete local guide

### Workflow: RFC → Tasks (Local) → Implementation

**PHASE 1-2**: Create specs locally
```
/van → /step1-4 → /generate_rfc → /sync_rfc → /plan

Output: memory-bank/rfc.md, memory-bank/tasks.md
```

**PHASE 3**: Developer implements
```
Read: tasks.md (what to build, which files)
Code: Create files per tasks paths  
Test: 90%+ coverage
Commit: git commit -m "feat(name): ..."
```

**PHASE 4**: Archive & learn
```
/reflect → reflection-*.md
/archive → memory-bank/archive/  
Done: Ready for next session
```

### Quick Workflow

```bash
# Session start: Restore context
/ctx

# Read requirements
cat memory-bank/rfc.md
cat memory-bank/tasks.md

# Implement (per tasks.md files list)
git checkout -b feature/auth-task
echo "src/features/auth/..."  # Create per tasks

# Commit with semantic message
git commit -m "feat(auth): implement authentication"

# Phase complete
/reflect && /archive && /debrief
```

---

## GitHub Issues Integration (Optional/Future)

**When to activate**: Team needs centralized tracking on GitHub.com

**See**: [`github-issues-guide.md`](./github-issues-guide.md) for integration details

For now, work locally in `tasks.md` and use git commits for tracking.

---

## Process Notes

**Backlog Tags**:
- `[discovered-by: van]` — PHASE 1 intake
- `[discovered-by: build]` — PHASE 3 implementation discovery
- `[discovered-by: reflect]` — PHASE 4 learning
- `[discovered-by: archive]` — Historical pattern

**Task Scope Rule**: ≤ 2 hours; if larger, split into subtasks

**Test Coverage Minimum**: 90% for feature code, 100% for utils

**File Naming**:
- Feature: Triple-Split pattern (`index.ts`, `connected.ts`, `screen.tsx`)
- Tests: Co-located in `__tests__/` directory
- Redux: `src/store/slices/[name].ts`

---

## Related Documents

- **Phase Result**: [`phase-result.md`](./phase-result.md) (outcome + flow + coverage summary)
- **RFC**: [`rfc.md`](./rfc.md) (what to build)
- **ADR**: [`adr.md`](./adr.md) (how to build)
- **R&D**: [`rnd.md`](./rnd.md) (research findings)
- **Progress**: [`progress.md`](./progress.md) (time tracking)
- **Skills**: [`../.cursor/skills/carelink-4phase-workflow/`](../.cursor/skills/carelink-4phase-workflow/)
