# RFC: Typography system (satib)

**Task ID**: `typography-system`  
**Phase**: RESULT (infra)  
**Last updated**: 2026-03-18

---

## Problem / Goal

В проекте `satib` нужна единая, управляемая типографика:

- централизованная регистрация шрифтов (Inter / InterDisplay / SpaceMono),
- единый компонент для текста, который задаёт `fontFamily`, `fontSize`, `lineHeight` по понятным вариантам (title/h1/t/span),
- предсказуемая работа в React Cosmos (для визуального подбора) без падений из‑за отсутствующих asset’ов.

## Non-goals

- Полная дизайн‑система/токены для всего приложения.
- Автоматическая миграция всего существующего UI на новый компонент (делается по мере касания файлов).
- Maestro e2e: в репозитории пока нет `.maestro/` сценариев; покрытие делаем через Cosmos + (опционально) Jest/RNTL.

---

## User flow / Usage

### Типовой usage

- Обычный текст:
  - `<Typography variant="t">...</Typography>`
- Заголовок:
  - `<Typography variant="title" weight="semibold">...</Typography>`
  - `<Typography variant="h1">...</Typography>`
- Display-шрифт:
  - `<Typography family="interDisplay" variant="title">...</Typography>`
- Моно:
  - `<Typography family="mono" variant="inherit">...</Typography>`

### Визуальная проверка

- `TypographyProbe` показывает варианты `title/h1/t/span`
- Cosmos fixture `Typography.fixture.tsx` содержит несколько пресетов (Inter regular, Inter light italic, InterDisplay semibold, Mono)

---

## API (component contract)

### `Typography` props

- `variant`: `title | h1 | t | span | ...` (плюс legacy варианты `body/heading1/...` оставлены)
- `family`: `inter | interDisplay | mono`
- `weight`: `regular | light | thin | medium | semibold | bold | black | extraLight | extraBold`
- `italic?: boolean`
- Прочие props пробрасываются в `Themed.Text` (включая `lightColor/darkColor`, `numberOfLines`, `testID`).

### Шрифтовой контракт (fontFamily keys)

Шрифты регистрируются в `useFontLoader()` под ключами:

- `InterRegular`, `InterBold`, ... и `InterBoldItalic`, ...
- `InterDisplayRegular`, `InterDisplayBold`, ... и `InterDisplayBoldItalic`, ...
- `SpaceMono`

`Typography` подбирает нужный ключ по комбинации `family + weight + italic`.

---

## Implementation notes

### Fonts

- Файлы: `satib/assets/fonts/*.ttf`
- Регистрация: `satib/hooks/useFontLoader.tsx`
  - добавлены `Inter*`, `InterDisplay*`, `SpaceMono`
  - `SplashScreen.preventAutoHideAsync()` перенесён в `useEffect` с `catch`, чтобы Cosmos/рантайм не падал
- Cosmos: `satib/App.cosmos.tsx` вызывает `useFontLoader()` и ждёт `loaded`.

### Typography

- Компоненты: `satib/components/Typography/*`
  - `Typography.tsx`: выбор `fontFamily` по `family/weight/italic`
  - `Typography.styles.ts`: шкала `fontSize` через `ms()`, `lineHeight` через `vs()` (SV), варианты `title/h1/t/span`
  - `TypographyProbe.tsx`: визуальный пробник; добавлены стабильные `testID` (`typography-probe-value-{variant}`)
  - `Typography.fixture.tsx`: multi-fixture для Cosmos

### Cursor rules

- Добавлено правило: `.cursor/rules/isolation_rules/Core/typography-component-usage.mdc`
  - Новому коду предписано использовать `@/components/Typography` вместо прямого `Text`.

---

## Risks / Edge cases

- **Риск**: несоответствие ключей `fontFamily` между `useFontLoader` и `Typography.styles.ts`.
  - **Митигируем**: ключи заданы константно, `Typography` выбирает только из известного набора.
- **Риск**: `SplashScreen` в Cosmos.
  - **Митигируем**: safe-call через `catch`.
- **Риск**: в репозитории нет e2e (Maestro), поэтому regressions ловим визуально в Cosmos + unit через Jest.

---

## Test plan

- **Cosmos**:
  - Открыть `Typography.fixture.tsx` и проверить рендер вариантов `title/h1/t/span` во всех пресетах.
- **Jest/RNTL (опционально, рекомендуется)**:
  - Тесты на маппинг `family/weight/italic -> fontFamily`.
  - Тесты на `lineHeight` для `title/h1/t/span` (сравнение с `vs(...)`).

