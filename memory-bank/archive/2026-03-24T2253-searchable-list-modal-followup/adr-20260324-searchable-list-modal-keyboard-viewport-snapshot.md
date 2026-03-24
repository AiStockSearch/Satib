# Snapshot: adr-20260324-searchable-list-modal-keyboard-viewport

Source: `memory-bank/decisions/adr-20260324-searchable-list-modal-keyboard-viewport.md`

## Decision
- Принята стратегия: keyboard handling для `SearchableListModal` сосредоточить в screen-level list viewport.
- Контейнер модалки фиксирован по высоте; при клавиатуре уменьшается доступная высота `FlatList` + добавляется нижний padding.

## Alternatives
- Wrapper-first компенсация (отклонено: риск flicker и конфликт с screen logic).
- KeyboardAvoidingView-only (отклонено: недостаточный контроль long-list поведения).

## Consequences
- Плюсы: стабильный header/close, видимые нижние элементы.
- Минусы: пока локальная реализация без shared helper.
- Риск: `M7` callback edge-cases пока не закрыт.
