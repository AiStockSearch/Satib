# Snapshot: ADR-20260323 advertisement sorting modal client runtime

Source: `memory-bank/decisions/adr-20260323-advertisement-sorting-modal-client-runtime.md`

## Decision
Выбран client-side sorting через:
- `AdvertisementSortKey`
- mapping `optionId -> sortKey`
- pure helper `sortAdvertisements`
- optional sortable fields (`createdAt`, `score`, `hasPhoto`)

## Alternatives
- server-side sorting via query params
- client-side sorting (chosen)
- hybrid migration path

## Consequence
Быстрый UX rollout и высокая тестируемость; риск рассинхронизации при будущем переходе на API pagination.
