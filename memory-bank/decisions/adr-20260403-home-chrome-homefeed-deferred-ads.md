# ADR-20260403: Home — хром-константы, маршрут `HomeFeed`, отложенные ads на cold start

## Status

Accepted

## Context

1. Metro сообщал **require-cycle**: `Home.screen` → `ScreenOverlayState` / `HomeBlocksRenderers` → обратно через импорт констант и типов из экрана.
2. В логах React Navigation дублировалось имя **`Home`** на уровне таба и первого экрана вложенного стека (`App > Home > Home`).
3. На cold start одновременно уходили запросы **дерева категорий** и **ads** (featured + feed), усиливая конкуренцию на сети.
4. RFC resilient loading требует не снимать глобальный лоадер преждевременно и согласовать порядок режимов overlay.

## Decision

1. **Хром цветов** (`HOME_HEADER_CHROME_BG`, `HOME_HEADER_CHROME_FG`) вынесены в `satib/constants/homeHeaderChrome.ts` (канон); `satib/screens/Home/constants/homeChrome.ts` — тонкий re-export для совместимости. Потребители глобального UI (`ScreenOverlayState`, `HomeGlobalEmptyState`, навигаторы, `AppHeader`) импортируют из `@/constants/homeHeaderChrome`, чтобы не тянуть папку фичи Home и не провоцировать Metro require-cycles.
2. **Тип статусов блоков** для `createHomeBlocksRenderers` — `HomeBlocksStatusMap` (`Home.types.ts`), без `HomeViewProps` из `Home.screen`.
3. **Вложенный стек Home:** первый экран переименован в **`HomeFeed`** (`HomeStackParamList`, `APP_ROUTER.HomeFeed`); таб приложения остаётся `Home`. Nested `navigate` на ленту использует `screen: HomeFeed`.
4. **Запросы ads:** `useHomeAdsData(settings, { enabled: categoriesData.categoriesTreeReady })`, где `categoriesTreeReady = categoriesTreeQuery.isFetched`. В `useHomeBackendViewModel` поле **`isInitialLoading`** включает `!categoriesTreeReady`, пока дерево не получило первый ответ.
5. **`buildHomeOverlayMode`:** ветка **`initialLoading` раньше `empty`**, чтобы защититься от теоретического конфликта флагов.

## Alternatives Considered

### Option 1: Re-export констант из `Home.screen` для совместимости

- **Pros:** мягкая миграция.
- **Cons:** цикл остаётся, если кто-то импортирует экран; отклонено.

### Option 2: Переименовать внешний таб `Home` → `HomeTab`

- **Pros:** меньше путаницы с именами.
- **Cons:** больше правок `AppBottomTabs`, deep links, тестов; отклонено в пользу переименования только внутреннего экрана.

### Option 3: Оставить параллельный fan-out ads + tree

- **Pros:** минимальное время до полного контента при быстром дереве.
- **Cons:** хуже на узких каналах и слабых устройствах; отклонено — выбран отложенный старт ads.

## Consequences

- **Positive:** нет require-cycle по описанным цепочкам; читаемые логи навигации; меньше параллельной нагрузки на старте; согласование с RFC resilient.
- **Negative:** ads начинаются позже; возможное увеличение времени до полного заполнения ленты объявлений.
- **Risks:** забытый `screen: 'Home'` вместо `HomeFeed` при ручном `navigate` — снижается типобезопасность при `as never`; ревью и grep.

## References

- `satib/constants/homeHeaderChrome.ts` (shim: `satib/screens/Home/constants/homeChrome.ts`)
- `satib/screens/Home/Home.types.ts` (`HomeBlocksStatusMap`)
- `satib/navigation/types.ts`, `satib/constants/ROUTER.tsx`, `satib/navigation/AppNavigator.tsx`
- `satib/screens/Home/data/useHomeAdsData.ts`, `useHomeCategoriesData.ts`, `useHomeBackendViewModel.ts`
- `satib/screens/Home/hooks/buildHomeOverlayMode.ts`
- `memory-bank/rfc/rfc-home-resilient-loading-block-states-2026-03-27.md`
