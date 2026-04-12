# R&D: пункт «R&D» в меню (между «Язык» и «Категории»)

**Date:** 2026-04-12  
**Task:** `menu-home-rnd-row-integration-2026-04-12`  
**Status:** final  
**Triggered by:** /rnd + UX-разметка на экране «Меню» (вставка между строками «Язык» и «Категории»)

## Research Question

Какой способ **подключить** новый пункт меню в блоке `commonRows` экрана `MenuHome` (между выбором языка и переходом в дерево категорий), чтобы он соответствовал принятой навигации Satib и минимизировал техдолг при появлении реального контента?

## Constraints (non-negotiable)

- Stack: React Native / Expo + TypeScript; навигация **только** React Navigation (без Expo Router).
- **ADR-20260409 — MenuStack:** меню как nested stack + единый `Placeholder` для неготовых разделов; категории — отдельные экраны стека (`MenuCategory` / `MenuSubcategory`).
- Паттерн `MenuHome.connected.tsx`: строки меню — `SettingsActionRowModel[]` в `useMemo` с `linguiMemoDeps(i18n)`; локализация через Lingui в Connected.
- Тост **`request.error` / scope `auth`** на скриншоте **не обязан** быть связан с пунктом меню: фоновые auth-запросы возможны независимо; новый пункт не должен сам по себе усиливать «шум» ошибок (избегать лишних защищённых API на экране-заглушке).

## Prior art (не дублировать)

- **R&D:** `memory-bank/creative/rnd-menu-stack-navigation-2026-04-09.md` — выбор nested `MenuStack` vs drawer; **завершён**, рекомендация Option B зафиксирована в ADR.
- **ADR:** `memory-bank/decisions/adr-20260409-menu-stack-navigation.md` — канон: `Placeholder` + `PlaceholderFeatureKey`.

## Options

### Option 1 — `Placeholder` + новый ключ `PlaceholderFeatureKey`

**Описание:** расширить union `PlaceholderFeatureKey` значением `'rnd'` (или семантически `'research'` / `'innovation'` — согласовать с продуктом). В `MenuHome.connected.tsx` вставить строку **между** `menu-language` и `menu-categories` с `onPress: () => goToPlaceholder('rnd', title, description?)`.

**Скетч:** правки `satib/navigation/types.ts`, одна строка в `commonRows`, строки Lingui (`t`/`i18n._`), при необходимости — уточнить `description` в params для отличия от дефолтного текста заглушки.

### Option 2 — отдельный экран в `MenuStack` (например `MenuRnD`)

**Описание:** зарегистрировать новый route в `MenuStackParamList`, `APP_ROUTER`, `AppNavigator.tsx`, Triple Split экрана `MenuRnD` с собственной вёрсткой (статья, ссылки, FAQ).

**Скетч:** как у `MenuCategory`, но без drill-down; больше файлов и тестов навигации.

### Option 3 — внешняя веб-страница (`Linking.openURL`)

**Описание:** пункт меню открывает маркетинговый URL в браузере; без изменений стека.

**Скетч:** `onPress` с `canOpenURL` + `openURL`; контент вне приложения; офлайн/возврат в приложение хуже контролируются.

## Trade-offs

| Criterion | Option 1 (Placeholder + key) | Option 2 (отдельный экран) | Option 3 (внешний URL) |
|-----------|------------------------------|----------------------------|-------------------------|
| Security | Нет сетевых вызовов по умолчанию | Зависит от контента экрана | Открытие браузера; фишинг/утечки UTM — вне клиента |
| Go/RN compatibility | N/A / только RN | N/A / только RN | N/A |
| Performance | Минимум | Средне (новый bundle экрана) | Мгновенно, но контекст-переключение |
| Maintainability | Высокая, единый паттерн с «Местоположение» / «Помощь» | Средняя: отдельный модуль | Низкая привязка к коду; контент на сайте |
| Docker/CI impact | Минимальный | Тесты + типы маршрута | Минимальный |
| Time to implement | Низкий | Средний/высокий | Низкий |

## Recommendation

**Option 1** рекомендован как **первая поставка**: он **не противоречит ADR-20260409**, повторяет уже используемый в `MenuHome` путь `goToPlaceholder`, даёт предсказуемый UX «раздел в разработке» до готовности копирайта/дизайна.

**Когда перейти на Option 2:** появился устойчивый контент (длинный текст, список документов, вложенные подразделы, аналитика только для этого экрана) — тогда отдельный экран + при желании миграция с `Placeholder` без смены позиции строки в списке.

**Option 3** — если продукт явно хочет **только** веб-версию раздела R&D и не планирует in-app UX; тогда не расширять `PlaceholderFeatureKey`, а держать URL в константах и локализовать только лейбл пункта.

## Impact on RFC / ADR

- **RFC:** при расширении до полноценного экрана — либо доп. секция в `memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md` (follow-up), либо короткий RFC на контент R&D.
- **ADR:** новый ADR **не обязателен** для Option 1 (расширение существующего контракта `Placeholder`); ADR уместен при выборе Option 2 (новый route в MenuStack).
- **Contradicts existing ADR:** NO.

## References

- `memory-bank/decisions/adr-20260409-menu-stack-navigation.md`
- `memory-bank/creative/rnd-menu-stack-navigation-2026-04-09.md`
- `satib/screens/MenuHome/MenuHome.connected.tsx` (блок `commonRows`)
- `satib/navigation/types.ts` — `PlaceholderFeatureKey`, `MenuStackParamList`
