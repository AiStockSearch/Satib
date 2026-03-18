# GitHub Issues Integration Guide (Optional/Future)

**Status**: 🟡 Optional - Use this when you want team-wide tracking on GitHub.com  
**Current Workflow**: ✅ LOCAL (memory-bank/) - See [`LOCAL-WORKFLOW.md`](./LOCAL-WORKFLOW.md) instead

**Purpose**: Reference guide for optional GitHub Issues integration with Carelink's 4-phase workflow.  
**When to Use**: When team grows or you need centralized GitHub tracking.

**Scope**: RFC → Tasks → GitHub Issues → PRs → Archive (Optional integration)

---

## Why GitHub Issues?

✅ **Centralized Tracking**: All work visible in one place  
✅ **GitHub Native**: Integrated with PRs and git  
✅ **Searchable**: Find issues / decisions by label, state, author  
✅ **Automated Workflow**: Close issues on PR merge  
✅ **Team Communication**: Comments + discussions on issues  

---

## Workflow: RFC → GitHub Issues

### PHASE 1 (IDEA): Plan Feature

```bash
# User creates RFC in /van intake flow
/van → Feature VAN intake
/step1-4 → Gather requirements
/generate_rfc → Create RFC = RFC.md
/sync_rfc → Persist to memory-bank/rfc.md
```

**Outcome**: `memory-bank/rfc.md` with Execution Plan steps

---

### PHASE 2 (PLAN): Derive Tasks

```bash
# AI creates microtasks from RFC Execution Plan
/plan → Reads RFC§ Execution Plan steps
        Converts to 1-2 hour tasks
        Outputs: memory-bank/tasks.md
```

**Outcome**: `memory-bank/tasks.md` with ordered tasks

**Task Format** (Ready for GitHub):
```markdown
### TASK #1: [Feature Name]
**Type**: feature | **Scope**: 1-2 hours | **Depends**: None
**RFC Section**: RFC§1

**Files Created**:
- src/features/...
- src/store/slices/...

**Related Docs**:
- RFC: ../rfc.md§1
- ADR: ../adr.md#Decision
- R&D: ../rnd.md#Research

**Test Coverage Target**: 90%
```

---

### Creating GitHub Issues from Tasks

#### Option A: Manual Creation (via UI)

1. Go to GitHub → Issues → New Issue
2. **Title**: Copy from task: `TASK #1: [Feature Name]`
3. **Labels**: Add labels
   - `feat/[feature-name]` (feature label)
   - `L1` or `L2` (complexity level)
   - `phase-3-result` (workflow stage)
4. **Body**: Copy task content from tasks.md
5. **Assignee**: @developer-name
6. **Milestone**: Sprint X (optional)

#### Option B: CLI Creation (via `gh`)

**Single Issue**:
```bash
gh issue create \
  --title "TASK #1: User Authentication" \
  --label "feat/auth,L2,phase-3-result" \
  --body "**RFC**: rfc.md§1
**Files**: src/features/auth/...
**Test Coverage**: 90%
**Status**: Ready"
```

**Bulk Issues** (from tasks.md):
```bash
# Parse tasks.md and create issues for each TASK
for i in {1..5}; do
  TITLE=$(grep "### TASK #$i:" memory-bank/tasks.md | sed 's/### TASK #[0-9]: //')
  gh issue create \
    --title "$TITLE" \
    --label "feat/component,phase-3-result"
done
```

---

## Workflow: Issues → Implementation (PHASE 3)

### Step 1: Assign Issue

```bash
# Assign to yourself
gh issue edit 123 --add-assignee @username

# View assigned to me
gh issue list --assignee @username
```

### Step 2: Create Branch from Issue

```bash
# Best practice: Branch name matches issue
git checkout -b feature/auth-task-123

# Or use GitHub CLI:
gh pr create --draft --base main --title "WIP: TASK #1: Auth"
```

### Step 3: Implement (Link Issue)

**In PR Description** (when opening PR):
```markdown
## Description
Implements TASK #1: User Authentication

**Fixes #123**  # This links to the GitHub issue

## Files Changed
- src/features/auth/screen.tsx
- src/store/slices/auth.ts
- src/features/auth/__tests__/...

## Test Coverage
- 15 tests
- Coverage: 94%

## Related Docs
- RFC: rfc.md§1
- ADR: adr.md#Auth-Strategy
```

**Why `Fixes #123`?**
- Automatically closes issue when PR merges
- Creates linkage between code and issue
- Shows issue history in GitHub

### Step 4: Code Review

```bash
# Push commits to branch
git push origin feature/auth-task-123

# Create PR
gh pr create \
  --draft \
  --title "[WIP] TASK #1: Auth" \
  --body "Fixes #123"

# Get review
gh pr review
```

**In PR**: Link issue, approve, test passing

### Step 5: Merge & Auto-Close

```bash
# Update branch
git pull origin main

# Merge PR
gh pr merge --squash --delete-branch

# GitHub auto-closes issue #123 ✅
```

**In GitHub**: Issue automatically marked as CLOSED

---

## Issue Labels Strategy

### Feature Labels

Label Format: `feat/<feature-name>`

Example:
```
feat/auth           # Authentication feature
feat/onboarding     # Onboarding flow
feat/payments       # Payment processing
feat/notifications  # Push notifications
```

### Complexity Labels

```
L1  - 30 min - 2 hours (small fix)
L2  - 2-6 hours (feature)
L3  - 1-3 days (complex feature)
L4  - 3+ days (platform work)
```

### Workflow Labels

```
phase-1-idea        # PHASE 1: IDEA (RFC/ADR/RND)
phase-2-plan        # PHASE 2: PLAN (microtasks)
phase-3-result      # PHASE 3: RESULT (implementation)
phase-4-docs        # PHASE 4: DOCS (reflect/archive)
```

### Status Labels

```
status/blocked      # Blocked by dependency
status/in-review    # In code review
status/done         # Completed
stale              # No activity, archive
```

### Type Labels

```
type/bug            # Bug fix
type/feature        # New feature
type/refactor       # Code refactor
type/infra          # Infrastructure / tooling
type/docs           # Documentation
```

---

## Searching & Filtering

### Lists

```bash
# All open phase-3 tasks
gh issue list --label "phase-3-result" --state open

# Show all for current sprint
gh issue list --milestone "Sprint 5"

# Assigned to me
gh issue list --assignee @username

# My review requests
gh pr list --search "review-requested:@username"
```

### Export / Report

```bash
# Export to CSV
gh issue list --label "phase-3-result" \
  --json number,title,state,createdAt,closedAt \
  --out csv > sprint-report.csv

# Count by complexity
gh issue list --label "L2" --json labels | wc -l

# Find stale issues (>30 days inactive)
gh issue list --limit 1000 \
  --search "updated:<2026-02-16" \
  --json number,title,updatedAt
```

---

## Issue Templates

### Template 1: Feature Task

Create `.github/ISSUE_TEMPLATE/feature-task.md`:

```markdown
---
name: Feature Task (Phase 3)
description: Implementation task from RFC
labels: [phase-3-result]
---

## RFC Reference
<!-- Link to RFC section -->
- RFC: [../memory-bank/rfc.md§X](../memory-bank/rfc.md)

## Files Involved

### Created
```
- src/...
- src/...
```

### Modified
```
- src/...
```

## Acceptance Criteria
<!-- Checklist from tasks.md -->
- [ ] Subtask 1
- [ ] Subtask 2
- [ ] Tests: 90%+ coverage
- [ ] Code reviewed
- [ ] RFC updated

## Test Coverage
Target: 90%

## Related Docs
- ADR: ../memory-bank/adr.md
- R&D: ../memory-bank/rnd.md

## Definition of Done
- [ ] All acceptance criteria met
- [ ] PR merged to main
- [ ] Commits with semantic messages
```

### Template 2: RFC Issue (Phase 1)

```markdown
---
name: RFC (Phase 1 - IDEA)
description: Create RFC for new feature
labels: [phase-1-idea]
---

## Feature Overview
<!-- Brief description -->

## Problem Statement
<!-- What problem does this solve? -->

## Success Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## Execution Plan
<!-- Numbered steps -->
1. Step 1
2. Step 2
3. Step 3

## Related Issues
<!-- Link to related work -->

## RFC File
<!-- Auto-generates memory-bank/rfc.md -->
```

---

## Automation & Workflows

### GitHub Actions: Auto-Close on Merge

Create `.github/workflows/auto-close-issues.yml`:

```yaml
name: Auto-close issues on PR merge

on:
  pull_request:
    types: [closed]

jobs:
  close-issues:
    if: github.event.pull_request.merged == true
    runs-on: ubuntu-latest
    steps:
      - name: Close linked issues
        uses: actions/github-script@v6
        with:
          script: |
            const { issue } = github.context.payload.pull_request.body;
            // Parse "Fixes #123" format and close
            if (issue) {
              github.rest.issues.update({
                owner: context.repo.owner,
                repo: context.repo.repo,
                issue_number: issue.number,
                state: 'closed'
              });
            }
```

### GitHub Actions: Add to Project

Create `.github/workflows/add-to-project.yml`:

```yaml
name: Add issues to project

on:
  issues:
    types: [opened, labeled]
  pull_request:
    types: [opened]

jobs:
  add-to-project:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/add-to-project@v0.5.0
        with:
          project-url: https://github.com/.../projects/1
          github-token: ${{ secrets.GITHUB_TOKEN }}
```

---

## Metrics & Reporting

### Team Dashboard (GitHub Projects)

Use GitHub Projects to visualize:
```
In Progress | Needs Review | Done
    ↓            ↓           ↓
  Issue 1    Issue 2      Issue 3
  Issue 4    Issue 5      Issue 6
```

**Create Board**:
1. Go to GitHub → Projects → New Project
2. Select Board layout
3. Add columns: Backlog, In Progress, Needs Review, Done
4. Auto-add issues by label `phase-3-result`

### Sprint Metrics

```bash
# How many tasks completed this sprint?
gh issue list --label "phase-3-result" \
  --state closed \
  --search "closed:>=2026-03-11" | wc -l

# Avg time to complete?
# (closedAt - createdAt) for closed issues

# What's blocking?
gh issue list --label "status/blocked"
```

---

## Best Practices

### Do's ✅
- ✅ Link every task to its RFC/ADR/R&D section in issue body
- ✅ Use labels for filtering: `feat/*`, `L*`, `phase-*`
- ✅ Write `Fixes #123` in PRs to auto-close issues
- ✅ Update issue with test coverage % in comments
- ✅ Tag reviewers: `@senior-dev` in PR description
- ✅ Archive issues to memory-bank/ after closing

### Don'ts ❌
- ❌ Create issue without linking RFC
- ❌ Using unclear titles (avoid: "Fix stuff")
- ❌ Leaving issues without labels
- ❌ Merging PR without linked issue
- ❌ Missing test coverage in issue checklist
- ❌ Leaving stale issues open (>2 weeks inactive)

---

## Integration with Memory Bank

**Linkage**:
```
GitHub Issue #123
  ↓
tasks.md (TASK #1)
  ↓
RFC §1 (defines what to build)
  ↓
PR with commits
  ↓
phase-result.md (outcome + flow + coverage)
  ↓
archive/ (snapshot for future reference)
```

**Flow**:
```
1. RFC created → memory-bank/rfc.md
2. Tasks derived → memory-bank/tasks.md
3. GitHub issues created → issue #123
4. PR opens → "Fixes #123"
5. Code merged → Issue closes
6. Reflection → phase-result.md
7. Archive → memory-bank/archive/feature-name/
```

---

## Commands Reference

```bash
# List all tasks for sprint
gh issue list --label "phase-3-result,L2"

# Create task as issue
gh issue create --title "TASK #1: Auth" --label "feat/auth,phase-3-result"

# Link to PR
gh pr create --title "Fixes #123"

# View issue
gh issue view 123 --web  # Opens in browser

# Close issue
gh issue close 123 --comment "Done in PR #456"

# Export for reporting
gh issue list --json number,title,state,labels,updatedAt > report.json
```

---

## Related Documentation

- **Tasks**: `memory-bank/tasks.md` (GitHub Issues format)
- **Phase Result**: `memory-bank/phase-result.md` (outcome view)
- **RFC**: `memory-bank/rfc.md` (what to build)
- **Skills**: `.cursor/skills/carelink-4phase-workflow/` (workflow reference)
