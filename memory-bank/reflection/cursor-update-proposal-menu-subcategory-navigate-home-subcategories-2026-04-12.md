# Cursor Update Proposal — `menu-subcategory-navigate-home-subcategories-2026-04-12`

## New Rules Recommended

- Нет обязательного нового правила: паттерн уже близок к **`navigateToHomeCategoryFiltersFromMenu`** и **`carelink-playbook`** (React Navigation, без Expo Router).

## Template Improvements

- В шаблоне / чеклисте **`/build`** для задач с **`git commit`**: явная строка «**проверить `git diff --cached` — только файлы задачи**» при нечистом рабочем дереве.

## Discovered Patterns

- **Именованные `navigateTo*FromMenu`** + **`rootNavigationRef.dispatch(CommonActions.navigate('App', …))`** — предпочтительный способ прыжка из **MenuStack** в **HomeStack** без **`getParent()`**.

## Fixes Needed

- Нет противоречий с текущими правилами; при росте числа helpers — упомянуть в **`systemPatterns.md`** раздел навигации «menu → home nested» (один абзац-ссылка на файлы в `satib/navigation/`).

## Tool Recommendations

- Нет.
