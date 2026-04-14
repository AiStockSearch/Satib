# R&D: Paid Services Packages i18n plurals

**Date:** 2026-04-14  
**Task:** paid-services-packages-i18n-plurals-2026-04-14  
**Status:** final  
**Triggered by:** /rnd

## Research Question
Как лучше организовать локализацию текстов в `satib/screens/PaidServicesPackages` так, чтобы plural-формы были корректными для разных локалей и хук оставался поддерживаемым?

## Constraints (non-negotiable)
- Stack: Go backend + React Native/Expo + TypeScript; navigation через React Navigation.
- Локализация в `satib` уже стандартизирована на Lingui JSON-каталогах (`adr-20260412-lingui-json-catalogs-metro-runtime.md`).
- Для Paid Services уже принят паттерн: copy живет в dedicated custom-text/custom hook, а compute-слой не должен разрастаться строками (`adr-20260414-paid-services-promotion-config-hardening.md`).
- Нужна корректная морфология для числительных (например, `1 объявление`, `2 объявления`, `5 объявлений`) без ручного дублирования кейсов.
- Existing ADRs that apply:
  - `memory-bank/decisions/adr-20260412-lingui-json-catalogs-metro-runtime.md`
  - `memory-bank/decisions/adr-20260414-paid-services-promotion-config-hardening.md`
  - `memory-bank/decisions/adr-20260413-paid-services-promotion-top-days-modal-and-options.md`

## Current state audit (`satib/screens/PaidServicesPackages`)

Тексты, которые должны оставаться i18n-управляемыми и сейчас связаны с hardcoded/ручным слоем:

1. `packageTitleById` (в `useCustomTeams`) — 8 case-веток со строками `1/2/3/5/7/10/15/30 объявлений`.
2. `packageFooterSummaryByAdsCount` — 8 case-веток `Итого за N объявлений`.
3. Статические UI-строки (`title`, `sectionTitle`, `promoBannerMessage`, `termsLinkLabel`, `proceedLabel`, `termsCheckboxLabel`, `perUnitCaptionPackages`, toast) уже корректно обернуты в Lingui macro.

Проблема не в отсутствии i18n как такового, а в том, что plural-логика зафиксирована вручную под ограниченный набор значений и плохо масштабируется.

## Options

### Option 1 — Оставить текущий `switch`-подход в хуке
Оставить `packageTitleById` и `packageFooterSummaryByAdsCount` как перечисление фиксированных case-веток.

### Option 2 — JSON plural forms в хуке + `Intl.PluralRules`
Вынести словоформы в JSON-подобную структуру в хуке (например, `{ one, few, many, other }`) и выбирать форму через `Intl.PluralRules(i18n.locale)`.

### Option 3 — Lingui `plural` macro с параметром `count` (ICU)
Сформировать подписи через `plural` (`@lingui/macro`) и передавать `count` динамически. Тексты попадут в JSON-каталоги Lingui как ICU plural patterns и будут централизованно управляться переводами.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | нейтрально | нейтрально | нейтрально |
| Go/RN compatibility | совместимо, но ограничено fixed cases | полностью совместимо | полностью совместимо |
| Performance | максимально дешевая логика | очень дешевая логика | очень дешевая логика |
| Maintainability | низкая (дубли, расширение через новые case) | средняя (нужен свой plural helper) | высокая (каноничный Lingui-путь) |
| Docker/CI impact | без изменений | без изменений | + требует дисциплины `lingui extract/compile` (уже стандарт) |
| Time to implement | минимальное | небольшое | небольшое |

## Recommendation
**Option 3** is recommended.

Rationale:
1. Это самый каноничный путь для текущего `satib`: plural-правила описываются в Lingui/ICU и попадают в JSON-каталоги, а не остаются разрозненными в `switch`.
2. Убирается ручное дублирование строк для каждого `N`, сохраняя масштабируемость при изменении пакетной линейки.
3. Подход согласован с уже принятыми ADR про i18n-boundary и custom-text слой: хук остается единой точкой copy, но без хрупкого case-мэппинга.
4. Для «JSON на plurals» это как раз целевой результат: plural-шаблоны живут в JSON-каталогах Lingui.
5. Если потребуется строгий ручной контроль форм вне ICU, fallback-вариант — Option 2 (`Intl.PluralRules` + forms map), но это второй приоритет.

## Impact on RFC / ADR
- Feeds into RFC: при необходимости в будущий RFC paid-services i18n hardening (секции localization/copy contracts).
- Creates/updates ADR: not required now (локальный i18n hardening без нового архитектурного контура).
- Contradicts existing ADR: **NO**.

## References
- `satib/screens/PaidServicesPackages/PaidServicesPackages.connected.tsx`
- `satib/screens/PaidServicesPackages/hooks/useCustomTeams.ts`
- `memory-bank/decisions/adr-20260412-lingui-json-catalogs-metro-runtime.md`
- `memory-bank/decisions/adr-20260414-paid-services-promotion-config-hardening.md`
