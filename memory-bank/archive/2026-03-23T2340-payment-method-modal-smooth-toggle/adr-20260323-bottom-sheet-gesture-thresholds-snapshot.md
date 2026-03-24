# ADR Snapshot: bottom-sheet-gesture-thresholds

Source: `memory-bank/decisions/adr-20260323-bottom-sheet-gesture-thresholds.md`

- Status: Accepted
- Decision:
  - add `activeOffsetY([-12, 12])`
  - add `failOffsetX([-20, 20])`
- Goal: avoid CTA tap interception by pan gesture while preserving swipe-close UX.
