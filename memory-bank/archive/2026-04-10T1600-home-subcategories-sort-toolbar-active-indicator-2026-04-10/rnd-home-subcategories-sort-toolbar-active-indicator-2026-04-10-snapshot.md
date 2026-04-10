# R&D: Индикатор «сортировка применена» на toolbar (HomeSubcategories)

**Date:** 2026-04-10  
**Task:** `home-listings-sort-filter-backend-validation-2026-04-10` (follow-up UX) · экран `HomeSubcategories`  
**Status:** final  
**Triggered by:** `/rnd` (ссылка на `HomeBlocksRenderers.tsx` — кнопка «Сортировать»)

## Research Question

Как **однозначно показать в UI**, что для ленты выбрана **ненулевая** сортировка (отличная от дефолта сервера/клиента), не ломая Triple Split, токены темы и переиспользуемость на других лентах?

## Constraints (non-negotiable)

- **Mobile (Satib):** React Native / Expo, TypeScript; **presentation** получает готовые флаги/копию из **Connected**; стили — `StyleSheet.create` + семантика из `useTheme` / `restyleTheme`, без произвольного hex в экранах.
- **Источник правды «применена ли сортировка»:** должен совпадать с тем, что уходит в **query** (`useHomeAdsData`: `sortId` → `backendSort` `date_desc` | `date_asc` | `undefined`). Индикатор — отражение **канонического** состояния запроса, а не только «модалка была открыта».
- **Существующие артефакты:** R&D `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md` (контракт sort в query + 400); ADR `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md` — не противоречит; UI-кнопка сейчас `CtaButton` + `SortingModal` в `Home.connected.tsx`.
- **Замечание по as-is коду:** при выборе опции `reset` в модалке в state попадает строка `'reset'`, тогда как `useHomeAdsData` не маппит её в `backendSort` (фактически «как дефолт»). Для корректной семантики «применено / не применено» в Connected нужно трактовать **`selectedSortId` после reset как `null`**, иначе индикатор может остаться активным при отсутствии серверного sort.

## Options

### Option 1 — Флаг из Connected + композиция без расширения CtaButton (рекомендуется как v1)

**Описание:** В `Home.connected` вычислить `isSortApplied := selectedSortId === 'new' || selectedSortId === 'old'` (или эквивалент по канону опций). Прокинуть в `HomeView` → `HomeBlocksRenderers` как `sortToolbarActive: boolean`. В презентации: при `true` добавить **визуальную метку** — например **`rightSlot`** с маленьким кругом (токен акцента из темы) или сменить **`variant`** с `tertiarySolid` на более «напряжённый» вариант из каталога (если дизайн согласован).

**Скетч:** `sortToolbarActive` в `Home.view-props.types.ts` / `HomeBlocksRenderers.types.ts`; стили точки в `HomeBlocksRenderers.styles.ts` или локальный `View` + `StyleSheet`; RNTL: кнопка с `testID` + проверка наличия `testID` у dot при активном sort.

### Option 2 — Расширить `CtaButton` (optional `active` | `badgeDot`)

**Описание:** Добавить в UI-kit опциональные пропсы для «активного» состояния toolbar-кнопок (sort/filter), чтобы **единый** ритм отступов, hitSlop и a11y на всех экранах с лентой.

**Скетч:** `CtaButton.types.ts` — `showActiveIndicator?: boolean`; внутри `CtaButton` — ренер dot рядом с label или border/background из `ctaButtonCatalog`. Cosmos fixture + тест.

**Плюс:** DRY при переносе toolbar на `RealEstateCategory`, результаты поиска и т.д. (см. follow-up в `tasks.md`). **Минус:** затрагивает общий компонент; нужны дизайн-токены для active-toolbar.

### Option 3 — Отдельный молекулярный `ListingToolbarIconButton`

**Описание:** Вынести пару «иконка + лейбл + опциональный badge» в `components/Molecules/`, чтобы не раздувать `CtaButton` и не плодить условную логику в каждом экране.

**Скетч:** Новый компонент с API `active`, `label`, `leftSlot`, `onPress`; внутри может использовать `Pressable` + токены. **Минус:** дублирование части поведения `CtaButton` (loading/disabled), если не композировать с ним.

## Trade-offs

| Criterion | Option 1 — flag + composition | Option 2 — CtaButton extension | Option 3 — new molecule |
|-----------|------------------------------|-------------------------------|-------------------------|
| Security | N/A | N/A | N/A |
| Go/RN compatibility | Полностью клиентский UX-слой | Полностью клиентский | Полностью клиентский |
| Performance | Минимум узлов | Минимум узлов | Новый компонент + обучение команды |
| Maintainability | Явная семантика в одном экране; риск расхождения при копипасте на другие ленты | Один источник правды для «active toolbar CTA» | Хорошая изоляция, но больше файлов |
| Docker/CI impact | Только Jest | Jest + Cosmos для `CtaButton` | Jest + Cosmos для новой молекулы |
| Time to implement | Низкий | Средний | Средний-высокий |

## Recommendation

**Option 1** принять для **первой поставки** на `HomeSubcategories`: минимальный diff, индикатор привязан к тем же `sortId`, что и React Query / backend sort.

Перейти к **Option 2**, когда **≥2–3** экрана используют одинаковый toolbar (sort/filter) и появится согласованный визуальный паттерн в style-guide — это совпадает с follow-up в плане эпика («toolbar на других лентах»).

**Option 3** имеет смысл, если дизайн toolbar **систематически отличается** от `CtaButton` (размеры, бейджи, счётчики фильтров); до этого композиция на базе `CtaButton` + `rightSlot` достаточна.

**Семантика «применено»:** индикатор **включается** только для сортировок, которые дают ненулевой `backendSort` (`new`/`old` в текущем маппере); при **сбросе** — `selectedSortId = null` (исправить обработку `reset` в Connected при реализации).

## Impact on RFC / ADR

- **RFC:** `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md` — опционально короткий подпункт UX (визуальная обратная связь по sort); не блокер для контракта API.
- **Creates/updates ADR:** не требуется (чистый presentation).
- **Contradicts existing ADR:** **NO**.

## References

- Код: `satib/screens/HomeSubcategories/Home.connected.tsx` (`selectedSortId`), `data/useHomeAdsData.ts` (маппинг sort), `components/HomeBlocksRenderers/HomeBlocksRenderers.tsx` (`CtaButton`)
- R&D: `memory-bank/creative/rnd-home-listings-sort-filter-backend-validation-2026-04-10.md`
- ADR: `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`
