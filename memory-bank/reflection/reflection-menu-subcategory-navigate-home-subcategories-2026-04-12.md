# Reflection — `menu-subcategory-navigate-home-subcategories-2026-04-12`

**Level:** 1 (навигация + один call site)  
**Date:** 2026-04-12  
**R&D (до реализации):** `memory-bank/creative/rnd-menu-subcategory-show-ads-to-home-subcategories-2026-04-12.md`  
**Код:** `satib/navigation/navigateToHomeSubcategoriesFromMenu.ts`, `MenuSubcategory.connected.tsx`, `navigateToHomeSubcategoriesFromMenu.test.ts`

## Summary

Пункт меню **«Показать объявления»** на экране **`MenuSubcategory`** больше не открывает **`CategoryFilters`**, а переключает пользователя на вкладку **Home** и экран **`HomeSubcategories`** с **`categoryId`** = текущий **`subcategoryId`** и **`title`** = **`subcategoryTitle`**. Реализация следует уже принятому в проекте паттерну **`navigateToHomeCategoryFiltersFromMenu`**: **`rootNavigationRef`** + **`CommonActions.navigate('App', { screen: Home, params: { … } })`**.

## What Went Well

- **R&D → план → код** без расхождений: Option 1 (отдельный helper) совпал с фактической реализацией.
- **Тесты:** узкий unit на **`dispatch`** + guard **`isReady`** / пустой **`categoryId`** — быстрый регрессионный якорь без монтирования всего **`NavigationContainer`**.
- **Полный Jest gate** после изменений остался зелёным (**365** suites на момент билда).

## Challenges

- **Git / индекс:** при коммитах из агента в индекс несколько раз попадали несвязанные локальные правки; потребовался **`git reset`** и повторный **`git add`** только целевых файлов. Процессный урок — перед **`git commit`** всегда проверять **`git status`**.

## Lessons Learned

- Для переходов **из `MenuStack` в nested `HomeStack`** каноничнее держать маленькие именованные helpers рядом с **`navigateToHomeCategoryFiltersFromMenu`**, чем плодить **`getParent()`** в экранах.
- **`subcategoryId`** в меню семантически совпадает с **`categoryId`** листа каталога для **`HomeSubcategories`** / **`search/ads`** — явная связка в reflection полезна новым разработчикам.

## Process Improvements

- В **`/build`** чеклисте для Level 1 можно явно добавить шаг «**`git diff --cached`** перед коммитом» при работе в грязном дереве.

## Technical Improvements

- При появлении третьего/четвёртого «menu → home nested» helper стоит оценить тонкий общий internal (без публичного API), чтобы не дублировать структуру **`CommonActions.navigate('App', …)`** — пока преждевременно.

## Business Insight / New Units

- Пользователь из **Меню → Категории** получает **ту же ленту объявлений по категории**, что и с главной (**`HomeSubcategories`**), без лишнего шага через экран фильтров — снижение трения к просмотру объявлений из каталога в меню.

## New Ideas & Opportunities

- **Документация:** одна строка в **`memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md`** (Document links / поведение CTA) — по желанию продукта.
- **Дублирование entry:** если позже понадобится снова открывать **фильтры** с того же места — второй row или long-press; вне текущего scope.

## Risks & Vulnerabilities

- **UX Back:** после перехода пользователь в **Home stack**; **Back** не возвращает в предыдущий экран **Menu** (ожидаемо для смены таба). Если продукт захочет «вернуться в меню на шаг назад» — нужен отдельный дизайн (**`reset`**, отдельный modal preview, и т.д.). Зафиксировано в **Backlog** `[discovered-by: reflect]`.

## Decisions (Level 1 — без отдельного ADR)

- Отдельный **`navigateToHomeSubcategoriesFromMenu`** вместо расширения **`navigateToHomeCategoryFiltersFromMenu`** — **SRP** и читаемость стека вызовов.

## Next Steps

- Опционально **`/archive`** для иммутабельного снапшота.
- Backlog-пункт по UX **Back** — при приоритизации продукта.
