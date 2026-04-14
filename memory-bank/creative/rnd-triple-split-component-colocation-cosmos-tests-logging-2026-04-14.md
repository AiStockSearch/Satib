# R&D: Triple Split, component colocation, Cosmos fixtures, test depth, and UI logging

**Date:** 2026-04-14  
**Task:** triple-split-component-colocation-cosmos-tests-logging-2026-04-14  
**Status:** final  
**Triggered by:** /rnd

## Research Question
Какой подход к организации экранов и компонентных артефактов (Triple Split, colocation, Cosmos fixtures, тесты, wrappers, UI-логирование) лучше всего соответствует ограничениям Carelink/Satib и уже принятым ADR?

## Constraints (non-negotiable)
- Stack: Go backend + React Native/Expo + TypeScript; навигация только через React Navigation.
- Экранный слой обязан следовать Triple Split (`index.ts`, `*.connected.tsx`, `*.screen.tsx`).
- Для UI-компонентов действует colocation: компонент, стили, тест, fixture и `index.ts` рядом.
- Для сложных/критичных UI-состояний нужен Cosmos-first подход (fixtures как рабочий visual/debug слой, не формальность).
- Логирование должно быть структурированным, безопасным (без PII/секретов) и жить в connected/domain слое, а не в "тупом" view.
- Existing ADRs that apply:
  - `memory-bank/decisions/adr-20260326-cosmos-fixtures-and-test-hardening.md`
  - `memory-bank/decisions/adr-20260414-paid-services-promotion-full-component-cosmos-tests.md`
  - `memory-bank/decisions/adr-20260414-paid-services-promotion-preview-global-organism.md`

## Options

### Option 1 — Thin Triple Split only, minimal tests/fixtures
Сохранить только базовый split по экранам (index/connected/screen), а fixtures и глубину тестов оставлять выборочно, без общей политики. Логирование только на high-level события открытия/закрытия экранов.

Implementation sketch:
- `index.ts` реэкспортирует connected.
- `connected` готовит данные и handlers.
- `screen` рендерит UI.
- Тесты в основном smoke (mount + несколько кликов).
- Cosmos не обязателен для каждого нового компонента.

### Option 2 — Triple Split + strict component colocation + Cosmos as first-class artifact + layered tests (recommended)
Закрепить полноценный слой организации: экран по Triple Split, локальные/переиспользуемые компоненты по colocation, fixture-файлы как обязательный dev/debug контракт для UI-состояний, тесты в матрице A/B/C-level, логирование через typed-события в connected/domain.

Implementation sketch:
- Экран:
  - `index.ts` — точка входа/публичный API.
  - `*.connected.tsx` — orchestration: i18n, navigation, hooks, domain calls, analytics/log events.
  - `*.screen.tsx` — stateless view (props in -> UI out).
- Компоненты:
  - Папка `ComponentName/` с `ComponentName.tsx`, `ComponentName.styles.ts` (если нужно), `ComponentName.fixture.tsx`, `ComponentName.test.tsx`, `index.ts`.
- Cosmos:
  - fixture обязателен для UI с несколькими состояниями (loading/empty/error/content, selected/unselected, modal open/close).
  - если fixture требует провайдеры, подключать их через `App.cosmos.tsx` либо общий test/fixture helper.
- Тесты:
  - A-level: pure/domain utils hooks reducers (быстрые unit).
  - B-level: component/view tests (RNTL, проверка UI-contract + interaction).
  - C-level: connected/integration tests (проверка wiring, навигации, side-effects, runtime guards).
- Wrappers и hooks:
  - кастомные hooks в `hooks/` или feature/domain; в screen не размещать бизнес-логику.
  - runtime wrappers (`withRuntimeSafeScreen`) подключать на уровне connected export.
- Логирование:
  - события: open/close, action tap, blocked transition, fallback path, error key.
  - payload только безопасный: id, flags, step, durations, result, errorKey; без токенов/телефонов/кодов.

### Option 3 — Heavy governance: mandatory Cosmos + visual snapshots + full integration coverage for every screen
Сделать максималистский режим: для каждого экрана и компонента обязательны Cosmos variants, snapshot/visual baseline и расширенная интеграционная матрица плюс обязательные лог-схемы.

Implementation sketch:
- Feature checklist не позволяет merge без полного пакета fixture + visual baseline + integration suite.
- Дополнительные CI-этапы на визуальные сравнения.
- Строгая централизация лог-событий по schema registry.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Нейтрально, но легко пропустить лог-утечки из-за слабой дисциплины | Хорошо: event contracts и redaction проще контролировать | Отлично, но высокая сложность governance |
| Go/RN compatibility | Совместимо, но мало гарантий на boundary | Лучший баланс: чистые границы RN слоёв и явные integration points | Совместимо, но overhead для mobile команды |
| Performance | Быстро внедрять, но регрессии ловятся поздно | Быстрый feedback cycle: fixtures + selective C-level tests | Медленнее CI и dev-loop |
| Maintainability | Ниже: знания размазываются | Высокая: единый шаблон экранов/компонентов/тестов | Риск “процесса ради процесса” |
| Docker/CI impact | Минимальный | Умеренный, контролируемый | Высокий (snapshot/visual pipelines) |
| Time to implement | Минимальное | Умеренное (оптимально) | Наибольшее |

## Recommendation
**Option 2** is recommended.

Rationale:
1. Он согласован с текущими ADR и фактической кодовой базой (Paid Services уже подтверждает эффективность подхода).
2. Даёт практическую структуру: Triple Split для экранов + colocation для компонент + fixtures как живой visual/debug слой.
3. Позволяет покрывать тестами ровно настолько глубоко, насколько нужно: A/B/C-level матрица вместо “всё интеграционными”.
4. Укладывается в текущий темп команды без тяжёлого визуального CI с первого шага.
5. Упрощает логирование и аналитику: connected/domain слой становится единственной точкой оркестрации событий.

If inconclusive: не требуется — решение достаточно определено существующими ADR и практикой в репозитории.

## Practical rules to apply in this repo
- Экран всегда стартует с Triple Split:
  - `index.ts` — export only.
  - `ScreenName.connected.tsx` — i18n/navigation/hooks/domain/logging.
  - `ScreenName.screen.tsx` — presentation only.
- Для новых компонентов использовать colocation-папку; в feature-specific папках допускается flat-структура как legacy, но новые артефакты лучше добавлять colocated.
- Fixture нужен всегда, когда компонент имеет 2+ значимых состояния или сложную визуальную ветвистость.
- Подключение к React Cosmos:
  - если fixture использует контексты (Lingui/Restyle/SafeArea/Gesture/Redux/Query), обязательно обеспечить соответствующий provider в `App.cosmos.tsx` или через общий helper.
- Глубина тестов:
  - минимум: B-level (view/component).
  - для критичных flow: A + B + C.
  - C-level обязателен для переходов навигации, runtime wrappers, guarded actions и логируемых бизнес-переходов.
- Значение `index.ts`:
  - фиксирует публичную границу модуля;
  - убирает deep-import в внутренние файлы;
  - облегчает безопасный рефакторинг.
- Hooks:
  - domain-heavy логика в hooks/domain, не в `.screen.tsx`.
  - разделять hooks по ответственности (flow state, derived view model, side effects).
- Wrappers:
  - runtime-safety wrappers применяются на connected export, чтобы ловить падения экрана без загрязнения view.
- Логирование и аналитика:
  - обязательные типы событий: screen lifecycle, CTA actions, fallback branches, error states.
  - для кастомной аналитики использовать стабильные `actionId`/`screen`/`target` + payload-флаги, достаточные для продуктовых воронок.

## Impact on RFC / ADR
- Feeds into RFC: `memory-bank/rfc/rfc-[task_id].md` section: “Architecture / Screen boundaries / Test plan”
- Creates/updates ADR: при внедрении кросс-фичевого enforcement можно создать ADR вида `adr-<date>-triple-split-cosmos-governance.md`.
- Contradicts existing ADR: **NO**

## References
- `memory-bank/decisions/adr-20260326-cosmos-fixtures-and-test-hardening.md`
- `memory-bank/decisions/adr-20260414-paid-services-promotion-full-component-cosmos-tests.md`
- `memory-bank/decisions/adr-20260414-paid-services-promotion-preview-global-organism.md`
- `memory-bank/systemPatterns.md`
