# R&D: easyappicon — иконки уведомлений (Android) и prelaunch/splash (Android + iOS)

**Date:** 2026-04-10  
**Updated:** 2026-04-11 (addendum: маппинг `easyappicon-icons-1775839689644`, as-is `app.config.ts`, отсутствие `satib/ios|android` в git)  
**Task:** `easyappicon-notification-splash-prelaunch-2026-04-10`  
**Status:** final  
**Triggered by:** /rnd (explicit topic: `easyappicon-icons-1775839689644/android` + prelaunch)

## Research Question

Как лучше интегрировать выгрузку **easyappicon** (launcher mipmaps + iOS `AppIcon.appiconset`) в **satib** (Expo SDK 55, EAS Build, без закоммиченного `android/`/`ios/` в типичном CNG-потоке), обеспечив **корректную иконку в шторке уведомлений на Android** и **единый первый экран (splash / prelaunch)** на Android и iOS?

## Constraints (non-negotiable)

- **Stack:** React Native (Expo 55) + TypeScript; навигация React Navigation; проект приложения: `satib/`.
- **Сборка:** `satib/app.config.ts`, `satib/eas.json`; нативные папки чаще всего **генерируются** при `prebuild`/EAS, а не хранятся в git (в workspace **нет** `satib/android/**/ic_launcher*`).
- **Push / локальные уведомления:** уже подключены `expo-notifications` и `expo-splash-screen`; splash скрывается после загрузки шрифтов в `hooks/useFontLoader.tsx` (`SplashScreen.preventAutoHideAsync` → `hideAsync` при `loaded`).
- **Android notification small icon:** по гайдлайнам Material — **монохромный силуэт** (белый на прозрачном), система тинтует через `notification_icon_color`; **цветная** иконка приложения из easyappicon **не подходит** без отдельного ассета.
- **Существующая конфигурация (актуально на 2026-04-11):** `satib/app.config.ts` — `icon`, `splash`, `android.adaptiveIcon` (PNG в `satib/assets/images/`), плагины **`['expo-splash-screen', { … }]`** (light + `dark`) и **`['expo-notifications', { icon, color }]`** — Android meta для small icon задаётся явно (см. as-is в § Addendum).

## Что даёт архив `easyappicon-icons-1775839689644`

| Путь | Содержимое |
|------|------------|
| `android/mipmap-*` | `ic_launcher*.webp`, adaptive `ic_launcher.xml` + `values/ic_launcher_background.xml` |
| `android/mipmap-anydpi-v26` | adaptive-icon XML (foreground + `@color/ic_launcher_background`) |
| `ios/AppIcon.appiconset` | полный набор PNG + `Contents.json` |
| `android/playstore-icon.png` | маркетинговая иконка (удобна как мастер 512×512) |

**Важно:** пакет **не содержит** готового **notification drawable** в формате, ожидаемом Android для status bar (отдельный белый glyph).

## Options

### Option 1 — Expo-first: `app.config.ts` + ассеты в `assets/` + props у `expo-notifications`

**Идея:** остаться в стандартном потоке Expo Config Plugins: все артефакты — файлы под `satib/assets/images/`, ссылки в `app.config.ts`.

**Скетч:**

1. **Launcher / store icon:** взять мастер-изображение (например `playstore-icon.png` или экспорт 1024×1024), положить как `icon.png` (или обновить существующий `./assets/images/icon.png`). При необходимости выровнять `android.adaptiveIcon.foregroundImage` / `backgroundColor` с easyappicon (`ic_launcher_background` / фирменный цвет).
2. **Splash (prelaunch):** обновить `./assets/images/splash-icon.png` и `splash.backgroundColor` / `resizeMode` под бренд; при тёмной теме — добавить плагин `expo-splash-screen` с `dark`/`light` при необходимости (документация Expo 55).
3. **Android notification:** добавить в plugins массив вместо строки:
   - `['expo-notifications', { icon: './assets/images/notification-icon.png', color: '#E6F4FE' }]`  
   Плагин (`expo-notifications/plugin/build/withNotificationsAndroid.js`) генерирует `drawable-*dpi/notification_icon.png` из **одного** исходника через `@expo/image-utils` (базовый размер 24dp).
4. **Источник `notification-icon.png`:** отдельный **дизайн** (белый силуэт логотипа на прозрачном), не копия цветного launcher.

**Плюс:** один репозиторий, воспроизводимый EAS build, без ручного копирования `mipmap` после каждого `prebuild`.

### Option 2 — Точное копирование easyappicon mipmaps / iOS AppIcon (config plugin или post-prebuild script)

**Идея:** после генерации нативных проектов **перезаписать** `res/mipmap-*` и/или `Images.xcassets/AppIcon.appiconset` содержимым из `easyappicon-icons-...`.

**Скетч:** custom `app.plugin.js` с `withDangerousMod` для `android` + `ios`, либо скрипт в CI/`eas-build-post-install`, копирующий деревья файлов.

**Плюс:** пиксельное совпадение с генератором easyappicon (включая webp mipmaps).  
**Минус:** хрупче при обновлении Expo SDK / шаблонов prebuild; дублирование источника правды.

### Option 3 — Bare: закоммитить `android/` и `ios/`

**Идея:** `expo prebuild` один раз, вручную влить easyappicon, коммит нативных папок.

**Плюс:** полный контроль Xcode/Gradle.  
**Минус:** против текущей модели satib (легковесный репо + CNG), выше стоимость сопровождения.

## Trade-offs

| Criterion | Option 1 (Expo-first) | Option 2 (copy res) | Option 3 (bare) |
|-----------|----------------------|----------------------|-------------------|
| Security | Нет секретов; только ассеты | Нет | Нет |
| Go/RN compatibility | N/A | N/A | N/A |
| Performance | Splash/иконки — нативно, без лишнего JS | То же | То же |
| Maintainability | Высокая: всё в `app.config` + `assets` | Средняя: скрипты/плагины | Ниже: мерж при обновлениях Expo |
| Docker/CI impact | Стандартный EAS | Доп. шаг копирования | Тяжелее кэш/клон |
| Time to implement | Низкий–средний (нужен отдельный notification glyph) | Средний | Высокий |

## Recommendation

**Option 1 (Expo-first)** рекомендуется как основной путь для **satib**.

**Rationale:**

1. Репозиторий уже завязан на **`app.config.ts`** и **не хранит** сгенерированные `mipmap` — копирование easyappicon **напрямую** (Option 2) полезно только если дизайн-токены **обязаны** совпадать с webp-экспортом один-в-один; иначе достаточно обновить **мастер-PNG** и adaptive-слои в `assets/images/`.
2. **Уведомления Android:** обязательно задать **`expo-notifications` plugin props** (`icon` + `color`); исходник для `icon` — **отдельный** монохромный файл; цветной launcher из easyappicon **не заменяет** этот шаг (риск некорректного отображения в status bar).
3. **Prelaunch / splash:** для «первого экрана» в смысле **нативного** запуска достаточно согласовать **`splash`** (и при необходимости **dark**-вариант через `expo-splash-screen`) с брендом; текущая логика **`useFontLoader`** уже удерживает splash до готовности шрифтов — это и есть «prelaunch» в UX-смысле до React-дерева. Отдельный **маркетинговый** полноэкранный экран после splash — отдельная продуктовая задача (не путать с нативным splash).
4. **iOS:** в шторке уведомлений используется **иконка приложения**; Expo собирает её из корневого **`icon`**; при необходимости пиксель-перфект набора размеров можно добавить позже через Option 2 **только для iOS** или через обновление мастер-`icon.png` 1024×1024.

**Если inconclusive:** сделать spike на реальном устройстве Android 13+ после добавления `notification-icon.png` — проверить FCM meta `com.google.firebase.messaging.default_notification_icon` и цвет.

## Impact on RFC / ADR

- Feeds into: будущий мини-RFC или задача «Brand assets / launcher & push» (если появится отдельный task_id).
- Creates/updates ADR: не требуется до выбора «только Expo assets» vs «копирование easyappicon res» для пиксель-паритета.
- Contradicts existing ADR: **NO**.

## References

- `satib/app.config.ts` — `icon`, `splash`, `android.adaptiveIcon`, plugins.
- `satib/hooks/useFontLoader.tsx` — `expo-splash-screen` lifecycle.
- `satib/node_modules/.../expo-notifications/plugin/build/withNotificationsAndroid.js` — генерация `notification_icon`, meta FCM/local.
- Expo docs: [SplashScreen](https://docs.expo.dev/versions/latest/sdk/splash-screen/), [Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/).
- Android: [NotifyIcon](https://developer.android.com/develop/ui/views/notifications/icon) (material silhouette).
- Связанный R&D (не дублировать выводы): `memory-bank/creative/rnd-react-native-bootsplash-splash-launch-screen-2026-04-11.md` — **prelaunch** без `react-native-bootsplash`, пока достаточно `expo-splash-screen` + политика скрытия в JS.

---

## Addendum (2026-04-11) — архив `easyappicon-icons-1775839689644` и нативные деревья `satib/`

### As-is репозиторий

- В workspace **нет** закоммиченных `satib/ios/**` и `satib/android/**` — типичный **CNG / prebuild** для Expo; launcher mipmaps из easyappicon **не копируются напрямую** в репо, если не выбран Option 2/3 из основного текста.
- В `satib/assets/images/` уже лежат продуктовые ассеты, согласованные с Волной A задачи `satib-splash-bootsplash-launch-2026-04-10`: `icon.png`, `splash-icon.png`, `favicon.png`, `android-icon-foreground.png`, `android-icon-monochrome.png`, **`notification-icon.png`** (отдельный glyph для Android status bar).

### Маппинг выгрузки easyappicon → что делать в satib

| Артефакт в `easyappicon-icons-1775839689644/` | Назначение | Рекомендуемое использование в satib (Option 1) |
|----------------------------------------------|------------|--------------------------------------------------|
| `android/playstore-icon.png` | 512×512 маркетинг / мастер | Источник для **`icon.png`** и/или **`splash-icon.png`** (конвертация в нужный размер при необходимости). |
| `android/mipmap-*/ic_launcher_foreground.webp` | Adaptive foreground | Конвертировать в PNG → **`android-icon-foreground.png`** (+ при необходимости **`android-icon-monochrome.png`** для themed icon / единообразия). |
| `android/values/ic_launcher_background.xml` | Цвет подложки adaptive | Синхронизировать с **`android.adaptiveIcon.backgroundColor`** в `app.config.ts` (сейчас `#ffffff`). |
| `ios/AppIcon.appiconset/*` + `Contents.json` | Полный набор iOS иконок | При **Expo-first** достаточно корневого **`icon`** (1024×1024); набор `AppIcon.appiconset` нужен только при переходе на Option 2 **только для iOS** или bare. |
| `android/mipmap-*/*.webp` (launcher/round) | Нативные mipmaps | Не обязательны в git при CNG: Expo/EAS генерирует из **`icon`** + **`adaptiveIcon`**. |
| *(отсутствует в пакете)* | **Android notification small icon** | По-прежнему отдельный **белый силуэт** → `notification-icon.png`; цветной launcher **не** подставлять. |

### iOS: «иконка в уведомлении»

- На iOS в списке уведомлений система показывает **иконку приложения**, собранную из **`expo.icon`** (и связанных шагов prebuild). Отдельного `notification-icon` для iOS в конфиге Expo не требуется. Обновление бренда = обновление **`./assets/images/icon.png`** (и при смене adaptive слоёв — только Android-специфичные файлы).

### Prelaunch (первый кадр) Android + iOS

- **Нативный** первый экран: **`splash`** + плагин **`expo-splash-screen`** в `app.config.ts` (`resizeMode`, `backgroundColor`, блок `dark` для тёмной темы при `userInterfaceStyle: 'automatic'`).
- **До первого React-кадра после нативного splash:** текущая политика в коде — `SplashScreen.preventAutoHideAsync` / `hideAsync` после загрузки шрифтов (`satib/hooks/useFontLoader.tsx`); это и есть продуктовый **prelaunch** без второй нативной библиотеки (см. R&D по BootSplash).

### Вывод addendum (без смены базовой рекомендации)

Рекомендация **Option 1 (Expo-first)** сохраняется: папка `easyappicon-icons-1775839689644` — **источник дизайна**, а не обязательное дерево для коммита в `android/`/`ios/`. Для повторной выгрузки easyappicon достаточно обновить мастер-PNG и adaptive-слои в `assets/images/`, проверить `expo-notifications` props и прогнать **EAS preview / реальное устройство** (Android 12+ splash + иконка в шторке).
