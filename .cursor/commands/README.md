# Memory Bank Commands

This directory contains Cursor 2.0 commands for the Memory Bank workflow.  
**Полная детализация (как работает система, промпты, все пути, команды):** см. **`.cursor/README.md`** в корне .cursor. Each command implements a specific phase with progressive rule loading. **Extended capabilities** (ADR, R&D, testify, proto, dockerize, debrief) are integrated as modes or subcommands within the existing workflow.

## Available Commands

### `/van` - Initialization & Entry Point
**Purpose:** Initialize Memory Bank, detect platform, determine task complexity, and route to appropriate workflows.

**Backlog:** If the task formulation (or user reference) matches an existing item in `## Backlog` in `memory-bank/tasks.md`, that item must be **closed** ([x] and optionally `→ взято в работу VAN, YYYY-MM-DD`). Rule: **Core/backlog-lifecycle.mdc**.

**Next steps:** Level 1 → `/build`; Level 2-4 → `/plan`

### `/plan` - Task Planning (standard)
**Purpose:** Create detailed implementation plans based on complexity level.

**After VAN (Level 2–4) два варианта:**
- **`/plan`** — стандартный план (шаги, файлы, зависимости; creative-фазы помечаются, при необходимости потом `/creative`).
- **`/plan creative`** — альтернатива: сначала creative-проход (варианты, выбор), затем план реализации с учётом решения. См. **`memory-bank/plan-and-plan-creative-sync.md`** (синхронность и когда что выбирать).

**Важно:** `/creative` может быть и **самостоятельной точкой входа** — сформулировать/уточнить задачу для VAN, затем VAN → Plan или Plan creative.

**Next steps:** Creative phases identified → `/creative`; otherwise → `/build`

### `/creative` - Design Decisions (Extended)
**Purpose:** Structured design exploration. Supports **three modes** based on the current task `type` in `memory-bank/tasks.md`:

| Task type in tasks.md        | Mode   | Output |
|-----------------------------|--------|--------|
| `type: architecture-decision` | **ADR** | `memory-bank/decisions/adr-{timestamp}.md` |
| `type: research-spike`      | **R&D** | `memory-bank/creative/rnd-{feature}.md` |
| (default)                   | **Standard** | `memory-bank/creative/creative-[feature_name].md` |

**Templates:** `.cursor/templates/adr_template.md`, `.cursor/templates/rnd_template.md`

**Examples:**
```
/creative
```
(With `type: architecture-decision` in the active task → generates ADR in `memory-bank/decisions/`.)

(With `type: research-spike` → generates R&D comparison in `memory-bank/creative/rnd-*.md`.)

**Next steps:** After all creative phases → `/build`

### `/build` - Code Implementation (with Subcommands)
**Purpose:** Implement planned changes, or run a **subcommand** to generate a specific artifact.

**Subcommands:**

| Invocation        | Action |
|-------------------|--------|
| `/build`           | Full implementation workflow (default) |
| `/build testify`  | Generate table-driven tests (TDT) for selected/current Go code; update `memory-bank/progress.md` |
| `/build proto`    | Generate/update `.proto` files **only when explicitly requested**; update `memory-bank/progress.md` |
| `/build dockerize`| Generate multi-stage Dockerfile and docker-compose.yml (non-root, healthchecks); update `memory-bank/progress.md` |
| `/build security-check` | Run `/agent check` before build; abort build if critical issues found |

**Examples:**
```
/build
/build testify
/build proto
/build dockerize
/build security-check
```

**Next steps:** After implementation or subcommand → `/reflect`

### `/reflect` - Task Reflection
**Purpose:** Structured reflection on completed implementation. **Mandatory outputs:**
- **ADR:** Create `memory-bank/decisions/adr-{timestamp}.md` — Architecture Decision Record по принятым в задаче решениям (context, options, decision, consequences).
- **R&D:** Create `memory-bank/creative/rnd-{feature}.md` — исследование/сравнение подходов по теме задачи (2–3 варианта, trade-offs, выводы).
- Reflection document: `memory-bank/reflection/reflection-[task_id].md`

**Recommended:** **Cursor update proposal** — `memory-bank/reflection/cursor-update-proposal-[task_id].md`: на основе задачи и анализа кода предложить обновления `.cursor` (правила, шаблоны, новые паттерны, исправления). Применяется командой **`/change-cursor`**.

**At the end**, runs **Memory Bank Synchronization (Debrief)** (progress, activeContext, decisionLog).

**Next steps:** → `/archive`; опционально → `/change-cursor` для применения предложений по правилам/шаблонам.

### `/change-cursor [rules | template | screen | profile]` — Update .cursor from proposals
**Purpose:** Применить или предложить изменения в `.cursor` на основе документов из рефлекта (cursor-update-proposal) или запроса пользователя.

| Subcommand | Action |
|------------|--------|
| `/change-cursor rules` | Добавить/обновить правила в `.cursor/rules/` (summary, уроки из proposal). |
| `/change-cursor template` | Добавить/обновить шаблоны в `.cursor/templates/` (screen, snippet, creative). |
| `/change-cursor screen` | Добавить/обновить шаблон экрана (Triple Split, connected/screen), уроки по кодовой базе. |
| `/change-cursor profile` | Предложить изменения «профиля» агента (роль, стандарты) в виде правил. |

**Input:** `memory-bank/reflection/cursor-update-proposal-*.md` (последний или указанный) или явный запрос пользователя.
**Next steps:** после применения — следующий `/van` подхватит новые правила.

### `/flow-check` — Validate User Flow vs Current App
**Purpose:** Проверить пользовательский путь (user flow) по текущему состоянию проекта и **агрегировать основные проблемы**.

- **Вход:** описание задачи или сценария (например: «Пользователь проходит онбординг, логинится и попадает в табы»). Без аргумента — запросить сценарий или взять из контекста.
- **Действие:** сопоставить с реализованными экранами и маршрутами (`app/`, `constants/router`), построить текущий user flow, проверить — работает ли сценарий; извлечь проблемы (категория, приоритет, действие).
- **Выход (standard):** вердикт (работает / частично / не работает), недостатки, что добавить, от чего отказаться, **список следующих экранов**. Отчёт: `memory-bank/flows/flow-check-{date}.md`. **Агрегация:** каждая найденная проблема добавляется в **`memory-bank/flows/aggregated-issues.md`** (без дубликатов по смыслу).

**Режимы:** `/flow-check standard|journey|architecture|security|integration|full ...`  
Дополнительно может создавать документы:
- journey (Customer Journey + UX): `memory-bank/flows/flow-check-journey-YYYY-MM-DD.md`
- architecture: `memory-bank/flows/flow-check-architecture-YYYY-MM-DD.md`
- integration hotspots: `memory-bank/flows/flow-check-integration-YYYY-MM-DD.md`
- security findings: `memory-bank/audit/flow-check-security-YYYY-MM-DD.md`

Подробнее: `.cursor/commands/flow-check.md`.

**Next steps:** при пробелах — использовать «Следующие экраны» и **aggregated-issues.md** как вход для `/van` → `/plan` → `/build`.

### `/archive` - Task Archiving
**Purpose:** Create archive documentation and update Memory Bank. **Mandatory before completing:**
- **Tests:** Ensure **unit tests** and **integration tests** exist for the implemented work; if not written in Build, write them in this phase. For Carelink: Jest + React Native Testing Library. Document in archive. (Documentation-only tasks: state in archive that no code tests apply.)

**Before completing**, runs **Debrief** (progress, activeContext, decisionLog).

**Next steps:** → `/van` (next task)

## Shortcut commands (prompt-based)

Standalone commands that run a focused prompt. Use when you want a quick result without the full Memory Bank phase.

| Command | Purpose |
|---------|--------|
| `/creative-analyze` | Analyze project architecture and documentation; propose creative design or optimization (R&D, scalability focus). |
| `/adr` | Generate an Architecture Decision Record: context, alternatives, decision, pros/cons. Output: `memory-bank/decisions/adr-{timestamp}.md`. |
| `/rnd` | Deep-dive research: compare 2–3 approaches in project context (RN/TS, infra, UX), trade-offs, recommendation. Output: `memory-bank/creative/rnd-{feature}.md`. |
| `/feature-structure` | Convert “feature skeleton” (files + screen/component/VM responsibilities) into a structured spec doc. Output: `memory-bank/docs/feature-structure-{YYYYMMDD}-{slug}.md`. |
| `/debrief` | Sync Memory Bank: update `progress.md`, `activeContext.md`, `decisionLog.md` from latest work. |
| `/testify` | Generate tests for selected/current **TypeScript/TSX** code (Jest + React Native Testing Library); behavior, edge cases, errors. |
| `/proto` | Generate/update gRPC `.proto` definitions (explicit request only). (Not used by Carelink by default.) |
| `/dockerize` | Generate production multi-stage Dockerfile and docker-compose; non-root, healthchecks. (Mobile app: EAS/Expo build preferred.) |
| `/issues-log` | Build/update GitHub-ready completed tasks log from git history + memory-bank + RFC/archive/reflection sources. Supports incremental sync: `state:save`, `since:last`, `full`, and `gh:prepare`. |

## Workflow hardening commands

Commands that make RFC/task context durable across sessions (reduce reliance on chat history):

| Command | Purpose |
|---------|--------|
| `/rfc-check` | Validate RFC completeness and self-contained context before continuing. |
| `/microtasks` | Convert RFC execution plan into atomic microtasks in `memory-bank/tasks.md` + backlog extraction. |
| `/commit-docs` | Commit `memory-bank/**` and `.cursor/commands/**` changes with a docs-scoped message. |

**Note:** `/creative` (full workflow), `/build testify`, `/build proto`, `/build dockerize` remain the Memory Bank–integrated variants. Use these shortcuts for one-off runs.

## Utility commands (outside main workflow)

### `/agent` - Security Agent Mode
**Purpose:** Manage security agent mode: initialize, run audits, update rules, quick check. **Does not** belong to the chain `/van` → … → `/archive`. Can be invoked at any time.

**Subcommands:**

| Invocation | Action |
|------------|--------|
| `/agent init` | Create `AGENT.md`, `.agentignore` in project root; scan for potential secrets (suggest adding paths to `.agentignore`); ensure `memory-bank/audit/`; update `memory-bank/activeContext.md` |
| `/agent audit` | Deep security audit: static code analysis, dependencies (e.g. OSV), Docker/Terraform/nginx configs; write report to `AGENT.md` and `memory-bank/audit/audit-{timestamp}.md`; update `memory-bank/progress.md` and optionally `activeContext.md` |
| `/agent update-rules` | Analyze latest audit report and create/update rules in `.cursor/rules/` (e.g. `agent-security.mdc`); update `memory-bank/decisionLog.md` |
| `/agent check` | Quick check (static analysis + secret patterns only). Exit code 1 if critical issues (for pre-commit/CI). |

**Programmatic use:** `node .cursor/commands/agent.js init|audit|update-rules|check`

**Examples:**
```
/agent init
/agent audit
/agent update-rules
/agent check
```

**Next steps:** After `init` run `audit` if needed; after `audit` run `update-rules` to refresh rules. Use `check` anytime or in `/build security-check`.

### `/security` - Check Security Agent Mode
**Purpose:** Verify and update agent security configuration. **Does not** belong to the chain `/van` → … → `/archive`.

**What it does:**
- **Deep research:** Uses Cursor docs and best practices (e.g. docs.cursor.com, cursor.com/docs) on Agent Security, `.cursorignore`, AGENTS.md/AGENT.md, and patterns for excluding secrets. Summarizes findings in a short report.
- **.cursorignore:** Reads or creates project-root `.cursorignore`; adds or updates patterns for `.env*`, credentials, keys, `**/private/**`, `**/secrets/**` using `.cursor/templates/cursorignore_security_defaults.md`.
- **AGENT.md / AGENTS.md:** Creates or updates the project agent doc; adds or refreshes a security section from `.cursor/templates/agent_security_snippet.md`.
- **.cursor/rules:** Creates or updates security-only rules (e.g. `security.mdc` or a security subsection): do not read/change ignored files, do not embed secrets, follow AGENT.md constraints.

**Usage:** Type `/security`. Optional: if `memory-bank/` exists, appends a short note to `memory-bank/progress.md` about the check and changed files.

## Что читать перед ключевыми командами

| Команда | Рекомендуемые чтения (Memory Bank и др.) |
|---------|------------------------------------------|
| **/plan** | `tasks.md`, `activeContext.md`, `projectbrief.md`, при экранах/flow — `flows/aggregated-issues.md`, `systemPatterns.md` |
| **/build** | `tasks.md`, при Level 3–4 — `creative/creative-*.md`, `style-guide.md` |
| **/reflect** | `tasks.md`, `progress.md`, при Level 3–4 — `creative/creative-*.md` |
| **/archive** | `tasks.md`, `reflection/reflection-*.md`, `progress.md`; при задачах по экранам/flow — `flows/aggregated-issues.md`, flow-check-*.md |

## Command Workflow

```
/van → /plan → /creative → /build → /reflect → /archive
  ↓       ↓        ↓         ↓         ↓          ↓
Level 1  Level   Level    Level    Level     Level
tasks    2-4     3-4      1-4      1-4       1-4
```

**Минимальная цепочка после `/generate_rfc`:**
- `/sync_rfc` → зафиксировать RFC в файл и синхронизировать с ADR/R&D
- `/rfc-check` → убедиться, что RFC self-contained (без зависимости от чата)
- `/microtasks` → разложить Execution Plan в `tasks.md` и пополнить Backlog
- `/commit-docs` → закоммитить все связанные документы (`memory-bank/**`, `.cursor/commands/**`)

### End-to-end Workflow by Command (Idea → Plan → Result)

Ниже — как каждая основная команда встраивается в инвариант **Idea → Plan → Definition of Result**:

- **`/van` (Idea intake)**
  - **Когда:** новая идея/эпик/фича или крупный пункт из Backlog.
  - **Читает:** при наличии `tasks.md`, `activeContext.md`.
  - **Пишет:** новую/обновлённую задачу в `tasks.md` (Idea, сложность, контекст).
  - **Idea:** формулирует эпик/задачу.
  - **Plan/Result:** ещё нет; при сложных задачах запускает RFC‑state machine.  
  - **Для backend-инфраструктуры (например, goserver A1.1–A1.2):** VAN фиксирует именно инфраструктурный объём (инициализация сервиса, skeleton транспортов, Docker, миграции) и **не расширяет задачу** на полные бизнес‑эндпоинты (auth, `/me`, ledger) — они попадают в Backlog.

- **RFC‑машина (`/step1_business … /generate_rfc`)**
  - **Когда:** задача не до конца понятна, есть вопросы по бизнес‑логике/архитектуре.
  - **Читает:** кодовую базу, Memory Bank (через ван‑правила).
  - **Пишет:** драфт RFC (Summary, Business Requirements, Scope & Impact, Data Contracts, Edge Cases).
  - **Idea:** зафиксирована и формализована.
  - **Plan:** появляется черновой Execution Plan.
  - **Result:** определён как `Edge Cases & Acceptance Criteria` (исходный DoD эпика).
  - **Для инфраструктурных backend‑эпиков (goserver / transports):**
    - Execution Plan ограничивается **инициализацией сервиса и ping/pong‑PoC’ами**, а не полными фичами:
      - HTTP: health + минимальный ping‑хэндлер (если описан в RFC).
      - gRPC: ping‑метод (`"ping" → "pong"`).
      - GraphQL: ping‑query/field.
      - WebSocket: простой pub/sub‑hub с проверкой доставки сообщения.
    - Acceptance Criteria обязаны явно включать:
      - `go run` / Docker Compose DoD.
      - наличие минимальных юнит‑/интеграционных тестов для каждого заявленного транспорта.
    - Любые **бизнес‑эндпоинты** (auth, `/me`, ledger, documents) описываются в RFC как **следующие эпики/подэпики** и помечаются для переноса в Backlog на этапе `/microtasks`, а не как часть текущего DoD.

- **`/sync_rfc` (RFC persistence & alignment)**
  - **Когда:** после первого `/generate_rfc` и после крупных архитектурных изменений.
  - **Читает:** `activeContext`, `tasks`, `projectbrief`, существующий RFC, ADR/RND/creative, `aggregated-issues`.
  - **Пишет:** `memory-bank/rfc/rfc-[task_id].md` с полным контекстом (включая User Flows, API Endpoints, Execution Plan).
  - **Idea:** закреплена в RFC.
  - **Plan:** Execution Plan в RFC становится источником правды.
  - **Result:** DoD (Acceptance Criteria) формализован; Result ещё не достигнут, но контракт понятен.

- **`/rfc-check` (RFC completeness)**
  - **Когда:** перед `/build` или после серии ADR/RND.
  - **Читает:** RFC + ADR/RND.
  - **Пишет:** при необходимости — дополнения/исправления в RFC.
  - **Idea/Plan/Result:** проверяет, что Idea/Plan/DoD достаточно полны для реализации.

- **`/microtasks` (Plan → tasks.md)**
  - **Когда:** после `/sync_rfc` (и, опционально, `/rfc-check`).
  - **Читает:** RFC Execution Plan, `tasks.md`.
  - **Пишет:** микротаски в `tasks.md` + Backlog для out-of-scope.
  - **Plan:** превращает план из RFC в операционный чеклист.
  - **Ограничения для инфраструктурных backend‑эпиков:**
    - Создаёт микротаски **только** по Execution Plan текущего RFC (инициализация сервиса, skeleton, ping/pong‑PoC, Docker/migrations), **не добавляя автоматически** задачи на реализацию всех описанных в RFC будущих эндпоинтов.
    - Все элементы RFC, помеченные как будущие эпики (например, A2–A5: auth, `/me`, ledger, documents, observability), складываются в **Backlog** (секция Backlog в `tasks.md`) и не попадают в чеклист текущего `/build`.
    - Для каждого микротаска прописывается явный **Definition of Done** (DoD) на уровне одной строки (что считается завершением этой микрозадачи).

- **`/build` (Implementation)**
  - **Когда:** когда есть план/микротаски и RFC.
  - **Читает:** `activeContext`, `tasks`, RFC, ADR/RND, `progress`.
  - **Пишет:** код/тесты + обновления `tasks.md`, `progress.md`, Backlog.
  - **Idea:** используется как цель.
  - **Plan:** исполняется; при необходимости уточняется через повторный `/plan`/`/plan creative`.
  - **Result:** технический результат (код + тесты) создаётся, но бизнес‑результат зафиксируется в `/reflect`.
  - **Для backend‑инфраструктуры:**
    - `/build` **обязан реализовать** все ping/pong‑PoC’ы и проверки работоспособности, заявленные в RFC/Execution Plan, а не оставлять их в виде шаблонов:
      - HTTP/REST health (и ping‑маршрут, если описан).
      - gRPC ping‑метод (in‑process тест, типа `"ping" → "pong"`).
      - GraphQL ping‑резолвер/поле.
      - WebSocket pub/sub‑hub с тестом доставки сообщения.
    - Для каждого транспорта минимум один тест:
      - юнит‑тест или in‑process интеграционный тест, который подтверждает, что skeleton реально работает.

- **`/flow-check` (Flow validation & test paths)**
  - **Когда:** когда нужно понять, как фактическое приложение реализует сценарий.
  - **Читает:** навигацию/экраны, иногда `tasks.md`, `aggregated-issues`.
  - **Пишет:** `flow-check-*.md` и обновляет `aggregated-issues.md`.
  - **Idea:** уточняет user flow.
  - **Plan:** даёт вход для задач и тестов.
  - **Result:** пока нет; но есть карта флоу и узких мест.

- **`/test-integration` (Integration test plan & artifacts)**
  - **Когда:** когда нужно системно покрыть функционал тестами (UI + Go).
  - **Читает:** RFC, `flow-check`, `tasks.md`, docs, существующие тесты.
  - **Пишет:** тест‑план и (по запросу) skeleton’ы тестовых файлов (fixtures, Jest/RNTL, Maestro, *_test.go).
  - **Plan:** детализирует тестовый план для DoD.
  - **Result:** часть Result (coverage) реализуется и позже оценивается в `/reflect`.

- **`/reflect` (Result, Insight, Next Epics)**
  - **Когда:** после завершения реализации по плану/DoD.
  - **Читает:** `tasks`, `progress`, creative, RFC, тестовые артефакты.
  - **Пишет:** reflection‑док, ADR/RND (если нужно), Cursor‑update‑proposal, обновления Backlog.
  - **Idea:** сравнивается исходная и фактическая.
  - **Plan:** оценивается, что сработало/нет.
  - **Result:** фиксируется Definition of Result (что реально получили, в т.ч. бизнес‑инсайт и покрытие тестами).
  - **Жёсткое требование:** если для задачи ещё нет файла `memory-bank/reflection/reflection-[task_id].md`, `/reflect` обязан его создать и заполнить (Summary, What Went Well, Challenges, Lessons Learned, Process/Technical Improvements, Next Steps).

- **`/archive` (Final snapshot)**
  - **Когда:** после `/reflect`, когда эпик завершён.
  - **Читает:** все артефакты по задаче (tasks, progress, reflection, RFC, ADR/RND, flow, audit).
  - **Пишет:** архивную папку с README и сопутствующими файлами; обновляет Memory Bank, переносит задачу в “Previous tasks”.
  - **Result:** формирует итоговый артефакт эпика и выжимает оставшиеся идеи в Backlog.
  - **Архивирование артефактов (обязательный минимум):**
    - Создаёт поддиректорию `memory-bank/archive/[task_id-or-timestamp]-[slug]/`.
    - Кладёт в неё:
      - `README.md` (итог по эпикам/подэпикам).
      - **снапшоты RFC и всех ADR/RND**, относящихся к задаче (например, `rfc-*-snapshot.md`, `adr-*-snapshot.md`).
      - **копии `tasks.md` и `progress.md`** на момент архива (как отдельные файлы‑снапшоты).
      - ссылку на основной reflection‑файл (`reflection-[task_id].md`) и, при необходимости, дополнительные reflection‑документы.
    - Оригиналы RFC/ADR/tasks/progress/reflection **не удаляются и не переносятся**, а именно копируются/снапшотятся в архив, чтобы их можно было восстановить.

### Когда вызывать `/commit-docs`

- **Назначение:** зафиксировать состояние Memory Bank и `.cursor/commands` отдельно от кода (док‑коммит только по `memory-bank/**` и `.cursor/commands/**`).
- **Автоматически не вызывается** — это осознанный шаг, который ты делаешь, когда доволен документарным состоянием эпика/подэпика.

**Рекомендуемые «канонические» точки:**

- **1. После стабилизации плана перед кодом (RFC → microtasks):**

```text
/van → /step1…4 → /generate_rfc → /sync_rfc → /rfc-check → /microtasks → /commit-docs
```

- К этому моменту должны быть:
  - драфт RFC с Summary, Execution Plan и Acceptance Criteria;
  - при необходимости — ADR/RND по ключевым решениям;
  - обновлённый `tasks.md` с микротасками и Backlog.
- `/commit-docs` делает из этого «замороженный» план, к которому можно вернуться даже после нескольких билд‑итераций.

- **2. После завершения эпика/подэпика и архивации:**

```text
/build → /reflect → /archive → /commit-docs
```

- К этому моменту должны быть:
  - отражённый результат и инсайты в `reflection/reflection-[task_id].md`;
  - архивная папка с README и снапшотами RFC/ADR/tasks/progress;
  - возможные правки в `.cursor/commands`/rules по итогам задачи.
- `/commit-docs` фиксирует итоговый срез Memory Bank и настроек команд для этого эпика, чтобы следующий `/van` уже опирался на обновлённые правила и контекст.

- **`/commit-docs` (Docs commit)**
  - **Когда:** после существенных изменений в Memory Bank / `.cursor/commands`.
  - **Читает:** git‑статус.
  - **Пишет:** git‑коммит только по doc‑файлам.
  - **Result:** делает контекст задач и решений устойчивым во времени.

## Подсказки по «следующим командам» и нескольким задачам

### Быстрые подсказки по следующей команде

- **Хочется продолжить текущий эпик по плану:**  
  Если уже есть RFC и микротаски → **`/build`**.

- **Хочется сначала проверить полноту RFC перед кодом:**  
  `… → /generate_rfc → /sync_rfc → /rfc-check → /microtasks`.

- **Хочется зафиксировать только документы (без кода):**  
  После `… → /sync_rfc → /microtasks` или после `… → /reflect → /archive` → **`/commit-docs`**.

- **Хочется перейти к новому эпик‑уровню (следующий крупный кусок работы):**  
  Когда текущий эпик прошёл `/archive` → **`/van`** с новой формулировкой задачи.

### Когда в одной задаче появляется несколько независимых задач

Иногда внутри одной VAN‑задачи во время `/step1…4` возникает сразу несколько **самостоятельных направлений работы** (например, «инициализировать goserver инфраструктуру» и одновременно «сделать полный AUF‑auth с `/me` и ledger»).

- **Правило:** текущая VAN‑задача должна иметь **один чёткий DoD**. Всё, что выходит за его рамки (следующие эпики/подэпики), оформляется как **отдельные задачи**.

- **Как действовать:**
  - В RFC помечать дополнительные направления как **следующие эпики** (например, A2, A3, A4…).
  - На этапе `/microtasks`:
    - микротаски формировать **только по текущему DoD**;
    - все будущие эпики/подэпики добавлять в раздел Backlog в `tasks.md`.
  - Когда ты готов взяться за новый эпик:
    - вызывать **`/van`** ещё раз, с формулировкой именно новой задачи (например, «A2 — Openfort/SIWE/Solana auth на goserver»);
    - не пытаться «раздувать» старый эпик новыми DoD — он должен быть завершён через `/build → /reflect → /archive`.

- **Если во время `/build` всплыла новая крупная идея:**  
  Не добавлять её молча в текущий DoD. Вместо этого:
  - кратко описать идею в reflection‑черновике или в Backlog `tasks.md`;
  - оформить её как новый пункт Backlog;
  - позже зайти в неё через отдельный `/van`.

Такой режим гарантирует, что в рамках одной VAN‑задачи ты закрываешь ровно один чётко определённый результат, а все дополнительные идеи и эпики не теряются, а попадают в Backlog и стартуют через новый `/van`.

## Global Invariant: Idea → Plan → Definition of Result

Для всех “основных” команд (`/van`, `/plan`, `/plan creative`, `/sync_rfc`, `/microtasks`, `/build`, `/flow-check`, `/test-integration`, `/reflect`, `/archive`) действует один инвариант:

- **Idea (Идея):**
  - В `memory-bank/tasks.md` — формулировка задачи/epic'а (зачем и что меняем).
  - В RFC — `Summary` + `Business Requirements` (исходная договорённость по смыслу).
- **Plan (План):**
  - В RFC — `Execution Plan (Microtasks)` и связанные секции (Data, Flows, Endpoints).
  - В `tasks.md` — микротаски и фазы, синхронизированные через `/sync_rfc` и `/microtasks`.
- **Definition of Result / Done (Результат):**
  - В RFC — `Edge Cases & Acceptance Criteria` (контракт: что считается “готово”).
  - В `/reflect` — фактический результат (включая Business Insight / New Units и Testing & Coverage).
  - В `/archive` — итоговый README эпика (какой результат получили и какой след оставили).

Расширять Definition of Done эпика (например, добавлять новые обязательные сценарии/фичи) допустимо только через последовательность `RND → ADR → /sync_rfc`. Все остальные появляющиеся идеи/улучшения фиксируются как **Backlog** и могут быть приняты как новые задачи через `/van`.

### Open choices → ADR/RND first (core, для всех команд)

Когда реализация упирается в **открытый выбор** (библиотека, формат, контракт, технология):

1. **Не фиксировать выбор «удобной» реализацией** — не выбирать библиотеку/подход без решения.
2. **Добавить явный TODO:** «Собери /adr и /rnd, затем продолжи реализацию» (в коде или в `tasks.md`).
3. **При необходимости — пункт в Backlog** с тегом `[discovered-by: build]` (или sync_rfc), scope и описанием (что заглушено, какой выбор нужен).
4. **Перед продолжением:** выполнить **/adr** и/или **/rnd**, зафиксировать решение в `memory-bank/decisions/` и `memory-bank/creative/`, при необходимости **/sync_rfc**.
5. **После ADR/RND** — заменить заглушки, дописать тесты (в т.ч. с известными fixture’ами) и продолжить **/build**.

Пример: `RecoverAddress` оставлен с заглушками `recoverPubKey`/`pubKeyToAddress` до выбора EVM‑библиотеки (go-ethereum/crypto или btcec/secp256k1); TODO в Backlog → /adr или /rnd по выбору lib → замена заглушек и полноценный тест с известной парой message/signature/address. Правило: **Core/commands-workflow.mdc** и **Core/build-adr-backlog.mdc**.

## Extended Features Summary

- **ADR:** Set `type: architecture-decision` for the active task in `tasks.md`, then run `/creative` → ADR in `memory-bank/decisions/`.
- **R&D:** Set `type: research-spike`, then `/creative` → R&D doc in `memory-bank/creative/rnd-{feature}.md`.
- **testify / proto / dockerize:** Use `/build testify`, `/build proto`, `/build dockerize`; each updates `memory-bank/progress.md`.
- **Debrief:** Runs automatically at the end of `/reflect` and before completion of `/archive` (progress, activeContext, decisionLog).

## Cursor skill: Memory Bank feature lifecycle

- **Path:** `.cursor/skills/memory-bank-feature-lifecycle/SKILL.md` (контракт) + **`link-graph-playbook.md`** в той же папке (полная «история»: слои L1–L3, команды, non-goals, анти-паттерны).
- **Purpose:** обособленный слой — граф ссылок в RFC (**Document links**), product **brief**, **contracts**, **impact map**, **test matrix**, **runbook**, инженерный **changelog** (decisionLog/progress); опциональные файлы в `memory-bank/features/[task_id]/` (см. `memory-bank/features/README.md`). Порядок фаз — в carelink-4phase-workflow.
- **Подключается из команд:** `/sync_rfc` (spec: `sync_rfc_improved.md`), `/adr`, `/archive`, `/rfc-check`, `/plan`, `/microtasks`, `/reflect`. Явный вызов в чате: skill **memory-bank-feature-lifecycle**.
- **Сочетание с фазами:** см. `.cursor/skills/carelink-4phase-workflow/SKILL.md` (порядок IDEA → PLAN → RESULT → DOCS); feature-lifecycle отвечает за **форму артефактов и перекрёстные ссылки**.

## Memory Bank Files

- **tasks.md** – Source of truth; may include `type:` for current task (e.g. `architecture-decision`, `research-spike`)
- **activeContext.md** – Current focus (updated by debrief)
- **progress.md** – Implementation status and subcommand/debrief summaries
- **decisionLog.md** – Log of ADR references (created/updated by debrief)
- **creative/** – Creative docs, R&D docs (`rnd-*.md`)
- **decisions/** – ADR documents (`adr-{timestamp}.md`)
- **audit/** – Security audit reports (`audit-{timestamp}.md`, created by `/agent audit`)
- **reflection/** – Reflection documents
- **archive/** – Archive documents
- **flows/** – flow-check reports, **aggregated-issues.md**
- **features/** (optional) – `features/[task_id]/README.md` link hubs; см. skill **memory-bank-feature-lifecycle**

**Канонические ссылки (зафиксированы в .cursor):** `plan-and-plan-creative-sync.md`, `style-guide.md`, `systemPatterns.md`, `flows/aggregated-issues.md`, `decisions/adr-workflow-improvements-20260301.md`, `creative/rnd-workflow-commands-improvement.md` — см. `.cursor/rules/.../Core/memory-bank-paths.mdc`.

**Templates used by `/agent`:** `.cursor/templates/agent_template.md`, `.cursor/templates/agentignore_defaults.md`  
**Templates used by `/security`:** `.cursor/templates/cursorignore_security_defaults.md`, `.cursor/templates/agent_security_snippet.md`

## Progressive Rule Loading

Each command loads: Core rules → Mode map → Complexity-specific rules → Specialized rules (lazy). See individual command `.md` files for exact paths.

## Интеграция команд с rules (`.cursor/rules/isolation_rules`)

### Команды с полной загрузкой правил (main + Core + Mode map + Level)

| Команда | Core (всегда) | Mode map | Level (по сложности из tasks.md) |
|---------|----------------|----------|----------------------------------|
| **/van** | main, memory-bank-paths, platform-awareness, file-verification, project-mobile-app, carelink-playbook | van_mode_split/van-mode-map | L1: workflow-level1 |
| **/plan** | main, memory-bank-paths, project-mobile-app, carelink-playbook | plan-mode-map | L2: task-tracking-basic, workflow-level2; L3: task-tracking-intermediate, planning-comprehensive, workflow-level3; L4: task-tracking-advanced, architectural-planning, workflow-level4 |
| **/creative** | main, memory-bank-paths, project-mobile-app, carelink-playbook | creative-mode-map | creative-phase-enforcement, creative-phase-metrics; Phases/CreativePhase: architecture, uiux, algorithm |
| **/build** | main, memory-bank-paths, command-execution, project-mobile-app, carelink-playbook | build-mode-map | L1: workflow-level1, optimized-workflow-level1; L2: workflow-level2; L3: implementation-intermediate; L4: phased-implementation |
| **/reflect** | main, memory-bank-paths, project-mobile-app, carelink-playbook | reflect-mode-map | L1: quick-documentation; L2: reflection-basic; L3: reflection-intermediate; L4: reflection-comprehensive |
| **/archive** | main, memory-bank-paths | archive-mode-map | L1: quick-documentation; L2: archive-basic; L3: archive-intermediate; L4: archive-comprehensive |

Дополнительно для VAN: при RFC-потоке — **Core/van-rfc-state-machine.mdc** (источник правды для step1…4, generate_rfc, sync_rfc); при взятии задачи из Backlog — **Core/backlog-lifecycle.mdc** (закрыть соответствующий пункт в tasks.md). Для **/creative** — выбор режима по type в tasks.md: **Core/creative-task-types.mdc**. Для **/build** — соблюдение ADR и Backlog: **Core/build-adr-backlog.mdc**.

### Команды с загрузкой только Core (paths + project + playbook)

Используются для соблюдения путей Memory Bank и конвенций проекта; не загружают mode map и Level-правила.

| Команда | Загружаемые правила |
|---------|----------------------|
| **/adr** | memory-bank-paths, project-mobile-app, carelink-playbook |
| **/rnd** | memory-bank-paths, project-mobile-app, carelink-playbook |
| **/ctx** | memory-bank-paths, project-mobile-app, carelink-playbook |
| **/change-cursor** | memory-bank-paths, project-mobile-app, carelink-playbook |
| **/plan creative** | memory-bank-paths, project-mobile-app, carelink-playbook; Phases/CreativePhase: creative-phase-uiux, creative-phase-architecture |
| **/flow-check** | memory-bank-paths, project-mobile-app, carelink-playbook. В тексте команды явная ссылка на **Core/no-expo-router.mdc** (навигация только React Navigation). |

### Команды без явного Load (контекстные или утилиты)

Эти команды не перечисляют «Load: …» в своём файле; они либо вызываются внутри другой команды (debrief — в конце reflect/archive), либо работают с фиксированным набором файлов по описанию в тексте команды.

| Команда | Связь с rules |
|---------|----------------|
| **/debrief** | Синхронизирует progress, activeContext, decisionLog; пути заданы в memory-bank-paths (правила могут подхватываться глобально или через контекст вызова). |
| **/microtasks** | Читает RFC, tasks, activeContext; логика в тексте команды. При необходимости можно добавить Load: memory-bank-paths. |
| **/rfc-check** | Читает RFC, ADR, RND, tasks, activeContext; при необходимости можно добавить Load: memory-bank-paths, no-expo-router (если проверяется навигация). |
| **/commit-docs** | Коммитит memory-bank/** и .cursor/commands/**; пути — по соглашению. |
| **/testify** | Генерирует тесты (Jest + RNTL); при наличии Memory Bank обновляет progress.md. |
| **/test-integration** | Сбор контекста из RFC, flow-check, tasks; без явного Load. |
| **/dockerize**, **/proto**, **/creative-analyze** | Утилиты; при необходимости загружают контекст по месту вызова. |
| **/agent** | Пишет в `.cursor/rules/` (например agent-security.mdc); agent.js явно указывает путь к правилу. |
| **/security** | Создаёт/обновляет AGENT.md, .cursorignore и security-правила в .cursor/rules/; не загружает isolation_rules. |

Итог: основные фазы workflow (van, plan, creative, build, reflect, archive) **интегрированы с rules** через прогрессивную загрузку; shortcut-команды (adr, rnd, ctx, change-cursor, plan creative, flow-check) загружают только Core; debrief, microtasks, rfc-check и утилиты работают без явного Load или по контексту.
