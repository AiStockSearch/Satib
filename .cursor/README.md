# .cursor — Система команд и правил Carelink

Итоговый справочник: как работает система, какие промпты и правила используются, все пути и команды с полной детализацией.

---

## 1. Назначение

Директория **`.cursor`** содержит:

- **Команды** (Cursor 2.0 / Custom Commands) — пошаговый workflow Memory Bank: инициализация задачи, план, креатив, сборка, рефлект, архив, а также утилиты (flow-check, change-cursor, agent, security).
- **Правила** (rules) — загружаемые агентом инструкции: Memory Bank, контекст проекта (Carelink, React Native), плейбук разработки (Clean Architecture, Triple Split, Atomic Design), режимы (VAN, PLAN, BUILD, REFLECT, ARCHIVE) и уровни сложности (1–4).
- **Шаблоны** (templates) — для ADR, R&D, агента и безопасности.

Проект: **Carelink** — мобильное приложение (Expo, React Native, TypeScript). Роль: **Lead React Native Mobile Developer**; архитектура: **Clean Architecture + Atomic Design**; экраны: **Triple Split** (index / connected / screen).

---

## 2. Как работает система

### 2.1. Основной цикл (Memory Bank)

```
/van → /plan (или /plan creative) → [ /creative при необходимости ] → /build → /reflect → /archive
```

- **VAN:** входная точка; проверка Memory Bank, анализ задачи, определение уровня сложности (1–4). Level 1 → сразу `/build`; Level 2–4 → `/plan` или `/plan creative`.
- **Plan:** создание плана реализации в `memory-bank/tasks.md`. Варианты: стандартный `/plan` или альтернативный `/plan creative` (сначала дизайн-решения, потом план). Выбор по документу `memory-bank/plan-and-plan-creative-sync.md`.
- **Creative:** при необходимости — проработка дизайн-решений (Standard / ADR / R&D по `type:` в tasks.md). Режимы: `creative-[feature].md`, `decisions/adr-*.md`, `creative/rnd-*.md`.
- **Build:** реализация по плану; подкоманды: testify (тесты Jest + RNTL), proto, dockerize, security-check. Обновление `tasks.md` и `progress.md`.
- **Reflect:** рефлект по задаче; **обязательно** создание ADR и R&D; **рекомендуется** Cursor update proposal. Debrief: progress, activeContext, decisionLog.
- **Archive:** перед завершением — наличие unit- и интеграционных тестов (Jest + React Native Testing Library); создание архива задачи; Debrief; сброс activeContext для следующей задачи.

### 2.2. Уровни сложности

| Уровень | Описание        | После VAN      | Доп. фазы          |
|---------|------------------|----------------|--------------------|
| 1       | Quick fix        | → `/build`     | —                  |
| 2       | Enhancement      | → `/plan`      | по плану           |
| 3       | Feature          | → `/plan`      | creative при нужде |
| 4       | System/Enterprise| → `/plan`      | creative, archive  |

### 2.3. Параллельные и точечные команды

- **`/flow-check`** — проверка user flow по текущему приложению; агрегация проблем в `memory-bank/flows/aggregated-issues.md`. Использовать перед постановкой задач по экранам.
- **`/change-cursor [rules|template|screen|profile]`** — применение предложений из Cursor update proposal (рефлект) к правилам и шаблонам .cursor.
- **`/creative`** — может быть **точкой входа без плана**: формулировка задачи → затем VAN → Plan или Plan creative.
- **`/agent`**, **`/security`** — безопасность (вне основного цикла).

---

## 3. Промпты и ключевые правила

### 3.1. Всегда применяемые правила (alwaysApply / глобальный контекст)

Загружаются в начале сессии или при работе с репозиторием:

| Правило | Путь | Назначение |
|--------|------|------------|
| Memory Bank paths | `.cursor/rules/isolation_rules/Core/memory-bank-paths.mdc` | Канонические пути Memory Bank, канонические ссылки, обязательные папки. |
| Project (Carelink mobile) | `.cursor/rules/isolation_rules/Core/project-mobile-app.mdc` | Стек (Expo, RN, TS), структура (app/, components/, …), запуск (expo start/run), сборка (EAS), связка systemPatterns. |
| Carelink Playbook | `.cursor/rules/isolation_rules/Core/carelink-playbook.mdc` | Роль Lead RN developer; master-чеклист (8 пунктов); Atomic Design + Clean Architecture; Triple Split; Component-First; StyleSheet; FlatList/SectionList; Lingui; SecureStore; DoD экрана; Naming conventions. |
| File System & Component Colocation | `.cursor/rules/isolation_rules/Core/file-structure-component-colocation.mdc` | Колокация компонента (Feature-Sliced): одна папка на компонент — .tsx, .styles.ts, .fixture.tsx, .test.tsx, .types.ts, handlers.ts; именование; изоляция зависимостей; алиасы @/; контекст для тестов из docs/ и .spec.md; интеграция React Cosmos, RNTL, Maestro. |

**Globs для плейбука и colocation:** `**/*.{ts,tsx}` — при работе с TS/TSX активны carelink-playbook и file-structure-component-colocation.

### 3.2. Progressive Rule Loading по командам

Каждая команда описывает пошаговую загрузку правил. Общий порядок: **Core → Mode map → Level-specific**.

**VAN — Step 1 (Core):**
```
.cursor/rules/isolation_rules/main.mdc
.cursor/rules/isolation_rules/Core/memory-bank-paths.mdc
.cursor/rules/isolation_rules/Core/platform-awareness.mdc
.cursor/rules/isolation_rules/Core/file-verification.mdc
.cursor/rules/isolation_rules/Core/project-mobile-app.mdc
.cursor/rules/isolation_rules/Core/carelink-playbook.mdc
```
**VAN — Step 2:** `visual-maps/van_mode_split/van-mode-map.mdc`  
**VAN — Step 3:** Level 1 → Level1/workflow-level1.mdc; Level 2–4 → переход к PLAN.

**PLAN — Step 1:** main.mdc, memory-bank-paths.mdc, project-mobile-app.mdc, carelink-playbook.mdc  
**PLAN — Step 2:** visual-maps/plan-mode-map.mdc  
**PLAN — Step 3:** Level 2 → Level2/task-tracking-basic.mdc, workflow-level2.mdc; Level 3 → Level3/…; Level 4 → Level4/…

**BUILD — Step 1:** main.mdc, memory-bank-paths.mdc, command-execution.mdc, **project-mobile-app.mdc**, **carelink-playbook.mdc**  
**BUILD — Step 2:** visual-maps/build-mode-map.mdc  
**BUILD — Step 3:** Level 1 → Level1/workflow-level1.mdc, optimized-workflow-level1.mdc; Level 2 → Level2/workflow-level2.mdc; Level 3–4 → Level3/implementation-intermediate.mdc, Level4/phased-implementation.mdc

**REFLECT — Step 1:** main.mdc, memory-bank-paths.mdc, **project-mobile-app.mdc**, **carelink-playbook.mdc**  
**REFLECT — Step 2:** visual-maps/reflect-mode-map.mdc  
**REFLECT — Step 3:** Level 1 → Level1/quick-documentation.mdc; Level 2 → Level2/reflection-basic.mdc; Level 3–4 → соответствующие reflection-*.mdc

**ARCHIVE — Step 1:** main.mdc, memory-bank-paths.mdc  
**ARCHIVE — Step 2:** visual-maps/archive-mode-map.mdc  
**ARCHIVE — Step 3:** Level 1 → Level1/quick-documentation.mdc; Level 2 → Level2/archive-basic.mdc; Level 3–4 → archive-intermediate.mdc, archive-comprehensive.mdc

**FLOW-CHECK:** memory-bank-paths.mdc, project-mobile-app.mdc, carelink-playbook.mdc  

**CHANGE-CURSOR:** memory-bank-paths.mdc, project-mobile-app.mdc, carelink-playbook.mdc  

### 3.3. Workflow Reminders (встроенный промпт в VAN)

- **/flow-check:** сценарий → вердикт, недостатки, список следующих экранов; агрегация в `memory-bank/flows/aggregated-issues.md`.
- **/reflect:** обязательно ADR и R&D; рекомендуется Cursor update proposal; применять предложения через `/change-cursor [rules|template|screen|profile]`.
- **/archive:** перед завершением — unit- и интеграционные тесты (Jest + React Native Testing Library); при необходимости писать в фазе archive.

---

## 4. Все пути

### 4.1. Директории .cursor

| Путь | Содержимое |
|------|------------|
| **.cursor/commands/** | Описания команд: van.md, plan.md, plan-creative.md, creative.md, build.md, reflect.md, archive.md, flow-check.md, change-cursor.md; agent.md, security.md; testify.md, proto.md, dockerize.md, adr.md, rnd.md, debrief.md, creative-analyze.md. README.md — сводка команд. |
| **.cursor/rules/isolation_rules/** | Правила (`.mdc`): main.mdc, Core/*.mdc, Level1–Level4/*.mdc, Phases/CreativePhase/*.mdc, visual-maps/**/*.mdc (в т.ч. van_mode_split, build-mode-map, plan-mode-map, reflect-mode-map, archive-mode-map, creative-mode-map). |
| **.cursor/templates/** | adr_template.md, rnd_template.md, agent_template.md, agent_security_snippet.md, agentignore_defaults.md, cursorignore_security_defaults.md. |
| **.cursor/commands/agent.js** | Скрипт для `/agent init|audit|update-rules|check`. |

### 4.2. Memory Bank (memory-bank/)

| Путь | Назначение |
|------|------------|
| **memory-bank/tasks.md** | Источник истины по задаче: статус, сложность, план, чеклисты. Обновляется VAN, PLAN, BUILD, REFLECT, ARCHIVE. |
| **memory-bank/activeContext.md** | Текущий фокус. Обновляется Debrief (reflect, archive). |
| **memory-bank/progress.md** | Ход реализации, результаты подкоманд, debrief. |
| **memory-bank/projectbrief.md** | Основа проекта. |
| **memory-bank/productContext.md** | Продуктовый контекст. |
| **memory-bank/techContext.md** | Технологический контекст. |
| **memory-bank/systemPatterns.md** | Паттерны кода, Expo Router, storage, Lingui. |
| **memory-bank/style-guide.md** | Стиль: цвета, отступы, типографика, компоненты, A11y. |
| **memory-bank/decisionLog.md** | Лог ссылок на ADR (создаётся/обновляется debrief). |
| **memory-bank/creative/** | creative-[feature].md, rnd-*.md. |
| **memory-bank/decisions/** | adr-{timestamp}.md. |
| **memory-bank/reflection/** | reflection-[task_id].md, cursor-update-proposal-[task_id].md. |
| **memory-bank/archive/** | Архивные папки задач: `archive/[YYYY-MM-DDThhmm-task-slug]/` с README.md и всеми связанными артефактами (reflection, ADR, R&D, flow-check, security и т.п.). |
| **memory-bank/flows/** | flow-check-{date}.md, **aggregated-issues.md**. |
| **memory-bank/audit/** | audit-{timestamp}.md (от `/agent audit`). |

### 4.3. Канонические ссылки (зафиксированы в .cursor)

Учитываются при загрузке контекста (см. memory-bank-paths.mdc):

| Документ | Назначение |
|----------|------------|
| **memory-bank/plan-and-plan-creative-sync.md** | Синхронность Plan и Plan Creative, критерии выбора. |
| **memory-bank/style-guide.md** | Стиль и тема. |
| **memory-bank/systemPatterns.md** | Паттерны. |
| **memory-bank/flows/aggregated-issues.md** | Агрегированные проблемы flow-check. |
| **memory-bank/decisions/adr-workflow-improvements-20260301.md** | Решения по связности команд и Memory Bank. |
| **memory-bank/creative/rnd-workflow-commands-improvement.md** | R&D по улучшению команд. |

### 4.4. Правила (краткий перечень)

- **Core:** memory-bank-paths.mdc, project-mobile-app.mdc, carelink-playbook.mdc, **file-structure-component-colocation.mdc**, platform-awareness.mdc, file-verification.mdc, command-execution.mdc, creative-phase-enforcement.mdc, creative-phase-metrics.mdc, agent-security.mdc, mode-transition-optimization.mdc, optimization-integration.mdc, hierarchical-rule-loading.mdc, complexity-decision-tree.mdc.
- **Level1:** workflow-level1.mdc, optimized-workflow-level1.mdc, quick-documentation.mdc.
- **Level2:** workflow-level2.mdc, task-tracking-basic.mdc, reflection-basic.mdc, archive-basic.mdc.
- **Level3:** workflow-level3.mdc, task-tracking-intermediate.mdc, planning-comprehensive.mdc, implementation-intermediate.mdc, reflection-intermediate.mdc, archive-intermediate.mdc.
- **Level4:** workflow-level4.mdc, task-tracking-advanced.mdc, architectural-planning.mdc, phased-implementation.mdc, reflection-comprehensive.mdc, archive-comprehensive.mdc.
- **Phases/CreativePhase:** creative-phase-architecture.mdc, creative-phase-uiux.mdc, optimized-creative-template.mdc.
- **visual-maps:** main.mdc, plan-mode-map.mdc, build-mode-map.mdc, creative-mode-map.mdc, reflect-mode-map.mdc, archive-mode-map.mdc, qa-mode-map.mdc, van-mode-map.mdc; van_mode_split/* (van-mode-map, van-qa-*, van-file-verification, van-platform-detection, van-complexity-determination и др.).

---

## 5. Команды — полная детализация

### 5.1. Основной цикл

| Команда | Вход | Действие | Выход / обновления |
|--------|------|----------|--------------------|
| **/van** [описание задачи] | tasks.md (если есть), контекст | Проверка MB, определение уровня 1–4, обновление tasks.md и activeContext.md | Маршрут: Level 1 → /build; Level 2–4 → /plan или /plan creative |
| **/plan** | tasks.md, activeContext.md, projectbrief.md, flows/aggregated-issues.md, systemPatterns.md | План реализации в tasks.md; при экранах/flow — учёт aggregated-issues | tasks.md с планом |
| **/plan creative** | То же | Сначала creative-проход (варианты, выбор), затем план с учётом решения | tasks.md, при необходимости creative/creative-*.md |
| **/creative** | tasks.md (type: …), activeContext.md | Режим по type: Standard / ADR / R&D. Создание creative-*.md или adr-*.md или rnd-*.md | creative/, decisions/, обновление tasks.md |
| **/build** [testify|proto|dockerize|security-check] | tasks.md, creative/creative-*.md, activeContext.md | Реализация по плану или выполнение подкоманды | tasks.md, progress.md; при подкоманде — артефакты и запись в progress.md |
| **/reflect** | tasks.md, progress.md, creative/creative-*.md | Рефлект; **обязательно** ADR и R&D; рекомендуется Cursor update proposal; Debrief | reflection/reflection-*.md, decisions/adr-*.md, creative/rnd-*.md, reflection/cursor-update-proposal-*.md; обновление tasks.md, progress.md, activeContext.md, decisionLog.md |
| **/archive** | tasks.md, reflection/reflection-*.md, progress.md, creative/creative-*.md | Проверка/написание unit и integration тестов; создание архивной папки с README и артефактами; Debrief | archive/[YYYY-MM-DDThhmm-task-slug]/, tasks.md (COMPLETE), progress.md, activeContext.md (сброс), decisionLog.md |

### 5.2. Подкоманды /build

| Вызов | Вход | Действие | Выход |
|-------|------|----------|--------|
| /build | План в tasks.md | Полный workflow реализации | Код, обновления tasks/progress |
| /build testify | Выбранный/текущий TS/TSX | Генерация тестов Jest + React Native Testing Library | Предложение кода тестов, progress.md |
| /build proto | Домен (комментарии, структуры) | Генерация/обновление .proto (Apollo Federation) | Файлы в директории proto, progress.md |
| /build dockerize | Структура проекта | Dockerfile (multi-stage), docker-compose.yml | Файлы в корне, progress.md |
| /build security-check | — | Запуск /agent check; при критичных проблемах — прервать build | progress.md (или прерывание) |

### 5.3. Утилиты и отдельные команды

| Команда | Вход | Действие | Выход |
|--------|------|----------|--------|
| **/flow-check** [сценарий] | app/, constants/router.ts, при необходимости tasks.md, flows/aggregated-issues.md | Сопоставление сценария с экранами/маршрутами; вердикт; извлечение проблем; обновление aggregated-issues.md | Отчёт (и flow-check-{date}.md), обновлённый aggregated-issues.md |
| **/change-cursor** rules \| template \| screen \| profile | cursor-update-proposal-*.md или запрос | Применение/предложение изменений в .cursor/rules или .cursor/templates | Правки в правилах или шаблонах, при необходимости progress.md |
| **/agent** init \| audit \| update-rules \| check | — | Инициализация агента, аудит, обновление правил, быстрая проверка | AGENT.md, .agentignore, audit/audit-*.md, правила, progress.md |
| **/security** | — | Проверка и обновление .cursorignore, AGENT.md, security rules | Изменённые файлы, при необходимости progress.md |

### 5.4. Shortcut-команды (prompt-based)

| Команда | Назначение | Выход |
|--------|------------|--------|
| /creative-analyze | Анализ архитектуры, предложение дизайна/оптимизации | Текст/заметки, при необходимости creative/ |
| /adr | Генерация ADR: контекст, альтернативы, решение | memory-bank/decisions/adr-{timestamp}.md |
| /rnd | Исследование: 2–3 подхода, trade-offs, рекомендация | memory-bank/creative/rnd-{feature}.md |
| /feature-structure | Превратить “скелет фичи” (файлы + экраны/компоненты/VM) в структурированный документ | memory-bank/docs/feature-structure-{YYYYMMDD}-{slug}.md |
| /debrief | Синхронизация MB: progress, activeContext, decisionLog | Обновлённые файлы |
| /testify | Тесты (Jest + RNTL для TS/TSX) по выбранному коду | Предложение кода тестов |
| /proto | .proto с документацией, naming, Apollo Federation | Файлы .proto |
| /dockerize | Dockerfile и docker-compose (production-ready) | Файлы в корне |

---

## 6. Что читать перед ключевыми командами

| Команда | Рекомендуемые чтения |
|--------|----------------------|
| **/plan** | tasks.md, activeContext.md, projectbrief.md; при экранах/flow — flows/aggregated-issues.md, systemPatterns.md |
| **/build** | tasks.md; при Level 3–4 — creative/creative-*.md, style-guide.md |
| **/reflect** | tasks.md, progress.md; при Level 3–4 — creative/creative-*.md |
| **/archive** | tasks.md, reflection/reflection-*.md, progress.md; при задачах по экранам/flow — flows/aggregated-issues.md, flow-check-*.md |

---

## 7. Шаблоны

| Шаблон | Использование |
|--------|----------------|
| adr_template.md | /creative (ADR mode), /adr |
| rnd_template.md | /creative (R&D mode), /rnd |
| agent_template.md, agentignore_defaults.md | /agent init |
| agent_security_snippet.md, cursorignore_security_defaults.md | /security |

---

## 8. Ссылки на детальные описания

- **Команды (сводка):** `.cursor/commands/README.md`
- **Отдельные команды:** `.cursor/commands/*.md` (van.md, plan.md, plan-creative.md, creative.md, build.md, reflect.md, archive.md, flow-check.md, change-cursor.md, agent.md, security.md и др.)
- **Пути и канонические ссылки Memory Bank:** `.cursor/rules/isolation_rules/Core/memory-bank-paths.mdc`
- **Контекст проекта и плейбук:** `.cursor/rules/isolation_rules/Core/project-mobile-app.mdc`, `carelink-playbook.mdc`
- **Структура файлов и колокация компонентов (Cosmos, RNTL, Maestro):** `.cursor/rules/isolation_rules/Core/file-structure-component-colocation.mdc`
- **Plan vs Plan Creative:** `memory-bank/plan-and-plan-creative-sync.md`
