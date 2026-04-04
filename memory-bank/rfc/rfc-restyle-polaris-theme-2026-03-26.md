# RFC: React Native Crystal — Shopify Restyle + Polaris tokens

**Task ID:** `restyle-polaris-theme-2026-03-26`  
**Status:** Accepted (foundation + RFC phases B–D implemented 2026-03-26; planned migration waves C3a–c done; further screens — по касанию)  
**ADR:** `memory-bank/decisions/adr-20260326-restyle-polaris-default.md`  
**R&D:** `memory-bank/creative/rnd-mobile-unified-design-tokens.md`  
**References:** [Shopify Restyle — Design System guide](https://shopify.github.io/restyle/guides/shopify-design-system), [Restyle dark mode](https://shopify.github.io/restyle/)

---

## 1. Summary & Architecture Overview

### 1.1 Цель

Зафиксировать **единую тему мобильного UI** на базе **`@shopify/restyle`** + **`@shopify/polaris-tokens`** (внутреннее имя направления — **React Native Crystal**): типобезопасные семантические `colors` / `spacing`, предсказуемый light/dark, единая точка расширения для новых экранов и компонентов.

### 1.2 Границы

| Слой | Объём |
|------|--------|
| Mobile (`satib`) | Тема, провайдер, новые/мигрируемые компоненты, Jest/Cosmos |
| Backend / API | Не затрагивается |
| Shared contracts | Не затрагиваются |

### 1.3 Архитектура (высокий уровень)

- **Источник токенов:** `themes` из `@shopify/polaris-tokens` (light: `light-mobile`, dark: `dark-experimental`).
- **Сборка темы Restyle:** `createTheme({ colors, spacing, ... })` в `satib/theme/restyleTheme.ts`; экспорт `AppRestyleTheme`, `appRestyleThemeLight` / `appRestyleThemeDark`.
- **Провайдер:** `AppRestyleProvider` оборачивает дерево приложения и передаёт в Restyle `ThemeProvider` актуальную тему по `useColorScheme()` с опцией **`forcedScheme`** для тестов и React Cosmos.
- **Точка монтирования:** `satib/wrapper/AppWrapper.tsx` (внутри `SafeAreaProvider` и соседних провайдеров).
- **Legacy:** существующий UI на `StyleSheet` и локальных цветах **сосуществует**; миграция **по касанию** файла/фичи (см. `memory-bank/systemPatterns.md`).

### 1.4 As-built baseline (фаза foundation, 2026-03-26)

Уже в репозитории:

- `satib/theme/restyleTheme.ts` — маппинг Polaris → семантические ключи + `rem` → px для `spacing`.
- `satib/theme/AppRestyleProvider.tsx` — `ThemeProvider` + `useColorScheme` / `forcedScheme`.
- `satib/theme/index.ts` — публичный баррель.
- `satib/theme/AppRestyleProvider.test.tsx` — Jest smoke под `forcedScheme='light'`.
- `satib/wrapper/AppWrapper.tsx` — проп `restyleScheme` → `forcedScheme`.
- `satib/App.cosmos.tsx` — фиксированная светлая схема для стабильных скриншотов.
- Пилот: `satib/screens/NotFound/components/NotFoundIllustration.tsx` — `useTheme<AppRestyleTheme>()`.

**Импорт Restyle:** `createTheme` — **именованный** экспорт (`import { createTheme } from '@shopify/restyle'`), иначе Jest/CJS даёт `(0, _restyle.default) is not a function`.

**Зависимости:** `@shopify/restyle`, `@shopify/polaris-tokens` должны быть закреплены в `satib/package.json` + `pnpm-lock.yaml` в том же PR/ветке, что и код темы (избегать «код без deps» в чистом clone).

---

## 2. Cross-Boundary Data Contracts (API / Types)

Backend-контракты не меняются. На клиенте важны **типы темы** и **дисциплина импорта**.

### 2.1 Публичный тип темы

- **`AppRestyleTheme`** — `typeof appRestyleThemeLight` (или эквивалент из `restyleTheme.ts`).
- Потребители: `useTheme<AppRestyleTheme>()`, типизация `createBox` / `createText` при введении Restyle-примитивов.

### 2.2 Семантические ключи `colors` (текущий набор)

Канонический список живёт в `satib/theme/restyleTheme.ts` (например: `body`, `backgroundRegular`, `foregroundRegular`, `highlightPrimary`, `errorPrimary`, `borderSubtle`, …). Расширение — только через этот модуль + обновление типов Restyle.

### 2.3 `spacing`

Числовые ключи `none`, `xxs` … `xxl` из перевода Polaris `space-*` в px (`remTokenToPx`).

### 2.4 Нет смешения с другими ThemeProvider

До явного ADR не вводить второй глобальный провайдер «своей» темы поверх Restyle; фиче-специфичные токены — либо расширение `AppRestyleTheme`, либо локальные константы без дублирования палитры.

---

## 3. Step-by-step Execution Plan

### Phase A — Foundation (DONE)

| Step | Действие | Путь / артефакт | DoD |
|------|----------|-----------------|-----|
| A1 | Зависимости | `satib/package.json`, `satib/pnpm-lock.yaml` | пакеты установлены, lock согласован |
| A2 | Тема | `satib/theme/restyleTheme.ts` | `createTheme`, экспорт light/dark, `AppRestyleTheme` |
| A3 | Провайдер | `satib/theme/AppRestyleProvider.tsx` | системная тема + `forcedScheme` |
| A4 | Корень приложения | `satib/wrapper/AppWrapper.tsx` | cold start без ошибки контекста |
| A5 | Cosmos | `satib/App.cosmos.tsx` | `restyleScheme` / обёртка без missing theme |
| A6 | Пилот UI | `NotFoundIllustration.tsx` | `useTheme` для минимум одного визуального токена |
| A7 | Тест | `satib/theme/AppRestyleProvider.test.tsx` | green в CI-таргете |
| A8 | Документация | `memory-bank/systemPatterns.md` | абзац Crystal + ссылка на ADR |

### Phase B — Закрепление зависимостей в VCS

| Step | Действие | DoD |
|------|----------|-----|
| B1 | Коммит `package.json` + lock с `@shopify/restyle` / `@shopify/polaris-tokens` | чистый `pnpm install` после clone |

### Phase C — Расширение темы и примитивов (по приоритету продукта)

| Step | Действие | Пути (ориентиры) | DoD |
|------|----------|------------------|-----|
| C1 | Добавить недостающие семантические `colors` / `spacing` при реальных кейсах | `restyleTheme.ts` | нет «сырых» Polaris-ключей в экранах |
| C2 | Ввести shared Restyle-примитивы (`Box`, `Text`) при втором+ использовании | `satib/components/Atoms/` или `satib/theme/` | экспорт через `index.ts`, fixtures по playbook |
| C3 | Миграция высокотрафиковых экранов волнами | `satib/screens/*`, `satib/components/*` | визуальная регрессия проверена (Cosmos/ручной чеклист) |

### Phase D — Качество и CI

| Step | Действие | DoD |
|------|----------|-----|
| D1 | Документировать в playbook исключение: новый UI — Restyle-токены там, где применимо | `.cursor/rules/.../carelink-playbook.mdc` при необходимости |
| D2 | При падениях тестов из-за `useTheme` без провайдера — общий `renderWithRestyle` helper | `jest.setup` или `test-utils` |

---

## 4. Edge Cases, Testing & Observability

### 4.1 Edge cases

- **Нет `ThemeProvider`:** любой `useTheme()` бросает; изолированные тесты рендерят через `AppRestyleProvider` или helper с `forcedScheme`.
- **Несовпадение CJS/ESM:** только именованные импорты из `@shopify/restyle` для функций фабрик (`createTheme`, `ThemeProvider`, `useTheme`).
- **Смена системной темы:** объект темы в `useMemo` по схеме; нет лишних пересозданий без смены `light`/`dark`.
- **Cosmos:** стабильные скриншоты — явный `restyleScheme='light'` (или dark по сценарию).
- **Polaris token rename / major bump:** централизованный фикс только в `restyleTheme.ts`; зафиксировать версию пакета в release notes.

### 4.2 Acceptance criteria (миграция компонента)

- [ ] Цвета/отступы читаются из `useTheme<AppRestyleTheme>()` или Restyle-примитивов, а не из дублирующих hex для того же смысла.
- [ ] `StyleSheet.create` сохраняется; inline styles — по playbook не использовать.
- [ ] `testID` и поведение не ломаются.
- [ ] Линтер по затронутым файлам без новых ошибок.

### 4.3 Test matrix

| Уровень | Что проверять |
|---------|----------------|
| Unit | `AppRestyleProvider` smoke; при появлении helpers — маппинг токенов (`remTokenToPx` edge: NaN, пустая строка). |
| RNTL | Экраны/организмы после миграции — рендер под провайдером. |
| Cosmos | Новые/изменённые fixtures с провайдером (уже через `AppWrapper` в `App.cosmos.tsx`). |

### 4.4 Observability

Логирование не обязательно для темы. При отладке: **не** логировать полный объект темы в production-сборках; при необходимости — dev-only флаг.

---

## 5. Memory Bank Updates (предложения)

- **`memory-bank/systemPatterns.md`** — уже содержит секцию Crystal; при смене политики миграции — обновить.
- **`memory-bank/tasks.md`** — ссылка на этот RFC в задаче Crystal; **активное закрытие Phase E:** task_id **`crystal-phase-e-residual-2026-04-06`**, микротаски **E-M0–E-M6** (обновлено `/microtasks` 2026-04-06); follow-up также через `/sync_rfc` / `/microtasks`.
- **`memory-bank/decisionLog.md`** — при крупных отклонениях от ADR — новая запись или superseding ADR.
- **Playbook:** если правило «только StyleSheet» конфликтует с Restyle-примитивами, добавить явное исключение и отсылку к ADR-20260326.

---

## Phase E — Full hex elimination (epic, 2026-03-25+)

Цель: в `satib` не оставлять произвольного hex в UI, тестах и fixtures (кроме явного allowlist в теме/ADR), с сохранением **RF-C1** (Polaris только в `restyleTheme.ts`).

| Волна | Зона | Статус (снимок) |
|-------|------|-----------------|
| E1 | Общие модалки, `Molecules/Modal`, `wrapper/Modal`, shared modal styles | В работе / частично закрыта в кодовой базе |
| E2 | Wallet / платежи | Частично: кластер `Wallet*`, `MyWallet.screen`, ключи `wallet*` в теме |
| E3 | `ChatDialog`, `Chats`, `ChatListItem`, support card | Частично: экраны + connected на токены `chat*` |
| E4 | `advertisement-screen`, listing molecules | Остались hex в компонентах/fixtures |
| E5 | Notifications, Settings, Profile | Остались hex |
| E6 | `CategoryFilters*`, map picker `*.styles.ts` | Остались hex |
| E7 | Marketing, Home organisms, `*.assets.ts` | Остались hex |
| E8 | AppHeader (часть), shell, `constants/Colors.ts` | `Colors.ts` → shim от `appRestyleThemeLight/Dark`; таббар/legal footer без hex в стилях |
| E9 | Оставшиеся `*.test.tsx` / `*.test.ts` / `*.fixture.tsx` / `*.integration.fixture.tsx` | ✅ **E-M5 закрыт** (`/build` 2026-04-04): `rg` по hex и `rgb(`/`rgba(` на globs тестов и фикстур в `satib/` → 0; токены `appRestyleThemeLight.colors`; `briefHintToast` defaults на семантику темы. |

**Верификация:** `rg '@shopify/polaris-tokens'` вне `satib/theme/restyleTheme.ts` = 0; по мере волн — `rg '#[0-9A-Fa-f]{3,8}\\b' satib --glob '*.{ts,tsx}'` → сходимость к нулю.

---

## Open Questions

1. Нужен ли отдельный **Maestro**-сценарий на смену системной темы (только когда появится стабильный `testID` на эталонном экране)?
2. Целесообразность **второй волны** типов: генерация строгого union ключей `colors` из одного источника с Polaris (out of scope до запроса команды).

---

## Revision history

| Date | Change |
|------|--------|
| 2026-03-26 | Первичная генерация `/generate_rfc`: foundation задокументирован как as-built, дальнейшие фазы — миграция и CI. |
| 2026-03-24 | `/sync_rfc`: микротаски Phase B–D перенесены в `memory-bank/tasks.md` (активная задача Crystal RFC follow-up); индекс `memory-bank/rfc.md` обновлён; дубликаты в Backlog по этому RFC убраны. |
| 2026-03-26 | `/microtasks`: RF-C3 разбит на **RF-C3a–c** (оболочка, home molecules, Details); уточнены **scope / depends on / DoD** для всех RF-*; Backlog пополнен (`remTokenToPx` tests, wave 4+, optional codegen). |
| 2026-03-25 | Добавлена **Phase E — Full hex elimination** (волны E1–E9, инвентаризация и DoD); статус волн — живой снимок в таблице §Phase E. |
| 2026-04-06 | `/microtasks`: чеклист закрытия Phase E в `memory-bank/tasks.md` (E-M0–E-M6, task_id `crystal-phase-e-residual-2026-04-06`); §5 — ссылка на активные микротаски. |
| 2026-04-04 | `/build`: **E-M5** — волна E9 (тесты + фикстуры + `briefHintToast`); **E-M6** — обновление таблицы §Phase E и `progress.md`. |
