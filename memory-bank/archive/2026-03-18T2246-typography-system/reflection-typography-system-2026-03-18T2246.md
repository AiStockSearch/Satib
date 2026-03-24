# Reflection: Typography system (satib)

**Task ID**: `typography-system`  
**Date**: 2026-03-18  
**Scope**: Expo + React Native (satib) — fonts registration + Typography component + Cosmos integration

---

## What shipped (code-level)

- **Шрифты зарегистрированы**: `Inter*`, `InterDisplay*`, `SpaceMono` подключены через `expo-font` в `useFontLoader()`.
- **Cosmos теперь грузит шрифты**: `App.cosmos.tsx` вызывает `useFontLoader()` и ждёт `loaded`, чтобы компоненты в Cosmos не падали/не рендерились до готовности шрифтов.
- **Типографический компонент**: добавлен `satib/components/Typography/*`:
  - `Typography` — единая точка правды для `fontFamily` (по `family/weight/italic`)
  - variants: `title`, `h1`, `t`, `span` (высоты завязаны на `SV` через `vs()`)
- **Визуальный пробник**: `TypographyProbe` + multi-fixture для Cosmos (Inter / Inter italic / InterDisplay / Mono), добавлены стабильные `testID` для значений `title/h1/t/span`.
- **Cursor rule закреплён**: новое правило требует использовать `Typography` для текста в новом коде.

---

## Testing & Coverage

- **Cosmos**: `Typography.fixture.tsx` — визуальная проверка типографической шкалы и маппинга семейств/веса/italic.
- **CI-like checks** (локально):
  - `cd satib && pnpm lint` ✅ (warnings от Lingui, но без errors)
  - `cd satib && pnpm type-check` ✅
  - `cd satib && pnpm test` ✅ (существующие тесты проходят)

---

## Decisions (why)

- **Typography как единый API**: чтобы централизованно менять типографику (шрифты/скейл/lineHeight) без расползания `fontFamily/fontSize` по коду.
- **Cosmos через `useFontLoader`**: чтобы исключить класс проблем “asset не найден / fontFamily не зарегистрирован” и иметь одинаковую среду для UI-подбора и приложения.
- **`lineHeight` через `vs()`**: высоты привязаны к вертикальному скейлу (SV), чтобы типографика стабильнее вела себя на разных экранах.

---

## Issues / Follow-ups

- **Jest/RNTL тесты для Typography**: добавить `Typography.test.tsx` (маппинг `family/weight/italic -> fontFamily`, `lineHeight` для `title/h1/t/span`).
- **Refactor fixtures**: минимум `ExternalLink.fixture.tsx` заменить прямой `Text` на `Typography` (следуем Cursor rule).
- **Lingui warnings**: решить, что считаем “переводимым” в тех.строках (например, ключи `fontFamily`) и настроить правило/исключения.

---

## Files touched (high-signal)

- `satib/hooks/useFontLoader.tsx`
- `satib/App.cosmos.tsx`
- `satib/assets/fonts/*.ttf`
- `satib/components/Typography/*`
- `.cursor/rules/isolation_rules/Core/typography-component-usage.mdc`
- `memory-bank/rfc/rfc-typography-system.md`, `memory-bank/rfc.md`, `memory-bank/tasks.md`

