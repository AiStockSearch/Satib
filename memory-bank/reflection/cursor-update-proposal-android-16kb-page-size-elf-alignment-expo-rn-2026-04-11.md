# Cursor Update Proposal — `android-16kb-page-size-elf-alignment-expo-rn-2026-04-11`

## New Rules Recommended

- В **project-mobile-app** или **satib** onboarding: явная заметка, что при **`satib/.gitignore`** на **`/android`** и **`/ios`** правки в сгенерированных Gradle-файлах **не коммитятся**; нативные флаги — через **`app.config.ts` + config plugins** и **`expo prebuild`**.

## Template Improvements

- В шаблоне «release / EAS» чеклист: шаг **«после изменения android-плагинов — `expo prebuild -p android`»** + опционально **APK Analyzer → Alignment** для 16 KB.

## Discovered Patterns

- **`withGradleProperties`** + константа версии NDK — минимальный переносимый слой для CNG, когда `expo-build-properties` ещё не покрывает поле.

## Fixes Needed

- Нет конфликта с правилами; при появлении официального **`android.ndkVersion`** в `expo-build-properties` для будущего SDK — рассмотреть миграцию с custom plugin на поддерживаемый API.
