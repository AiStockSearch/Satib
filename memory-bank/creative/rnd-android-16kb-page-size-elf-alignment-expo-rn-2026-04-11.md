# R&D: Android 16 KB page size — ELF alignment для Expo / React Native (`satib`)

**Date:** 2026-04-11  
**Task:** `android-16kb-page-size-elf-alignment-expo-rn-2026-04-11` (ad-hoc / platform)  
**Status:** final  
**Triggered by:** `/rnd` + наблюдение на устройстве (диалог «Android App Compatibility», список `lib/arm64-v8a/*.so`)

## Research Question

Какой практичный путь устраняет предупреждение **«ELF alignment check failed»** / несовместимость с **16 KB page size** для приложения на **Expo SDK 55 + React Native 0.83.x** с тяжёлым нативным графом (Hermes, Reanimated, Gesture Handler, Firebase Crashlytics, codegen SVG, сторонние `.so`), не ломая релизный цикл дольше необходимого?

## Constraints (non-negotiable)

- Stack: **Expo ~55**, **React Native 0.83.4** (`satib/package.json`), **новая архитектура** (`newArchEnabled=true`), **Hermes**; нативные каталоги генерируются **CNG** (prebuild) — долгосрочные правки «вручную в `android/`» легко перетираются без автоматизации (`plugins`, `expo-build-properties`, скрипты).
- Навигация и остальные продуктовые правила репозитория на R&D **не влияют**; ADR по UI/auth здесь не конфликтуют.
- Список из диалога указывает на **предсобранные** библиотеки из зависимостей: `libgesturehandler.so`, `libexpo-modules-core.so`, `libreanimated.so`, `libcrashlytics.so`, `libdatastore_shared_counter.so`, `libappmodules.so`, `libhermestooling.so`, `libNitroModules.so`, `libreact_codegen_rnsvg.so`, `libnative-filters.so`, `libandroidlame.so`, … — то есть проблема **в бинарниках модулей**, а не в Kotlin/Java слое приложения.
- **Play Console / политика Google:** требование поддержки 16 KB для новых/обновляемых приложений — отдельный дедлайнный риск; «page size compatible mode» на устройстве **не заменяет** соответствие политике магазина.

## Options

### Option 1 — Выравнивание через цепочку сборки (AGP / NDK / Expo SDK) + обновление нативных зависимостей

Поднять **Android Gradle Plugin**, **NDK** (целевой ориентир: **r28+**, где по умолчанию ожидается корректное выравнивание под гибкий размер страницы), **Gradle** до версий, рекомендованных в [документации Google по 16 KB](https://developer.android.com/guide/practices/page-sizes), и синхронизировать **Expo SDK / патчи шаблона `expo prebuild`**, чтобы все подпроекты собирались одной тулчейн-матрицей. Параллельно — **bumps** пакетов с нативом (RNGH, Reanimated, Screens, Firebase BoM, любые Nitro/MMKV/LAME и т.д.) до релизов, где upstream уже заявил поддержку 16 KB.

Implementation sketch:

- `expo-doctor` + релиз-ноты Expo/RN для текущей ветки SDK; при необходимости — **patch следующего минорного SDK**, когда там явно фиксируют 16 KB для шаблона Android.
- Включить проверку артефакта: **APK/AAB Analyzer** (столбец alignment) или скрипты проверки ELF из гайда Google.
- Тест: эмулятор/девайс с **16 KB** (`adb shell getconf PAGE_SIZE` → `16384`), регрессия критичных flow (карта, медиа, пуши).

### Option 2 — Точечная диагностика «кто тащит .so» + патчи / форки / замены модулей

Инвентаризация: для каждого имени из списка диалога сопоставить **AAR/пакет** (`./gradlew :app:dependencies`, анализ `merged_native_libs`), затем для проблемных — **обновление версии**, **patch-package** на `build.gradle`/`CMakeLists.txt` субмодуля, или **замена** библиотеки (например отказ от конкретного нативного кодека), если bump недоступен.

Implementation sketch:

- Сборка **release** AAB локально или на **EAS**; прогон проверки выравнивания по артефакту.
- Для оставшихся outlier'ов — отдельные тикеты upstream / временные форки с `-Wl,-z,max-page-size=16384` (или эквивалент CMake/`Application.mk`, актуальный для NDK), зафиксированные в репозитории.

### Option 3 — Полагаться только на «compatible mode» / обходы уровня манифеста

Оставить бинарники как есть; на устройстве ОС показывает предупреждение и запускает **совместимый режим**; опционально рассматривать устаревшие обходы вроде распаковки нативных библиотек при установке (**не** целевое решение для Play и размера/установки).

Implementation sketch:

- Документировать риск для QA/продукта; следить за политикой Google Play.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Neutral / положительно (свежее toolchain) | Зависит от патчей | Neutral |
| Go/RN compatibility | Высокая при следовании Expo matrix | Высокая, но растёт поддержка форков | Низкая (магазин / устройства) |
| Performance | Обычно нейтрально или лучше (uncompressed libs) | Зависит от модулей | «Compatible mode» может нести оверхед |
| Maintainability | Лучше (меньше кастома в нативе) | Средняя (patch-лес) | Плохая (долг не закрыт) |
| Docker/CI impact | Средний (обновить образ EAS/кэш Gradle) | Средний/высокий | Низкий |
| Time to implement | Средний/высокий (координация версий) | Высокий при зоопарке `.so` | Низкий (но цель не достигнута) |

## Recommendation

**Option 1** как **основная стратегия**, с **элементами Option 2** там, где после обновления toolchain остаётся 1–2 «хвостовых» артефакта.

Rationale:

1. Предупреждение явно про **ELF LOAD segment alignment** в **готовых** `.so` из зависимостей; переустановка JS-кода проблему не снимает.
2. Google ориентирует на **современный NDK + AGP** и нераспакованные библиотеки в AAB; в `satib` уже **`expo.useLegacyPackaging=false`**, что согласуется с правильным направлением, но требует **корректных** бинарников от всех нативных модулей.
3. Координация через **Expo SDK / `expo-build-properties` / prebuild hooks** снижает риск «ручного» дрейфа `android/`.
4. **Option 3** не снимает риск отклонения/блокировок в **Google Play** и оставляет плохой сигнал на **Android 15+** девайсах с 16 KB.
5. После baseline-апдейта полезен явный **gate** в CI или релизном чеклисте: проверка AAB на 16 KB (скрипт/Analyzer) до выкладки.

## Impact on RFC / ADR

- **RFC:** нет единого product RFC; при появлении эпика «Android 16 KB compliance» — сослаться на этот R&D в § Non-goals / Release checklist.
- **ADR:** создавать **после** выбора конкретной матрицы версий (Expo SDK + AGP/NDK), если фиксируем долгосрочный policy gate в CI.
- **Contradicts existing ADR:** **NO**

## References

- [Support 16 KB page sizes | Android Developers](https://developer.android.com/guide/practices/page-sizes)
- [16 KB page size — device compatibility dialog / ELF alignment](https://developer.android.com/16kb-page-size) (см. также разделы вокруг проверки нативных библиотек)
- Локальный контекст: `satib/package.json` (`expo ~55.0.11`, `react-native 0.83.4`), `satib/android/gradle.properties` (`newArchEnabled=true`, `hermesEnabled=true`, `expo.useLegacyPackaging=false`)
- Смежный R&D (другая ось риска Android release): `memory-bank/creative/rnd-android-release-react-native-yamap-compat-2026-04-10.md`
