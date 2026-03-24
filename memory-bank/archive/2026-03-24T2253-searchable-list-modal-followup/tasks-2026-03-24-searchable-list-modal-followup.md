# Snapshot: tasks (searchable-list-modal-followup)

Source: `memory-bank/tasks.md` (task-scoped snapshot)

## Task
- SearchableListModal follow-up: keyboard viewport + multi-select regrouping

## Microtasks Status
- M1 ✅ reproducible long-list keyboard fixture
- M2 ✅ safe-area aware clamp / header visibility
- M3 ✅ dedicated list scroll region + adaptive list max-height
- M4 ✅ integration/fixture tests for keyboard viewport
- M5 ✅ deterministic multi regrouping (selected top)
- M6 ✅ section labels `Выбрано` / `Не выбрано`
- M7 ⏳ pending: callback/contract edge-cases (`onChangeSelection`/`onSubmitSelection`)
- M8 ✅ fixture matrix + smoke updates
- M9 ✅ final validation pass + docs sync

## Archive Note
- Архив выполнен как checkpoint: реализация UX стабилизации завершена, незакрытый `M7` вынесен в backlog как отдельная high-priority задача.
