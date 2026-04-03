# Active Context

**Active task_id:** `home-tech-debt-resilience-2026-04-03`  
**Status:** `/build` M1–M5 выполнены (2026-04-03); M6 perf — backlog  
**Last Updated:** 2026-04-03

## Текущий фокус

Эпик **Home техдолг**: разрыв require-cycles (`homeChrome` + типы для `HomeBlocksRenderers`), уникальное имя внутреннего маршрута (`HomeFeed` и т.п.), RNTL по RFC resilient, опционально perf.

## План (кратко)

Детали и микротаски M1–M6: `memory-bank/tasks.md` → секция **Active task**, подзаголовки **Анализ кода** и **Microtasks**.

## Следующий шаг

1. **`/build`** — M1→M4 (импорты + навигация), M5 (тесты RFC), M6 по возможности.
2. После merge — при необходимости ADR «home chrome constants module» + патч RFC resilient (import boundaries).

## Ссылки

- Задача: `memory-bank/tasks.md`
- RFC resilient: `memory-bank/rfc/rfc-home-resilient-loading-block-states-2026-03-27.md`
