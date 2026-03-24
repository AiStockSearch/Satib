# System patterns (Carelink mobile)

Краткие правила кода и инструментов для `satib`. Детали стека — в playbook (`.cursor/rules/.../carelink-playbook.mdc`).

## Theme (Crystal): Shopify Restyle + Polaris tokens

**Новый UI** опирается на **`@shopify/restyle`** и **`@shopify/polaris-tokens`**: семантическая тема собирается через `createTheme` (см. `satib/theme/restyleTheme.ts`), провайдер — `AppRestyleProvider` в `satib/wrapper/AppWrapper.tsx`. Для цветов/отступов в новых компонентах предпочитать `useTheme<AppRestyleTheme>()` и токены темы; **legacy `StyleSheet`** с хардкодом мигрируют **при касании** файла, без массового рефакторинга.

**RNTL:** компоненты с `useTheme<AppRestyleTheme>()` в изолированных тестах рендерить через **`renderWithRestyle`** (`satib/test-utils/renderWithRestyle.tsx`) либо вручную обёрткой `<AppRestyleProvider forcedScheme='light'>`.

**ADR:** `memory-bank/decisions/adr-20260326-restyle-polaris-default.md`.
