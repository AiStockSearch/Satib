# TASK ARCHIVE: MenuHome — trailing код локали («Язык»)

## METADATA

- **Task ID:** `menu-language-row-trailing-locale-2026-04-12`
- **Dates:** 2026-04-12 (`/rnd` → `/build` → `/reflect` → `/archive`)
- **Complexity:** Level 1 (UX-инкремент)
- **Archive path:** `memory-bank/archive/2026-04-12T2130-menu-language-row-trailing-locale/`

## SUMMARY

На экране **`MenuHome`** в строке выбора языка отображается **код активной локали** (`RU`, `UZ`, …) слева от шеврона за счёт поля **`SettingsActionRowModel.value`** и **`locale.toUpperCase()`** из **`LanguageContext`**. В **`useMemo`** для блоков меню в deps добавлен **`locale`**, чтобы суффикс обновлялся при смене языка.

## PROBLEM

В списке меню у пункта «Язык» не было видно **текущей** локали без открытия модалки; требовалось поведение как в референсе (код у стрелки).

## REQUIREMENTS

- Показать текущую локаль **рядом со стрелкой**.
- Без новых компонентов, где возможно; реактивность при смене языка.
- Соблюдение Connected / Lingui-паттернов репозитория.

## IMPLEMENTATION

- **`satib/screens/MenuHome/MenuHome.connected.tsx`:** для `menu-language` — `value: locale.toUpperCase()`; deps `useMemo(blocks)` — добавлен `locale` наряду с `...linguiMemoDeps(i18n)`.
- **`satib/components/Molecules/SettingsActionRow`:** без изменений API — использовано существующее **`row.value`**.

## TESTING

- **Jest + RNTL:** `satib/screens/MenuHome/MenuHome.connected.test.tsx` — проверка `language?.value === 'RU'` при дефолтной локали в **`LanguageProvider`**.
- **Gate при /build:** `pnpm --dir satib test` с таргетом на файл теста — green.

## LESSONS LEARNED

- Перед кастомной разметкой проверять возможности **`SettingsActionRow`** (`value`, `badgeCount`, `leftIcon`).
- Значения из **`LanguageContext`** в мемо меню требуют явного **`locale`** в deps, не только **`linguiMemoDeps(i18n)`**.

## IMPACT

- **UX:** быстрый ориентир по языку в **`MenuHome`**.
- **Архитектура:** без новых ADR; опора на **`adr-20260411`** (Lingui memo deps) и существующую модель строк настроек.

## RELATED FLOW

- Контекст навигации меню: **`memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md`** (опционально однострочник про trailing value — не вносился в RFC при архивации).

## REFERENCES

- **Reflection (канон):** `memory-bank/reflection/reflection-menu-language-row-trailing-locale-2026-04-12.md`
- **R&D (канон):** `memory-bank/creative/rnd-menu-language-row-trailing-locale-2026-04-12.md`
- **Cursor proposal (канон):** `memory-bank/reflection/cursor-update-proposal-menu-language-row-trailing-locale-2026-04-12.md`
- **Снапшоты в этой папке:** `reflection-menu-language-row-trailing-locale-2026-04-12-snapshot.md`, `rnd-menu-language-row-trailing-locale-2026-04-12-snapshot.md`, `cursor-update-proposal-menu-language-row-trailing-locale-2026-04-12-snapshot.md`, `tasks-2026-04-12-menu-language-row-trailing-locale-excerpt.md`, `progress-2026-04-12-menu-language-row-trailing-locale-excerpt.md`
- **ADR (read-only, смежный):** `memory-bank/decisions/adr-20260411-lingui-memo-locale-deps-realtime-reactivity.md`
