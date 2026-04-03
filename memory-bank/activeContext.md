# Active Context

**Active task_id:** `home-tech-debt-resilience-2026-04-03`  
**Status:** VAN complete → ожидается `/plan`  
**Last Updated:** 2026-04-03

## Текущий фокус

Эпик **Home техдолг**: убрать require-cycles вокруг Home, развести имена маршрутов в стеке, привести UX загрузки к `rfc-home-resilient-loading-block-states-2026-03-27.md`, опционально — приоритет/lazy для fan-out на cold start.

## Следующий шаг

1. **`/plan`** — микротаски и порядок изменений (рекомендуемый порядок: граф импортов → `AppNavigator` / `types` → resilient loading → perf).
2. Затем **`/build`** по чеклисту.
3. RFC для resilient уже есть; при существенных открытиях по import-graph — патч секции в том же RFC или ADR-набросок.

## Ссылки

- Задача: `memory-bank/tasks.md` → секция **Active task (VAN 2026-04-03)**
- RFC resilient: `memory-bank/rfc/rfc-home-resilient-loading-block-states-2026-03-27.md`
- Предыдущий эпик Home: `memory-bank/reflection/reflection-home-requests-integration-2026-04-03.md`
