# RFC: GitHub Issues Log Automation

**Task ID**: `github-issues-log-automation`  
**Date**: 2026-03-23  
**Source**: `memory-bank/github-issues-completed-work-2026-03-23.md`  
**Status**: Proposed -> In use

## Problem / Goal

Нужно стандартизировать процесс формирования GitHub-ready задач из фактически выполненной работы, чтобы не собирать вручную данные из чата, git-истории и Memory Bank.

Цель:
- иметь один документ-источник правды по выполненным задачам;
- уметь обновлять его целиком и инкрементально;
- фиксировать для каждой задачи: заголовок, что делает, для чего нужен, тесты, Cosmos, ссылки на файлы/коммиты, статус покрытия.

## Non-goals

- Автоматическое создание GitHub issues без явного запроса пользователя.
- Автоматический git commit/push.
- Генерация фиктивного test coverage процента без реального отчета.

## Scope

В scope:
- команда `/.issues-log`;
- документ `memory-bank/github-issues-completed-work-<date>.md`;
- state файл `memory-bank/.issues-log-state.json`;
- режимы `full`, `state:save`, `since:last`, `gh:prepare`.

Вне scope:
- CI workflow и GitHub Actions интеграция (можно добавить отдельным RFC).

## User Flow

```mermaid
flowchart TD
  A["/issues-log full"] --> B["Скан: git + memory-bank + code zones"]
  B --> C["Сбор Epic -> Issue -> Subtasks"]
  C --> D["Обновление github-issues-completed-work-<date>.md"]
  D --> E["Обновление .issues-log-state.json"]
  E --> F["Готово"]

  G["/issues-log since:last"] --> H["Чтение .issues-log-state.json"]
  H --> I["Скан изменений после lastCommitSha"]
  I --> J["Обновление только delta-блоков"]
  J --> E
```

## State Machine

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> FullBuild: /issues-log full
  Idle --> SaveState: /issues-log state:save
  Idle --> IncrementalBuild: /issues-log since:last
  FullBuild --> WriteDoc
  IncrementalBuild --> WriteDoc
  WriteDoc --> UpdateState
  SaveState --> UpdateState
  UpdateState --> Idle
```

## Integration Points

- **Git history**:
  - `git log --oneline -n N`
  - для incremental: `git log <lastCommitSha>..HEAD`
- **Memory Bank sources**:
  - `memory-bank/archive/**/README.md`
  - `memory-bank/rfc/*.md`
  - `memory-bank/reflection/*.md`
  - `memory-bank/decisionLog.md`, `progress.md`, `activeContext.md`
- **Code zones**:
  - `satib/screens/**`
  - `satib/components/**`
  - `satib/core/**`
  - `satib/navigation/**`
  - `satib/wrapper/**`

## Data Contracts

### Output document card schema

Каждая карточка в issues-логе должна иметь:
- `Название`
- `Заголовок issue`
- `Что делает`
- `Для чего нужен`
- `Подзадачи`
- `Тесты`
- `React Cosmos`
- `Ссылки`
- `Статус покрытия`

### State file schema

`memory-bank/.issues-log-state.json`

```json
{
  "lastRunAt": "ISO-8601",
  "lastCommitSha": "full git sha",
  "targetDoc": "memory-bank/github-issues-completed-work-YYYY-MM-DD.md",
  "mode": "state:save | full | since:last"
}
```

## Error Model

- **State file missing** + `since:last`:
  - fallback на `full`, затем создать state.
- **`lastCommitSha` not found**:
  - fallback на `full`.
- **Coverage report missing**:
  - ставить `N/A (нужен pnpm test --coverage)`.
- **No new commits/files** в incremental:
  - оставить документ без изменений, обновить только `lastRunAt`.

## Logging / Observability

Для выполнения команды логировать шаги в ответе:
- какой режим запущен (`full`/`since:last`/`state:save`);
- какие источники прочитаны;
- сколько карточек добавлено/обновлено;
- обновлен ли state.

Без логирования секретов и персональных данных.

## Test Plan

- **Command behavior checks**:
  - `state:save` создает корректный state-файл.
  - `since:last` обновляет только изменения после baseline.
  - `full` пересобирает документ.
- **Content quality checks**:
  - карточки содержат все обязательные поля;
  - нет дублей карточек по смыслу;
  - ссылки на файлы/коммиты валидны.
- **Negative checks**:
  - отсутствующий state;
  - битый state JSON;
  - отсутствующий coverage report.

## Execution Plan

1. Поддерживать и развивать команду `/.issues-log` как основной интерфейс.
2. Поддерживать state baseline через `state:save` или автоматическое обновление после `full/since:last`.
3. Выполнять `since:last` после каждого блока новых коммитов.
4. Перед публикацией в GitHub использовать `gh:prepare` для генерации CLI-команд.
5. По необходимости расширить RFC отдельным разделом CI-автоматизации.
