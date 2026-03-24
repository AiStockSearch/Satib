# RFC Snapshot

Source: `memory-bank/rfc/rfc-universal-search-modal-2026-03-24.md`

## Summary

Вынести `SortingModal` в универсальную модалку поиска с единым UX и поддержкой local/remote data paths.

## Key Decisions

- Новый reusable компонент `SearchableListModal`.
- `SortingModal` сохраняется как compat-адаптер.
- Remote orchestration остается во внешнем connected-слое.

## Core Acceptance Criteria

- backward compatibility для `SortingModal`;
- `single` + `multi` режимы;
- loading/empty/error states;
- integration tests на modal semantics и remote callbacks;
- race-safe behavior для remote query.
