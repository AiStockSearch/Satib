# R&D: единая тема (design tokens) для Carelink Mobile

**Date:** 2026-03-25  
**Task:** mobile-unified-theme-tokens  
**Status:** final (исторический; продуктовое решение 2026-03-26 — см. **ADR-20260326**: целевой стек **Restyle + Polaris tokens**, внутр. имя «React Native Crystal»)  
**Triggered by:** /rnd (explicit request: хук / библиотека / провайдер; единая цветовая гамма от темы; «тема в старшем уровне», желательно через пропсы)

## Research Question

Как лучше ввести **единый источник правды по цветам и поверхностям** в `satib`, чтобы UI реально следовал **light/dark** и не рассыпался на сотни хардкодов, при этом сохранить **React Native + TypeScript + StyleSheet** и удобную связку с **тестами и React Cosmos**?

## Constraints (non-negotiable)

- **Mobile:** Expo / React Native, TypeScript; навигация через **React Navigation** (не Expo Router).
- **Стили:** по playbook — в основном `StyleSheet.create`; избегать «сырых» хексов в новом коде в пользу токенов (миграция постепенная).
- **Текущее состояние кода:**
  - `satib/constants/Colors.ts` — минимальный набор (`text`, `background`, `tint`, табы).
  - `satib/components/Themed.tsx` + `useColorScheme` — выбор `lightColor` / `darkColor` **на уровне пропсов компонента**, без единого каталога семантических токенов.
  - `satib/navigation/RootNavigator.tsx` — `NavigationContainer` с `DefaultTheme` / `DarkTheme` (влияет на **навигационный** chrome, не на произвольные экраны).
  - Точечные темы уровня фичи: например `useAppHeaderTheme` — **дублирование идеи** «токены от схемы», но не глобальный контракт.
- **Go backend:** не меняет выбор клиентской темы; контракты API не блокируют темизацию.
- **Существующие ADR:** отдельного ADR «единая тема RN» пока нет; противоречий с зафиксированными ADR по модалкам/навигации **нет**.

## Options

### Option 1 — `ThemeProvider` (Context) + `useAppTheme()` + типизированные токены

**Идея:** один объект `AppTheme` (плоский или вложенный: `color.textPrimary`, `color.surface`, `color.border`, …), вычисляется от `useColorScheme()` **один раз** у корня (`AppWrapper` или сразу под `SafeAreaProvider`). Листья читают через хук `useAppTheme()`.

**Скетч:**

- `satib/theme/tokens.ts` — константы light/dark.
- `satib/theme/ThemeContext.tsx` — `createContext`, `ThemeProvider`, `useAppTheme`.
- Опционально: `withTheme(Component)` HOC только для legacy/class boundaries (не обязателен).
- В **Cosmos / тестах** — оборачивать фикстуры в `ThemeProvider value={mockTheme}`.

**Как стыкуется с запросом «тема через пропсы на старшем уровне»:** значение контекста **задаётся один раз наверху** (как «глобальные пропсы» для всего дерева). Явный проп `theme?: Partial<AppTheme>` можно поддержать на уровне **отдельных чистых presentational** компонентов для изоляции в тестах — без обязательного prop-drilling на 20 уровней.

### Option 2 — Строгий prop-drilling: `theme` в `*.connected.tsx` → Screen → Organisms

**Идея:** `useAppTheme()` вызывается **только** в Connected-слое; дальше `theme` передаётся пропом вниз по дереву (Triple Split).

**Плюсы:** максимально явные зависимости; удобно читать в PR «что от чего зависит».  
**Минусы:** болезненный рефакторинг сотен компонентов; высокий риск «пропустили проп»; раздувание интерфейсов. На глубоком UI-kit (atoms) становится непрактично.

**Скетч:** общий тип `AppTheme`; в каждом `X.connected.tsx` — `const theme = useBuildTheme()`; `X.screen.tsx` получает `theme` и пробрасывает в молекулы.

### Option 3 — Библиотека темизации (например Shopify Restyle, `react-native-unistyles`, styled-слой)

**Идея:** внешняя система с собственной моделью «тема → стили», часто с вариантами компонентов.

**Плюсы:** быстрый выигрыш на дизайн-системе из коробки, варианты/респонсив.  
**Минусы:** новая зависимость и **обучение команды**; риск конфликта с правилом «в основном StyleSheet»; миграция Cosmos/Jest под другой runtime; для Expo нужно проверять совместимость с новыми архитектурами.

**Скетч:** выбрать одну lib → завести `theme` по их контракту → обернуть корень → постепенно переводить примитивы.

## Trade-offs

| Criterion | Option 1 (Context + hook) | Option 2 (Prop drilling) | Option 3 (External lib) |
|-----------|---------------------------|---------------------------|-------------------------|
| Security | Нейтрально | Нейтрально | Нейтрально |
| Go/RN compatibility | Полная | Полная | Зависит от пакета |
| Performance | Низкий оверхед; один подписчик на ветку | Нет контекста; больше пропов | Обычно ок; иногда worklets/bridge |
| Maintainability | Высокая: один контракт токенов | Средняя: дублирование пропов | Средняя/высокая после освоения API |
| Docker/CI impact | Нет | Нет | Возможны нюансы с native deps |
| Time to implement | Средний (провайдер + аудит + постепенная миграция) | Высокий (много файлов) | Высокий + риск lock-in |

## Recommendation

**Option 1 (`ThemeProvider` + `useAppTheme()` + типизированные токены)** — рекомендуется **как основной путь**.

**Rationale:**

1. Даёт **единый источник правды**, синхронизированный с `light`/`dark`, без обязательного проброса `theme` через каждый уровень — это практично для большого UI-kit.
2. Запрос «тема зашита на старшем уровне» выполняется: провайдер в **`AppWrapper`** (рядом с `AuthProvider` / i18n) задаёт значение так же, как «глобальные пропсы» для всего приложения.
3. **Хук** остаётся допустимым и идиоматичным для RN; **HOC** — только опционально для исключений.
4. **Cosmos / Jest:** обёртка `ThemeProvider` с фиксированным `value` решает изоляцию без prop-drilling.
5. Option 2 имеет смысл **локально** (например, передать `theme` в чистый snapshot-компонент или в story-driven API), но не как стратегия на весь проект.
6. Option 3 целесообразен **только после отдельного spike** и явного ADR, если команда готова принять стоимость обучения и миграции StyleSheet-культуры.

**Практический rollout (для `/plan` / `/build`):**

1. **Инвентаризация:** скрипт или одноразовый grep по `#` / `rgba(` в `satib/components`, `satib/screens`, `satib/wrapper` → классификация: семантика (`text.secondary`) vs бренд vs одноразовый макет.
2. **Слой токенов:** расширить/заменить `Colors.ts` на **`theme.tokens.light` / `theme.tokens.dark`** с **семантическими** именами (не только «blue-500»).
3. **Провайдер:** `ThemeProvider` читает `useColorScheme`, отдаёт мемоизированный `AppTheme`.
4. **Миграция волнами:** сначала примитивы (`Typography`, кнопки, строки списков), затем организмы, затем экраны; хардкоды не ломать «большим взрывом».
5. **ADR** после пилота на 1–2 экранах + правила в playbook: «новые цвета только из `useAppTheme()`».

**Spike (если захотят Option 3):** 1–2 дня — прототип Restyle/unistyles на одном экране + Cosmos + Jest, критерий: нет регрессии bundle и нет конфликта с Reanimated.

## Impact on RFC / ADR

- Feeds into: будущий RFC «Design system / theme» (при появлении) и playbook §theme.
- Создаёт/обновляет ADR: рекомендуется **`adr-mobile-app-theme-provider-tokens.md`** после пилота (не в рамках этого R&D).
- Contradicts existing ADR: **NO**

## References

- `satib/constants/Colors.ts`
- `satib/components/Themed.tsx`
- `satib/wrapper/AppWrapper.tsx`
- `satib/navigation/RootNavigator.tsx` (`NavigationContainer` theme)
- `satib/wrapper/AppHeader/useAppHeaderTheme.ts` (пример локальных токенов)
- React Navigation theming: https://reactnavigation.org/docs/themes/
