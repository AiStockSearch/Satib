# RFC: React Cosmos — максимальное покрытие (волны + Jest)

**Task ID:** `react-cosmos-coverage-max-2026-04-06`  
**Date created:** 2026-04-06  
**Last synced:** 2026-04-05 (UTC) — **CC-Z.2** (reflection)  
**Status:** **done (v1)** — волны **CC-W1–W4** + **CC-Z.1** (**defer**) + **CC-Z.2** (**reflection**); hub § [#cc-z-defer](../features/react-cosmos-coverage-max/README.md#cc-z-defer); reflection: `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md`.  
**Complexity:** Level 2  

**Document links**

| Link | Path |
|------|------|
| **task_id** | `react-cosmos-coverage-max-2026-04-06` |
| **RFC file** | `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md` (this file) |
| **Feature hub** | `memory-bank/features/react-cosmos-coverage-max/README.md` |
| **Queue (канон)** | таблица очереди в feature hub README; до первого PR волны — допустима секция в `memory-bank/progress.md` |
| **Related ADR** | `memory-bank/decisions/adr-20260405-react-cosmos-queue-waves-jest-defer.md` (очередь hub, волны, Jest-smoke, defer); см. также **SC-M7** / `memory-bank/progress.md` § SC-M7; `adr-20260326-cosmos-fixtures-and-test-hardening.md` |
| **R&D** | `memory-bank/creative/rnd-react-cosmos-fixture-jest-mounting-2026-04-05.md` |
| **Reflection** | `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md` |
| **Cursor proposal** | `memory-bank/reflection/cursor-update-proposal-react-cosmos-coverage-max-2026-04-06.md` |
| **Backend / contracts** | — |
| **Product brief** | — |
| **Test matrix** | § Edge Cases & Acceptance Criteria ниже |
| **Engineering changelog** | `memory-bank/progress.md` (IDEA `/step4`, записи `/sync_rfc` / волны) |
| **Microtasks** | `memory-bank/tasks.md` § **Active Tasks** → `react-cosmos-coverage-max-2026-04-06` → **`### Microtasks`** (**CC-M0.1–M0.4**, **CC-W1–W4**, **CC-Z.1**, **CC-Z.2** ✅) |

---

## Summary

Довести **осмысленный UI** в `satib` до **максимального покрытия** колокированными фикстурами **React Cosmos** и зеркальными **Jest**-монтированиями тех же вариантов. Работа ведётся **итеративными волнами** (рекомендуемый размер пачки **8–15** компонентов), по процессу **вариант C**: инвентаризация → приоритетная очередь (reuse, churn, ручной bump) → волны PR. Новые публичные блоки продолжают попадать под политику **SC-M7**. **CI Cosmos в v1 не входит**; gate волны — `tsc`, полный `pnpm test`, ручной `pnpm cosmos` на добавленных фикстурах.

---

## Business Requirements (из /step1)

- Визуальные состояния переиспользуемых компонентов можно **быстро просматривать** в Cosmos без полного пользовательского флоу.
- Регрессия «фикстура **не падает** при монтировании» ловится в **CI через Jest**, синхронно с сценариями Cosmos.
- Покрытие **максимизируется** в заданном scope до исчерпания очереди, с **явным allowlist** исключений (не «молчаливый» долг).

---

## Scope & Impact Analysis (из /step2_scan)

**In scope (инвентаризация и фикстуры):**

- `satib/components/Molecules/**/*.tsx`
- `satib/components/Organisms/**/*.tsx`
- `satib/screens/**/components/**/*.tsx` (публичные UI-компоненты экранов)

**Out of scope (по умолчанию):**

- `*.test.tsx`, `*.fixture.tsx`, `*.integration.*`
- `satib/App.cosmos.tsx` (кроме точечного добавления провайдеров)
- Файлы **без JSX** (типы, hooks без view, чистые стили)
- Barrel-only `index.ts` без собственной разметки

**Исключения:** только строки в **allowlist** в feature hub или RFC-приложении: путь + одна строка причины.

**Риски:**

- Рост времени **полного** `pnpm test` при большом числе `*.fixture.test.tsx` — смягчение: волны, при необходимости субсет Jest для тяжёлых фикстур (см. ниже).
- **Провайдерный ад** — провайдеры в Cosmos добавляются **по факту** Render Error; Jest использует общий хелпер обёртки.

---

## Data Contracts & Types

Не API. Договорённости по репозиторию:

| Артефакт | Контракт |
|----------|----------|
| Фикстура | `ComponentName.fixture.tsx` колокированно; **`export default { VariantName, … }`** (имена вариантов стабильны, PascalCase) |
| Jest | `ComponentName.fixture.test.tsx` колокированно **или** агрегирующий файл волны в `satib/cosmos/` (дефолт — колокация) |
| Тема | Без сырого `#hex` / произвольного `rgba` в фикстурах — **токены** / `useTheme<AppRestyleTheme>()` (Crystal) |

---

## Edge Cases & Acceptance Criteria (из /step4)

**Jest и ключи фикстуры**

- По умолчанию Jest монтирует **все** экспортируемые из `default { … }` варианты.
- Если вариантов **>5** и они **визуально тривиальны**, в таблице очереди колонка **`jestMount`**: `all` | `subset` + краткая причина (решение на волну).

**Провайдеры**

- Компонент требует `NavigationContainer` / Lingui / RQ — обёртка через общий хелпер в `satib/test-utils/` (например расширение паттерна `renderWithRestyle` + опции `lingui`, `navigation`).

**Сайд-эффекты на import**

- Либо мок в тесте, либо перенос волны / allowlist с причиной.

**Критерии приёмки эпика**

1. Инвентаризация выполнена и зафиксирована (таблица + числа).
2. Allowlist исключений задокументирован.
3. Очередь исчерпана волнами (или явно отложенные пункты с тегом).
4. Каждая волна: новые/обновлённые фикстуры + Jest по правилам выше.
5. `pnpm exec tsc --noEmit` и полный `pnpm test` — green.
6. Ручной `pnpm cosmos` на фикстурах волны — без падений.

**Non-goals (v1)**

- Автоматический запуск React Cosmos в CI.
- Скриншот-тесты / Percy (отдельный эпик при необходимости).

---

## User Flows & Diagrams

Пользовательский продуктовый флоу не меняется. **Dev flow:**

1. Взять следующую пачку из очереди.
2. Добавить/обновить `*.fixture.tsx` + `*.fixture.test.tsx` (или тест волны).
3. При ошибке контекста — дополнить `App.cosmos.tsx` или хелпер Jest.
4. Прогон `tsc`, `pnpm test`, ручной Cosmos.
5. Обновить таблицу очереди (статус волны / компонента).

```mermaid
flowchart LR
  INV[Инвентаризация] --> Q[Приоритетная очередь]
  Q --> W[Волна 8 to 15]
  W --> F[fixture.tsx]
  W --> J[fixture.test.tsx]
  F --> COSMOS[pnpm cosmos]
  J --> TST[pnpm test]
```

---

## Architecture Decisions

| # | Решение | Примечание |
|---|---------|------------|
| D1 | Процесс **вариант C** — инвентаризация + очередь + волны | См. `memory-bank/tasks.md` Backlog, `memory-bank/progress.md` IDEA `/step4` |
| D2 | **Cosmos + Jest** обязательны на волну | Один источник вариантов — default export объекта |
| D3 | Колокация **дефолт** для Jest-тестов фикстур | Агрегатор в `satib/cosmos/` — опционально |
| D4 | Общий **хелпер обёртки** в `satib/test-utils/` | Снижение дублирования с `sc-m6-screen-decomposition.fixture.test.tsx` |
| D5 | Провайдеры Cosmos — **по необходимости**, не превентивно | Порядок — как в `memory-bank/systemPatterns.md` / `App.cosmos.tsx` |

Отдельный ADR под эпик **не требуется**, пока нет спорных технических развилок вне существующих правил колокации и Crystal.

---

## R&D References

— (при появлении codemod / скриншот-пайплайна — добавить ссылку)

---

## Execution Plan

### Phase 0 — Подготовка

| Step | Действие | DoD |
|------|----------|-----|
| P0.1 | Создать/заполнить `memory-bank/features/react-cosmos-coverage-max/README.md` — таблица очереди (колонки: path, hasFixture yes/defer, priority, wave, jestMount, notes) | README — канон очереди |
| P0.2 | Инвентаризация: список кандидатов в scope (скрипт или `rg` + ручная чистка) | Число кандидатов + ссылка на таблицу |
| P0.3 | Allowlist исключений v0 | Таблица или список в README |
| P0.4 | (При необходимости) хелпер `wrapForFixtureUi` / расширение `renderWithRestyle` | Юнит-тест или использование в первой волне |

### Phase 1..N — Волны

| Step | Действие | DoD |
|------|----------|-----|
| Wn.1 | Выбрать 8–15 компонентов из очереди (P0 → P1 → …) | Строки в таблице: wave = n |
| Wn.2 | Для каждого: `*.fixture.tsx` + минимум **Default**; loading/error по смыслу | Cosmos открывается |
| Wn.3 | Для каждого: Jest монтирует варианты по правилам § Edge Cases | Тесты green |
| Wn.4 | `tsc` + полный `pnpm test` + ручной Cosmos | Запись в `progress.md` или README (волна n done) |

### Phase Z — Закрытие

| Step | Действие | DoD |
|------|----------|-----|
| Z.1 | Очередь пуста или остатки явно отложены | Статус RFC → done / deferred |
| Z.2 | `/reflect` + при необходимости архив | По playbook Memory Bank |

---

## Revision history

| Date | Change |
|------|--------|
| 2026-04-06 | Черновик RFC из IDEA `/step1`–`/step4` + Backlog `tasks.md` |
| 2026-04-06 | `/sync_rfc`: Status **approved**, микротаски **CC-M0.x** в `tasks.md` § Active Tasks; Backlog-пункт продвинут в Active |
| 2026-04-06 | `/sync_rfc` (complete): `activeContext.md`, `progress.md` § `/sync_rfc`, `decisionLog.md`, индекс `rfc.md`; Backlog — короткая ссылка без дубля длинного описания |
| 2026-04-06 | `/microtasks`: `tasks.md` — блок **`### Microtasks`**; RFC **Document links** → уточнение путей; Backlog — волны **2+**, толстые `*.screen.tsx` при **CC-M0.2** |
| 2026-04-05 | `/build` **CC-M0.1–M0.4:** hub README — полная таблица (**172** / **92** с фикстурой / **80** без), allowlist v0, defer **CC-M0.4**; `tasks.md` — микротаски Phase 0 закрыты |
| 2026-04-05 | **`/build` CC-Z.1:** остаток **40** путей → **`hasFixture=defer`** + § **Остаток (CC-Z.1)** в hub; RFC **Status: done (v1)**; без висящих `no` |
| 2026-04-05 | **`/build` CC-Z.2:** `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md`; архив задачи не создавался (SoT — hub + progress) |
