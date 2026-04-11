# R&D: `react-native-bootsplash` vs Expo Splash / Launch Screen

**Date:** 2026-04-11  
**Task:** `satib-splash-bootsplash-launch-2026-04-10` (Волна B — spike; Волна A — уже выполнена)  
**Status:** final  
**Triggered by:** /rnd `react-native-bootsplash splashscreen launchscreen`

## Research Question

Нужен ли **satib** (Expo SDK 55, CNG/prebuild) в **`react-native-bootsplash`**, если уже есть **`expo-splash-screen`** + политика скрытия в **`useFontLoader`**, или достаточно нативного первого кадра через конфиг Expo?

## Constraints (non-negotiable)

- **Stack:** React Native (Expo 55) + TypeScript; React Navigation; приложение в `satib/`.
- **Сборка:** `app.config.ts` + EAS; нативные деревья обычно из **prebuild**, не дублировать источник правды без причины.
- **Текущее поведение:** `expo-splash-screen` — `preventAutoHideAsync` / `hideAsync` после загрузки шрифтов в `satib/hooks/useFontLoader.tsx`; см. также R&D по ассетам: `memory-bank/creative/rnd-easyappicon-notification-splash-prelaunch-android-ios-2026-04-10.md`.
- **Терминология:** *Launch Screen* (iOS) / системный splash (Android 12+) — нативный первый кадр; «prelaunch» в продукте = этот кадр + момент скрытия в JS.

## Options

### Option 1 — Остаться на `expo-splash-screen` (Expo-first)

**Идея:** Плагин `['expo-splash-screen', { … }]` в `app.config.ts` задаёт light/dark, изображение, фон; скрытие — только через API Expo, одна точка в `useFontLoader`.

**Скетч:** Уже реализовано в **Волне A** (SS-A1–A3): ассеты + plugin с `dark.backgroundColor`, без второго нативного стека splash.

### Option 2 — Добавить `react-native-bootsplash` (zoontek)

**Идея:** CLI `npx react-native generate-bootsplash` генерирует storyboard/drawable/layout, даёт **`BootSplash.hide({ fade: true })`** и более «RN-нативный» контроль анимации исчезновения.

**Скетч:** Установка пакета + config plugin или ручные правки после prebuild; в JS заменить `SplashScreen.hideAsync` на `BootSplash.hide`; синхронизировать с документацией maintainers относительно **`expo-splash-screen`** (избежать двойного hide / двойного flash).

### Option 3 — Только ручной нативный LaunchScreen без bootsplash

**Идея:** В bare или кастомном plugin править `LaunchScreen.storyboard` / Android `styles` без zoontek.

**Скетч:** Высокая стоимость сопровождения при CNG; не рекомендуется для satib, если нет жёсткого требования пиксель-в-пиксель вне генераторов Expo.

## Trade-offs

| Criterion | Option 1 (Expo splash) | Option 2 (Bootsplash) | Option 3 (ручной native) |
|-----------|------------------------|----------------------|---------------------------|
| Security | Нет доп. поверхностей | Нет | Нет |
| Go/RN compatibility | N/A | N/A | N/A |
| Performance | Нативный первый кадр стандартный | Fade / тонкая настройка UI | Зависит от руки |
| Maintainability | Высокая, один путь Expo | Средняя: версии SDK + совместимость с Expo | Низкая |
| Docker/CI impact | Стандартный EAS | + шаги prebuild/smoke | Выше риск дрейфа |
| Time to implement | Уже сделано (Волна A) | Spike SS-B1 | Высокий |

## Recommendation

**Option 1** остаётся **рекомендованным по умолчанию** для satib: Волна A закрывает брендинг и тёмный фон нативного splash без второй библиотеки.

**Option 2** — только если появится **явный** продуктовый запрос (например обязательный **fade** или единый pipeline генерации с дизайн-системой «как в чистом RN»). Тогда выполнить **SS-B1** как изолированный spike: `prebuild` + реальное устройство + проверка отсутствия конфликта с `expo-splash-screen`; при принятии — отдельный **ADR** «Bootsplash vs Expo Splash».

**Option 3** — не рекомендуется без перехода в sustained bare-workflow.

## Impact on RFC / ADR

- **RFC:** отдельный RFC для Волны A не требовался (см. `tasks.md` у задачи `satib-splash-bootsplash-launch-2026-04-10`).
- **ADR:** при выборе Option 2 — создать `memory-bank/decisions/adr-*-bootsplash-vs-expo-splash.md`.
- **Contradicts existing ADR:** NO.

## References

- `memory-bank/creative/rnd-easyappicon-notification-splash-prelaunch-android-ios-2026-04-10.md`
- `satib/app.config.ts` — `splash`, plugins `expo-splash-screen`, `expo-notifications`
- `satib/hooks/useFontLoader.tsx` — hide после `useFonts`
- Expo: [SplashScreen](https://docs.expo.dev/versions/latest/sdk/splash-screen/)
- zoontek: [react-native-bootsplash](https://github.com/zoontek/react-native-bootsplash)
