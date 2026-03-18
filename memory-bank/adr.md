# ADR: Architecture Decision Record

**Status**: 🔴 Empty (Created when RFC has open technical choices)  
**Created**: —  
**Last Updated**: —  
**Relates to RFC**: `memory-bank/rfc.md`

## Decision Title

*What technical choice is being decided?*

Example: "Should state for Feature X be managed in Redux or React Context?"

---

## Context

*Why is this decision needed? What factors influence the choice?*

- Performance requirements
- Team experience / familiarity
- Integration constraints
- Timeline / complexity trade-offs

---

## Considered Options

### Option A: [Name]

**Pros:**
- Advantage 1
- Advantage 2

**Cons:**
- Disadvantage 1
- Disadvantage 2

**Effort**: Low / Medium / High

---

### Option B: [Name]

**Pros:**
- Advantage 1
- Advantage 2

**Cons:**
- Disadvantage 1
- Disadvantage 2

**Effort**: Low / Medium / High

---

### Option C: [Name]

**Pros:**
- Advantage 1
- Advantage 2

**Cons:**
- Disadvantage 1
- Disadvantage 2

**Effort**: Low / Medium / High

---

## Decision

**✅ CHOSEN**: [Option]

**Rationale:**
- Why this option over others
- Alignment with project standards
- Risk mitigation

**Trade-offs Accepted:**
- What we're giving up
- Why it's acceptable

---

## Implementation Details

*How will this be implemented?*

```typescript
// Code patterns, examples, constraints
export interface DecisionPattern {
  property: string;
}
```

**Code Location**: `src/path/to/implementation`

**Related Files**:
- `src/file1.ts`
- `src/file2.tsx`

---

## Validation

*How will we verify this decision was the right choice?*

- Metric 1: Target value (e.g., render time < 200ms)
- Metric 2: Target value (e.g., bundle size +5%)
- Feedback: Monitor for issues post-launch

---

## Follow-up Decisions

*If this ADR reveals new choices:*

- ❓ NEW: Description → Create new ADR for this

---

## Status Timeline

- 📝 **CREATED**: Date
- 🔄 **IMPLEMENTED**: Date
- ✅ **VALIDATED**: Date (post-launch metrics confirm choice)
- 📊 **LEARNINGS**: Link to `/reflect` if revisited later

## Notes

- Link to related ADR/RFC/R&D
- References to benchmarks, research, or documentation
