# Snapshot: R&D advertisement sorting modal

Source: `memory-bank/creative/rnd-advertisement-sorting-modal.md`

## Compared Approaches
1. Server-side sorting only
2. Client-side sorting in connected + pure helper (chosen)
3. Hybrid migration

## Recommendation
Использовать client-side sorting на текущем этапе и сохранить UI contract.  
При вводе real API pagination перейти к server-side canonical sorting.
