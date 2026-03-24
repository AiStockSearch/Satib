# Snapshot: rnd-searchable-list-modal-keyboard-behavior

Source: `memory-bank/creative/rnd-searchable-list-modal-keyboard-behavior.md`

## Goal
Определить устойчивое keyboard-поведение для длинного списка в `SearchableListModal`.

## Compared Approaches
- Wrapper-first compensation.
- Screen-level viewport compensation (selected).
- Pure KeyboardAvoidingView.

## Recommendation
- Выбран screen-level viewport compensation: дает лучший контроль над last-item visibility и safe-area header stability.
