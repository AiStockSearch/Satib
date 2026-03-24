# R&D Snapshot

Source: `memory-bank/creative/rnd-universal-search-modal-runtime-tradeoffs.md`

```md
Recommendation: external orchestration in connected + presentational modal.
Findings: requestId-based latest-only guard closes stale response race;
no-op analytics adapter keeps event contract ready for real SDK.
Future: extract shared hook `useRemoteSearchModal`.
```
