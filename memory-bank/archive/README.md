# Archive

**Purpose**: Store historical snapshots of completed features for context restoration in future sessions.

---

## Structure

Each completed feature gets a dated snapshot:

```
archive/
├── feature-name-2026-03-18/
│   ├── rfc.md              # Feature specification
│   ├── adr.md              # Architecture decisions (if any)
│   ├── rnd.md              # Research findings (if any)
│   ├── feature-structure.md # Component tree + interfaces
│   ├── reflection.md       # PHASE 4 learning capture
│   └── metadata.json       # Snapshot metadata (optional)
│
├── other-feature-2026-02-15/
│   ├── rfc.md
│   ├── adr.md
│   └── ...
```

---

## Archived Features

### 1. eslint-prettier-ts-config-2026-03-18 ✅
**Feature**: Production-ready ESLint 9, Prettier 3, and TypeScript 5.9 setup  
**Status**: Complete and production-ready  
**Duration**: ~80 minutes (PHASE 1-4)  
**Contents**:
- `INDEX.md` — Complete feature summary and quick reference
- `DECISIONS.md` — 3 ADRs (flat config, StyleSheet pattern, font loading)
- `CONFIGURATIONS.md` — Technical reference for all 7 config files
- `README.md` — Archive overview and usage guide

**Key Outcomes**:
- ✅ 6 configuration files created (115 lines)
- ✅ 5 source files modified to pass linting/typing
- ✅ All checks passing (0 errors, 0 warnings, 0 type errors)
- ✅ Pre-commit hook infrastructure operational
- ✅ Team-ready with 5 npm scripts

**Git Reference**: Commit `8552cfa` contains all changes  
**Complexity**: L2 (Configuration + Integration)

**How to Reference This Feature**:
```bash
# View the commit
git show 8552cfa

# Restore from session
/ctx archive:eslint-prettier-ts-config-2026-03-18

# Read full documentation
cat memory-bank/archive/eslint-prettier-ts-config-2026-03-18/INDEX.md
```

---

## When to Archive

**Trigger**: After `/archive` command completes in PHASE 4

**Pre-requisites**:
- ✅ All implementation complete (`rfc.md` up-to-date)
- ✅ Reflection document written (`reflection-*.md`)
- ✅ ADR finalized (if was created)
- ✅ R&D documented (if was created)
- ✅ Git commits created

---

## How to Create Archive

### Manual Process (when `/archive` command available)

```bash
/archive
# Creates snapshot in archive/<feature-name>-<date>/
# Includes: rfc.md, adr.md, rnd.md, feature-structure.md, reflection.md
```

### For Now (Manual Archival)

1. Create folder: `archive/<feature-name>-2026-03-18/`
2. Copy final versions of:
   - `rfc.md` → `archive/feature-name-2026-03-18/rfc.md`
   - `adr.md` → `archive/feature-name-2026-03-18/adr.md` (if exists)
   - `rnd.md` → `archive/feature-name-2026-03-18/rnd.md` (if exists)
   - Feature structure doc
   - Reflection document
3. Create `archive/<feature-name>-2026-03-18/metadata.json`:
   ```json
   {
     "feature": "Feature Name",
     "date": "2026-03-18",
     "complexity": "L2",
     "duration_hours": 6,
     "commits": ["abc123def456"],
     "status": "complete",
     "learnings_url": "reflection.md"
   }
   ```

---

## Accessing Archived Context

### At Session Start

Run `/ctx` command to restore context:

```bash
/ctx
# Reads last active feature from activeContext.md
# Loads RFC/ADR/RND from current or archived location
# Restores phase state and active tasks
```

### Manual Access

If `/ctx` not available:

1. Check `activeContext.md` for current feature
2. If feature is in `archive/`, read relevant snapshot file
3. Load into context for next session

---

## Archive Contents Reference

| File | Contains | When to read |
|------|----------|--------------|
| `rfc.md` | Feature spec + Execution Plan | Session start; understanding requirements |
| `adr.md` | Architecture decisions | When decision needs to be revisited/updated |
| `rnd.md` | Research findings + constraints | When evaluating similar features |
| `feature-structure.md` | Component tree + interfaces | When extending feature or related work |
| `reflection.md` | Learnings + patterns established | When reflecting on process; extracting wisdom |

---

## Maintenance

### Cleanup Policy

- Keep archives for all completed features (no auto-deletion)
- Archive size: ~50-100 KB per feature (typical)
- Total archive size: Size grows over project lifetime (reference for future work)

### Organization

As archives grow, consider organizing by year:

```
archive/
├── 2026-Q1/
│   ├── feature-name-2026-03-18/
│   └── other-feature-2026-02-15/
├── 2026-Q2/
│   └── ...
```

---

## Patterns & Wisdom Extraction

**Quarterly Review**: Extract generalizable patterns from archives:

- ✅ Which architectural patterns appeared in multiple features?
- ✅ What debugging patterns were reused?
- ✅ What technologies/libraries proved most valuable?
- ✅ What process improvements helped delivery?

**Action**: Update `.cursor/rules/` or `.cursor/templates/` with established patterns

---

## Example Snapshot

```
archive/auth-flow-2026-03-18/
├── rfc.md
│   Problem: User authentication needed
│   Design: JWT + Redux token storage
│   Execution Plan: 4 steps
│
├── adr.md
│   Decision: JWT vs Session tokens
│   Chosen: JWT for mobile app
│
├── feature-structure.md
│   Components: LoginScreen → AuthSlice → API
│   Interfaces: User, Token, AuthState
│
├── reflection.md
│   Learned: Token refresh timing is critical
│   Pattern: Use Redux middleware for interceptors
│
└── metadata.json
   {
     "feature": "Auth Flow",
     "complexity": "L2",
     "duration_hours": 5,
     "status": "complete"
   }
```

---

## Context Restoration Example

**At next session start**:

1. Run `/ctx` → Reads `activeContext.md` → Finds last feature
2. Last feature's snapshot is in `archive/auth-flow-2026-03-18/`
3. Cursor loads `rfc.md` to understand feature
4. Shows `reflection.md` learnings for context
5. Developer continues related work with full context restored 🎯

---

## Related

- **Decision Log**: `decisionLog.md` (tracks decisions across all features)
- **Active Context**: `activeContext.md` (current session state)
- **Skills**: `.cursor/skills/carelink-4phase-workflow/` (workflow reference)
