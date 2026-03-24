# ADR-20260326-restyle-polaris-default: базовая тема мобильного UI — Shopify Restyle + Polaris tokens

**Date:** 2026-03-26  
**Status:** Accepted  
**Task:** mobile-unified-theme-tokens  
**Supersedes:** `memory-bank/decisions/adr-20260325-shopify-restyle-not-default.md`  
**Triggered by:** продуктовое решение (stakeholder) + гайд Shopify Restyle Design System

## Context

Ранее ADR-20260325 зафиксировал **отказ от Shopify Restyle** как базовой системы в пользу самописного `ThemeProvider` + токенов.

Принято **новое продуктовое направление**: для единой цветовой гаммы и масштабируемой дизайн-системы в клиенте использовать связку **[@shopify/restyle](https://github.com/Shopify/restyle)** и **[@shopify/polaris-tokens](https://www.npmjs.com/package/@shopify/polaris-tokens)** по официальному гайду [Getting Setup With the Shopify Design System](https://shopify.github.io/restyle/guides/shopify-design-system): `createTheme` + маппинг Polaris-токенов в `colors` / `spacing` и т.д.

В коммуникации также используется формулировка **«React Native Crystal»** — в рамках этого ADR она трактуется как **внутреннее имя того же стандарта** (Restyle + Polaris tokens). Если позже появится отдельный пакет с таким названием, его следует явно сопоставить с этим ADR дополнением.

**Слои:**

- **Mobile (`satib`):** обязательный путь для **новой** темизации и поэтапная миграция существующего UI; Jest/RNTL и React Cosmos получают обёртку `ThemeProvider` из Restyle.
- **Go backend:** не затронут.
- **Shared контракты:** не затронуты.

## Decision

**Принять Shopify Restyle в связке с Polaris tokens как целевую базу темы и типобезопасных стилей в мобильном приложении**, следуя паттерну из официального гайда (импорт `polaris-tokens`, `createTheme`, семантические ключи `colors` / `spacing`).

Самописный глобальный `ThemeProvider` без Restyle **не является** целевой заменой; локальные ad-hoc палитры и разрозненные хексы подлежат **постепенной** замене на токены темы Restyle.

## Alternatives Considered

### Option A — оставить ADR-20260325 (только Context + свои токены) (rejected)

Отклонено в пользу продуктового стандарта: нужна **единая** проверенная система токенов (Polaris) и единый механизм вариантов/темы на Restyle.

### Option B — другая библиотека (Unistyles, styled-only) (rejected)

Не выбрана: зафиксирован стек Shopify из гайда; смена потребует нового ADR.

## Consequences

**Positive:**

- Один канонический каталог цветов/отступов через **Polaris tokens**.
- Типобезопасные стили и предсказуемый **dark mode** через возможности Restyle (см. также [Implementing dark mode](https://shopify.github.io/restyle/) в документации Restyle).
- Меньше «самодельной» дублирующей логики темы.

**Negative / trade-offs:**

- Отход от чистого «только StyleSheet» в новом коде на Restyle-примитивах; **сосуществование** со старым UI до конца миграции.
- Обучение команды API Restyle и дисциплина обёрток для Cosmos/Jest.
- Зависимость от релизов `@shopify/restyle` и `@shopify/polaris-tokens` (нужен периодический audit совместимости с Expo SDK).

**Security impact:** none.

## Implementation Notes

- Добавить зависимости: `@shopify/restyle`, `@shopify/polaris-tokens`.
- Создать `satib/theme/restyleTheme.ts` (или аналог) по образцу гайда: `createTheme`, экспорт `Theme` type, обёртка приложения в `ThemeProvider` из Restyle (рядом с существующими провайдерами в `AppWrapper`).
- Миграция **волнами**: новые компоненты — на Restyle; legacy — трогать при касании экрана.
- Playbook/carelink: зафиксировать исключение «новая тема через Restyle» для избегания конфликта правил.

## References

- Supersedes: `memory-bank/decisions/adr-20260325-shopify-restyle-not-default.md`
- R&D (исторический контекст): `memory-bank/creative/rnd-mobile-unified-design-tokens.md`
- Shopify: [Getting Setup With the Shopify Design System](https://shopify.github.io/restyle/guides/shopify-design-system)
- Restyle: https://github.com/Shopify/restyle
