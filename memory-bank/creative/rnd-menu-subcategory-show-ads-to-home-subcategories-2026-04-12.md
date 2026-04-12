# R&D: «Показать объявления» в меню подкатегории → экран `HomeSubcategories` с `categoryId`

**Date:** 2026-04-12  
**Task:** `menu-subcategory-navigate-home-subcategories-2026-04-12`  
**Status:** final  
**Triggered by:** `/rnd` (запрос пользователя + скриншоты Menu → Категории → подкатегории → «Показать объявления»)

## Research Question

Как заменить текущий переход с пункта **«Показать объявления»** на экране `MenuSubcategory` так, чтобы открывался **`satib/screens/HomeSubcategories`** с **идентификатором выбранной категории/подкатегории** (лист каталога), соблюдая паттерны nested-навигации Satib и не ломая табы / root ref?

## Constraints (non-negotiable)

- Стек: React Native (Expo) + TypeScript; навигация **только React Navigation** (без Expo Router).
- `HomeSubcategories` уже зарегистрирован в **`HomeStackParamList`** как `HomeSubcategories: { categoryId: string; title?: string }` и в **`AppNavigator`** (`HomeRouteStack`).
- Из **Menu** пользователь находится во **вложенном `MenuStack`**; для перехода в другой таб/стек нужен либо **`rootNavigationRef` + `CommonActions`**, либо цепочка `getParent()` (как правило хуже по типам и хрупкости).
- Существующий паттерн «из меню в Home → вложенный экран»: **`navigateToHomeCategoryFiltersFromMenu`** (`satib/navigation/navigateToHomeCategoryFiltersFromMenu.ts`).
- Связанные артефакты (не противоречат; дополняют):
  - `memory-bank/creative/rnd-menu-stack-navigation-2026-04-09.md` — nested `MenuStack`, helpers `navigateTo*`.
  - `memory-bank/creative/rnd-home-subcategories-ads-display-2026-04-09.md` — лента на `HomeSubcategories` scoped по `categoryId` через `/search/ads`.
  - `satib/navigation/navigateToHomeSubcategories.ts` — **`push`** внутри уже полученного **`HomeStack`** navigation (используется с главной, не из меню).

## As-is (код)

- **`MenuSubcategory.connected.tsx`**: единственная строка «Показать объявления» вызывает **`navigateToHomeCategoryFiltersFromMenu({ initialCategoryId: subcategoryId, initialCategoryLabel: subcategoryTitle })`** — то есть открывается **`CategoryFilters`** с префиллом категории, а не лента **`HomeSubcategories`**.
- **`navigateToHomeCategoryFiltersFromMenu`**: `rootNavigationRef.dispatch(CommonActions.navigate('App', { screen: 'Home', params: { screen: 'CategoryFilters', params } }))`.

## Options

### Option 1 — Отдельный helper `navigateToHomeSubcategoriesFromMenu` (зеркало фильтров)

**Идея:** добавить **`satib/navigation/navigateToHomeSubcategoriesFromMenu.ts`**, который диспатчит тот же корневой маршрут, но вместо `CategoryFilters` указывает **`HomeSubcategories`** с `params: { categoryId, title }`. В **`MenuSubcategory.connected.tsx`** заменить `onPress` у строки «Показать объявления» на вызов этого helper.

**Скетч:**

```ts
rootNavigationRef.dispatch(
  CommonActions.navigate('App', {
    screen: APP_ROUTER.Home,
    params: {
      screen: APP_ROUTER.HomeSubcategories,
      params: { categoryId, title },
    },
  })
);
```

**Идентификатор:** использовать **`subcategoryId`** из `route.params` как **`categoryId`** для API/VM (это тот же глобальный id узла каталога, что уже уходит в `initialCategoryId` для фильтров). **`title`:** `subcategoryTitle` (fallback при необходимости — как сейчас для заголовка экрана).

### Option 2 — Универсальный helper «из меню в Home nested screen»

**Идея:** один модуль вида `navigateFromMenuToHomeNestedScreen({ screen, params })` с union типов по `HomeStackParamList`, чтобы не плодить файлы под каждый переход.

**Скетч:** обобщённая функция + type guard / overloads по `screen`.

### Option 3 — Цепочка `navigation.getParent()` до `Home` + `navigateToHomeSubcategories`

**Идея:** получить ref на **`NativeStackNavigationProp<HomeStackParamList>`** из родителя и вызвать существующий **`navigateToHomeSubcategories`**.

**Скетч:** несколько `getParent()` + переключение таба на Home — высокий риск рассинхрона с фактической иерархией и дублирование логики, уже решённой через **`rootNavigationRef`**.

## Trade-offs

| Criterion | Option 1 — отдельный helper | Option 2 — универсальный navigate | Option 3 — getParent chain |
|-----------|------------------------------|-----------------------------------|----------------------------|
| Соответствие текущим паттернам Satib | Высокое (рядом с `navigateToHomeCategoryFiltersFromMenu`) | Высокое после ввода общего API | Низкое / не рекомендуется |
| Типобезопасность | Хорошая (узкий контракт) | Требует аккуратных union-типов | Часто `as never` |
| Риск регрессии | Низкий (один call site в меню) | Средний (общий код трогают все кейсы) | Средний / высокий |
| Читаемость для новых разработчиков | Отлично («открыть ленту подкатегории из меню») | Средне (абстракция шире предмета) | Низкая |
| Время внедрения | Минимальное | Дольше | Короче файл, но хрупче |

## Recommendation

**Option 1** рекомендован.

**Rationale:** уже есть каноничный путь из меню в Home через **`rootNavigationRef`** (`navigateToHomeCategoryFiltersFromMenu`). Целевой экран **`HomeSubcategories`** ожидает те же семантические **`categoryId`/`title`**, что уже есть в **`MenuSubcategory`** как **`subcategoryId`/`subcategoryTitle`**. Отдельный маленький helper с понятным именем дешевле в сопровождении, чем универсальный роутер (Option 2), и надёжнее цепочек `getParent()` (Option 3). Юнит-тест по аналогии с тестами навигации для Home/меню — опционально: замокать **`rootNavigationRef.dispatch`** и проверить payload `CommonActions.navigate`.

**Замечание по красному toast «Uncaught (in promise)…» на скриншотах:** он может быть следствием логики на **`CategoryFilters`** (карта / linking / async), а не самого пункта меню; после перехода на **`HomeSubcategories`** стоит перепроверить, воспроизводится ли ошибка; при сохранении — отдельный трейсинг в **`/build`** вне scope этой замены UX.

## Impact on RFC / ADR

- **RFC:** при желании зафиксировать в **`memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md`** короткий addendum: пункт «Показать объявления» ведёт на **`HomeSubcategories`**, а не на фильтры (если продукт так решит окончательно).
- **ADR:** не требуется (локальная смена целевого экрана, без смены контрактов API).
- **Contradicts existing ADR:** NO.

## References

- `satib/screens/MenuSubcategory/MenuSubcategory.connected.tsx`
- `satib/navigation/navigateToHomeCategoryFiltersFromMenu.ts`
- `satib/navigation/navigateToHomeSubcategories.ts`
- `satib/navigation/types.ts` — `HomeStackParamList`, `MenuStackParamList`
- `memory-bank/creative/rnd-menu-stack-navigation-2026-04-09.md`
- `memory-bank/creative/rnd-home-subcategories-ads-display-2026-04-09.md`
