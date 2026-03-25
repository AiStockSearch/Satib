# System patterns (Carelink mobile)

Краткие правила кода и инструментов для `satib`. Детали стека — в playbook (`.cursor/rules/.../carelink-playbook.mdc`).

## Theme (Crystal): Shopify Restyle + Polaris tokens

**Новый UI** опирается на **`@shopify/restyle`** и **`@shopify/polaris-tokens`**: семантическая тема собирается через `createTheme` (см. `satib/theme/restyleTheme.ts`), провайдер — `AppRestyleProvider` в `satib/wrapper/AppWrapper.tsx`. Для цветов/отступов в новых компонентах предпочитать `useTheme<AppRestyleTheme>()` и токены темы; **legacy `StyleSheet`** с хардкодом мигрируют **при касании** файла, без массового рефакторинга.

**RNTL:** компоненты с `useTheme<AppRestyleTheme>()` в изолированных тестах рендерить через **`renderWithRestyle`** (`satib/test-utils/renderWithRestyle.tsx`) либо вручную обёрткой `<AppRestyleProvider forcedScheme='light'>`.

**Governance (RF-C1):** импорт `@shopify/polaris-tokens` только в `satib/theme/restyleTheme.ts`; новые ключи — в том же PR, что миграция волны.

**RF-C2 (триггер):** общий Restyle-примитив (`createBox` / `createText` и т.п.) выносить, когда в коде появятся **два** одинаковых таких паттерна; до этого — `useTheme` + `StyleSheet.create` в `useMemo` (как сейчас).

**ADR:** `memory-bank/decisions/adr-20260326-restyle-polaris-default.md`.
