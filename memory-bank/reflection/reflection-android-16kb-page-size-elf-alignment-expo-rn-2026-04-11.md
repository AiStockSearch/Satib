# Reflection: `android-16kb-page-size-elf-alignment-expo-rn-2026-04-11`

**Date:** 2026-04-11  
**Status:** phase 1 reflected (эпик открыт до верификации AAB / зависимостей)  
**R&D (канон):** `memory-bank/creative/rnd-android-16kb-page-size-elf-alignment-expo-rn-2026-04-11.md`  
**RFC:** нет (platform / release hygiene)

## Summary

На устройствах с **16 KB page size** система показывала несовместимость **ELF alignment** по ряду предсобранных `.so` (Hermes, Reanimated, RNGH, Expo modules, Firebase и др.). В **фазе 1** зафиксирована переносимая настройка toolchain: **NDK r28** (`28.0.13004108`) через **Expo config plugin** `satib/plugins/withAndroidNdk16kPageSize.js` и регистрацию в `satib/app.config.ts`, чтобы при **`expo prebuild`** значение попадало в генерируемый `android/gradle.properties`. Каталог **`satib/android`** в git не трекается (`satib/.gitignore`), поэтому источник правды для команды — **конфиг + prebuild/EAS**, а не ручные правки в локальном `android/`.

## What Went Well

- Заранее был **R&D** с явной рекомендацией Option 1 + Option 2; реализация фазы 1 совпала с «поднять NDK / toolchain» без лишних зависимостей.
- **`expo config --type public`** остаётся быстрым gate на валидность `app.config.ts` после добавления плагина.
- Паттерн **`withGradleProperties`** согласован с остальными плагинами в `satib/plugins/` (ESM, `expo/config-plugins.js`).

## Challenges

- **`expo-build-properties` (SDK 55)** не экспонирует `ndkVersion` в типах/модах плагина — пришлось использовать **узкий custom plugin** вместо «одной строки» в build-properties.
- Предупреждение на девайсе относится в основном к **предсобранным** артефактам зависимостей; **один только NDK** не гарантирует исчезновение диалога без **bumps** и/или **`buildReactNativeFromSource`** spike.
- Полный **`assembleRelease`** / разбор AAB в CI в этой ветке не был обязательным gate (время, загрузка NDK).

## Lessons Learned

- При **CNG** (`android/` в `.gitignore`) любая «правда» по Gradle должна жить в **config plugins** или шаблонах prebuild, иначе она не шарится между разработчиками и не попадает в ревью.
- Версию NDK лучше держать **в одном месте** (константа в плагине + комментарий со ссылкой на R&D / Google docs), чтобы не расходилось с документацией Play.

## Process Improvements

- В релизном чеклисте (или перед выкладкой в Play) явно добавить шаг: **APK Analyzer** / скрипт проверки ELF после **EAS** `assembleRelease` на ветке с актуальным prebuild.
- При появлении нового минорного **Expo SDK** перепроверить, не появилось ли в **`expo-build-properties`** поля для NDK (чтобы упростить поддержку).

## Technical Improvements

- Зафиксирован **NDK 28.0.13004108** для нативной сборки in-tree в соответствии с гайдом Google по **16 KB page sizes**.
- Плагин зарегистрирован **ранним** элементом массива `plugins` в `app.config.ts`, чтобы последующие плагины видели согласованное окружение.

## Business Insight / New Units

Прямого пользовательского «юнита» нет: это **снижение риска** отклонения/ограничений в **Google Play** и улучшение поведения на **Android 15+** с 16 KB без «compatible mode» как единственной опоры.

## New Ideas & Opportunities

- Инвентаризация **AAR → `.so`** по списку из диалога и плановые **version bumps** (R&D Option 2).
- Spike **`buildReactNativeFromSource: true`** при сохранении приемлемого времени EAS для критичных релизов.
- Документировать в **hub** фичи release (если появится) единый runbook: prebuild → локальный `./gradlew` → Analyzer.

*(Пункты выше уже частично в `tasks.md` § Backlog у того же эпика — дубликаты не добавлялись.)*

## Risks & Vulnerabilities

| Риск | Статус |
|------|--------|
| Предсобранные `.so` всё ещё с выравниванием 4 KB | **Открыт** — нужны обновления зависимостей / верификация AAB |
| Несовместимость конкретной строки `ndkVersion` с образом EAS/AGP на будущем SDK | **Низкий** — при bump Expo перепроверить prebuild |
| Разработчик без повторного **prebuild** не увидит `ndkVersion` в старом локальном `android/` | **Средний** — коммуникация: после pull выполнить **`npx expo prebuild -p android`** |

## Decisions (Level 1 — без отдельного ADR)

- **Custom `withGradleProperties`** вместо `expo-build-properties` для `ndkVersion`: меньше зависимостей, явный контроль, SDK 55 не даёт нативного поля NDK в build-properties.
- **Не** включать **`buildReactNativeFromSource`** в фазе 1 (стоимость сборки, отдельный spike).

## Next Steps

1. **`npx expo prebuild -p android`** (или эквивалент в вашем процессе) после merge, затем **release-сборка** и проверка **alignment** в AAB.
2. По результатам — обновить зависимости с нативом или завести подзадачи на конкретные пакеты.
3. После полного закрытия критериев Play/QA — **`/archive`** с иммутабельным снапшотом; до тех пор эпик остаётся **`[partial]`** в Backlog.

## Document links

| Артефакт | Путь |
|----------|------|
| R&D | `memory-bank/creative/rnd-android-16kb-page-size-elf-alignment-expo-rn-2026-04-11.md` |
| Код плагина | `satib/plugins/withAndroidNdk16kPageSize.js` |
| Регистрация | `satib/app.config.ts` (`plugins`) |
| Cursor proposal | `memory-bank/reflection/cursor-update-proposal-android-16kb-page-size-elf-alignment-expo-rn-2026-04-11.md` |
