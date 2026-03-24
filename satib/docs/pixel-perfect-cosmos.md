# React Cosmos для Pixel Perfect

Цель: разрабатывать UI-компоненты **изолированно** (fixtures), быстро проверять состояния и добиваться Pixel Perfect до интеграции на экран.

## Что добавлено в проект

- React Cosmos (UI в браузере) + React Native renderer (рендер в симуляторе/эмуляторе).
- Входные точки приложения:
  - `App.main.tsx` — обычное приложение.
  - `App.cosmos.tsx` — рантайм Cosmos (`NativeFixtureLoader`).
  - `App.tsx` — переключатель, включает Cosmos, если выставлен `EXPO_PUBLIC_COSMOS=1`.
- Fixtures для ключевых компонентов:
  - `components/AppHeader/AppHeader.fixture.tsx`
  - `components/AppBottomTabs/AppBottomTabs.fixture.tsx`
  - `components/ExternalLink.fixture.tsx`

## Как запускать

1. Запустить Cosmos UI (браузер на `http://localhost:5001`):

```bash
pnpm cosmos
```

2. Запустить Expo приложение в режиме Cosmos (рендер выбранного fixture в симуляторе):

```bash
pnpm ios:cosmos
# или
pnpm android:cosmos
```

В обычном режиме приложение запускается как раньше:

```bash
pnpm ios
pnpm android
```

## Pixel Perfect процесс (рекомендуемый)

1. **Создай/обнови fixture** рядом с компонентом.
   - Fixture — это “снимок состояния” компонента с конкретными props.
   - Для нескольких состояний используй **default export object** (Cosmos показывает варианты как дерево).

2. **Опиши состояния**, которые реально нужны в продукте:
   - Default / Empty / Loading / Error
   - Long text / truncation
   - Pressed/disabled (если у компонента есть эти состояния)
   - Light/Dark (если применимо)

3. **Сверяйся с макетом**:
   - держи макет рядом (Figma/скриншот),
   - подгоняй spacing/типографику/иконки именно на fixture — так быстрее, чем через экран/навигацию.

4. **Только после Pixel Perfect** подключай компонент в экран/навигацию.

## Примечания

- Файл `cosmos.imports.*` генерируется автоматически при старте Cosmos и добавлен в `.gitignore`.
- Cosmos UI зафиксирован на `http://localhost:5001` (см. `cosmos.config.json`), чтобы URL не менялся между запусками.
- Режим Cosmos включается строго через `EXPO_PUBLIC_COSMOS=1`, чтобы dev-режим не “ломал” обычную разработку.
