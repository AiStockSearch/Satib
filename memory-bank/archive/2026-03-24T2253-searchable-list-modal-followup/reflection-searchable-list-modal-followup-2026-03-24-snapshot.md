# Snapshot: reflection-searchable-list-modal-followup-2026-03-24

Source: `memory-bank/reflection/reflection-searchable-list-modal-followup-2026-03-24.md`

## Summary
- Выполнен follow-up по `SearchableListModal` для keyboard viewport stability и multi-select regrouping.
- Зафиксирован контейнер и убрано двойное keyboard-компенсирование.
- В `multi` режиме добавлены `Выбрано` / `Не выбрано` и deterministic порядок.

## Challenges
- Конфликт keyboard-логики wrapper + screen приводил к flicker/layout drift.
- На разных устройствах полезная высота при клавиатуре отличается, потребовалась адаптивная математика.

## Lessons
- Для bottom-sheet стабильнее изменять viewport списка, а не двигать весь контейнер.
- Должен быть единый source of truth для keyboard compensation.

## Open Risks / Next Steps
- `M7` (callback-contract hardening) остается pending.
- Нужен device-level smoke pass для Android и разных iPhone.
