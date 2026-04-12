# System patterns (Carelink mobile)

Краткие правила кода и инструментов для `satib`. Детали стека — в playbook (`.cursor/rules/.../carelink-playbook.mdc`).

## Theme (Crystal): Shopify Restyle + Polaris tokens

**Новый UI** опирается на **`@shopify/restyle`** и **`@shopify/polaris-tokens`**: семантическая тема собирается через `createTheme` (см. `satib/theme/restyleTheme.ts`), провайдер — `AppRestyleProvider` в `satib/wrapper/AppWrapper.tsx`. Для цветов/отступов в новых компонентах предпочитать `useTheme<AppRestyleTheme>()` и токены темы; **legacy `StyleSheet`** с хардкодом мигрируют **при касании** файла. Параллельно ведётся эпик **Crystal Phase E** (RFC §Phase E): поэтапное устранение произвольного `#RRGGBB` в `satib` по волнам E1–E9 с DoD на волну — см. `memory-bank/tasks.md` и `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md`.

**RNTL:** компоненты с `useTheme<AppRestyleTheme>()` в изолированных тестах рендерить через **`renderWithRestyle`** (`satib/test-utils/renderWithRestyle.tsx`) либо вручную обёрткой `<AppRestyleProvider forcedScheme='light'>`.

**Governance (RF-C1):** импорт `@shopify/polaris-tokens` только в `satib/theme/restyleTheme.ts`; новые ключи — в том же PR, что миграция волны.

**RF-C2 (триггер):** общий Restyle-примитив (`createBox` / `createText` и т.п.) выносить, когда в коде появятся **два** одинаковых таких паттерна; до этого — `useTheme` + `StyleSheet.create` в `useMemo` (как сейчас).

**ADR:** `memory-bank/decisions/adr-20260326-restyle-polaris-default.md`.

## Lingui: `useMemo` / `useCallback` and locale changes

Satib uses a **singleton** `i18n` (`satib/i18n/i18nInstance.ts`); `i18n.activate(locale)` updates the catalog **without** changing the `i18n` object reference. Any `useMemo` / `useCallback` that builds translated strings and lists only **`[i18n]`** in its dependency array can **keep stale copy** after a language switch.

**Rule:** whenever the memo/callback body uses `i18n._(…)`, macros, or helpers like `buildX(i18n)`, include **`i18n.locale`** in deps (typically **`[i18n, i18n.locale]`**).

**Helper (optional, same semantics):** `linguiMemoDeps(i18n)` in `satib/i18n/linguiMemoDeps.ts` returns `[i18n, i18n.locale]` for use as the tail of a dependency array (e.g. `useMemo(() => …, [...other, ...linguiMemoDeps(i18n)])` or alone if nothing else).

**R&D / task:** `memory-bank/creative/rnd-lingui-locale-realtime-reactivity-2026-04-11.md`, `lingui-locale-realtime-reactivity` in `memory-bank/tasks.md`. **Regression test:** `satib/screens/Home/hooks/__tests__/useHomeCustomText.test.tsx` (locale switch → title string).

**Follow-up (not v1):** long lists where `renderItem` closes over copy may need `extraData={locale}`; React Query keys that embed user-facing strings; non-Lingui literals.

**Catalog format (JSON) + compile:** каталоги в репозитории — **`satib/locales/*.json`** (`@lingui/format-json`, style `lingui`); **`lingui compile`** пишет **`satib/locales/*.js`** для импорта в рантайме. **Не** задавать **`pseudoLocale`** равным **`sourceLocale`** (иначе «ломается» прод-локаль при compile).

**Runtime `i18n.load`:** скомпилированный объект **`messages`** может быть **immutable** (freeze / bundler). Перед **`i18n.load(locale, messages)`** передавать **глубокую копию** (в коде: **`JSON.parse(JSON.stringify(messages))`** — см. **`satib/i18n/i18nInstance.ts`**). **ADR:** `memory-bank/decisions/adr-20260412-lingui-json-catalogs-metro-runtime.md`.

**MT hygiene:** после внешнего заполнения **`translation`** прогонять **`satib/scripts/fix-locale-translation-entities.mjs`** при появлении HTML entities / bogus тегов.

## Map picker: геокод (Expo Location) и порт `MapGeocodePort`

Контракт **`MapGeocodePort`** (`satib/core/maps/fabric/geocoding.port.ts`) — единый вход для **поиска по строке** и **reverse** по координатам. Для экрана **`CategoryFiltersMapPicker`** реализация — фабрика **`createExpoMapPickerGeocodePort`** (`satib/screens/CategoryFiltersMapPicker/data/createExpoMapPickerGeocodePort.ts`): сначала локальные кандидаты по `MAP_PICKER_CITY_VIEW_BOUNDS`, затем **`expo-location`** `geocodeAsync` / `reverseGeocodeAsync`, подпись fallback через колбэк **`coordinateFallbackLabel`** (Lingui остаётся в Connected).

**Повторное использование:** другой Connected создаёт порт с нужным `coordinateFallbackLabel`, вызывает `searchByText` / `reverseByCoordinate`, затем применяет доменные хелперы (`resolveDeterministicGeocodeCandidate`, `applySearchCandidate`, …) и обновляет маркер/камеру по тому же паттерну, что **`runAddressSearch`** / **`onPickPreset`** в `CategoryFiltersMapPicker.connected.tsx`. **ADR:** `adr-20260326-category-filters-map-picker-yandex-google-fallback.md` (карта), R&D: `rnd-yandex-mapkit-arbitrary-address-marker-2026-04-12.md` (Option 1).

## Pattern: “Resilient Block Shell” (RBS)

Название для воспроизведения: **RBS — Resilient Block Shell**.

Это паттерн для **экранных блоков/организмов**, где есть:
- независимые состояния `loading / empty / error / content`,
- динамическая/анимируемая высота (например, “1 ряд vs 2 ряда”),
- need-to-debug (Cosmos сценарии),
- dev-only UI логирование действий и смен состояний.

### Principles

- **Connected owns the machine**: верхний уровень (connected/flow) управляет состоянием, переходами, retry, политиками “скрывать/показывать”, и эмитит события.
- **UI stays dumb**: view/organism получает уже готовые `status`, `items`, `handlers`; не знает про источники данных и инфраструктуру.
- **One height source of truth**: высоты/spacing для skeleton и content считаются из общих констант, чтобы не было “прыжков”.
- **Deterministic transitions**: логируем только **смены** (`prev → next`), а не каждый render (без спама).
- **Dev-only observability**: UI-логи включены только в dev; поля редактируются через `core/logger/Logger.ts`.
- **Cosmos runtime verification**: отдельный интерактивный fixture с кнопками/автоплеем для прогонов сценариев.

### Reference implementation (satib)

- **Subcategories block**
  - Organism: `satib/components/Organisms/HomeSubcategoriesAnimatedBlock/HomeSubcategoriesAnimatedBlock.tsx`
  - Connected wrapper (state transitions + actions logs): `satib/components/Organisms/HomeSubcategoriesAnimatedBlock/HomeSubcategoriesAnimatedBlock.connected.tsx`
  - forwardRef controller (imperative visibleCount): `satib/components/Organisms/HomeSubcategoriesAnimatedBlock/HomeSubcategoriesAnimatedBlock.controller.tsx`
  - Cosmos debug: `satib/screens/Home/Home.integration.fixture.tsx` → `SubcategoriesHeightDebug`

- **Dev-only UI logging**
  - Helper: `satib/core/logger/uiLog.ts` (prefix `[ui]`)
  - Redaction: `satib/core/logger/Logger.ts`

- **Canonical L/E/E (modals)**
  - `satib/components/Molecules/Modal/ModalState.tsx` (+ `logContext`)

### When to apply

- Блок на экране должен быть устойчив к частичным сбоям и не “ломать” весь экран.
- Есть UX-важные различия высоты/композиции при `items.length` (1–2 vs 3+).
- Нужны быстрые debug-прогоны (Cosmos) и логирование действий (tap/scroll/retry).
