# ADR Snapshot

Source: `memory-bank/decisions/adr-20260324-universal-search-modal-runtime-integration.md`

```md
# ADR-20260324: Universal Search Modal Runtime Integration
## Status
Accepted
## Decision
- latest-only guard реализован во внешнем connected (`Advertisement.connected`).
- добавлен no-op analytics adapter `searchModalAnalytics`.
- `SortingModal` сохранен как compat-обертка над `SearchableListModal`.
```
