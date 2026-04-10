- [x] **HomeSubcategories: индикатор «сортировка применена» на toolbar (Sort CTA)**  
  [task_id: `home-subcategories-sort-toolbar-active-indicator-2026-04-10`; **PLAN 2026-04-10**; **Level 1** — presentation + Connected, без смены API-контракта] — **LIST-IND-M1…M4** ✅ 2026-04-10  
  - **R&D:** `memory-bank/creative/rnd-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md` — **Option 1:** флаг из Connected + `CtaButton.rightSlot` (или variant); **сброс:** `selectedSortId = null` при выборе `reset`.  
  - **Problem:** пользователь не видит, что активна нетривиальная сортировка (`new` / `old`); при `reset` в state остаётся строка `'reset'`, что расходится с фактическим query (`backendSort` undefined).  
  - **Goal (DoD):**  
    - При `sortId ∈ { 'new', 'old' }` на кнопке «Сортировать» есть стабильная визуальная метка (точка в `rightSlot` + `testID`, либо согласованный variant).  
    - При `reset` / начальном состоянии — `selectedSortId === null`, метка скрыта, поведение ленты без регрессий.  
    - Triple Split: вычисление «активна» только в **Connected**; View — только проп `sortToolbarActive: boolean`.  
    - Jest: `HomeBlocksRenderers.test` и/или `Home.screen.test` на наличие/отсутствие индикатора; `pnpm -C satib test` таргетно зелёный.  
  - **Non-goals:** расширение `CtaButton` (Option 2), новая молекула (Option 3), toolbar на других экранах — до отдельного эпика.  
  - **Файлы (ожидаемые):**  
    - `satib/screens/HomeSubcategories/Home.connected.tsx` — `onSelectSortOption`: если `sortId === 'reset'` → `setSelectedSortId(null)`; иначе `setSelectedSortId(sortId)`; `sortToolbarActive = selectedSortId === 'new' || selectedSortId === 'old'` (или вынести в pure `isHomeSubcategoriesSortAppliedToQuery(sortId)` рядом с `useHomeAdsData` / `data/` для единой семантики с маппером `backendSort`).  
    - `satib/screens/HomeSubcategories/Home.view-props.types.ts`, `Home.screen.tsx` — прокинуть `sortToolbarActive`.  
    - `satib/screens/HomeSubcategories/components/HomeBlocksRenderers/HomeBlocksRenderers.types.ts`, `HomeBlocksRenderers.tsx` — параметр + UI.  
    - `HomeBlocksRenderers.styles.ts` или маленький подкомпонент с `useTheme` + `useMemo(StyleSheet.create)` для размера/цвета точки (семантический токен акцента из `AppRestyleTheme`, без сырого hex).  
    - Фикстуры/тесты: `HomeBlocksRenderers.test.tsx`, `Home.screen.test.tsx`, `Home.integration.fixture.tsx`, `Home.connected.test.tsx` (пропы моков).  
  - **Creative:** не требуется, если дизайн = «accent dot 6–8dp» как в R&D; иначе уточнить у продукта перед сменой `variant`.  

  ### Execution queue (строго по порядку — по одному `/build`)
  1. **LIST-IND-M1** — Connected: нормализация `reset` → `null`; флаг `sortToolbarActive`; прокинуть в `HomeView`.  
  2. **LIST-IND-M2** — Types + `Home.screen` + `createHomeBlocksRenderers` params + dependency array `useMemo`.  
  3. **LIST-IND-M3** — `HomeBlocksRenderers`: `rightSlot` с индикатором + стили/тема + `testID` на индикатор (например `home-subcategories-sort-active-indicator`).  
  4. **LIST-IND-M4** — Тесты + фикстуры; регрессия `Home.connected.test` при изменении обработчика sort.  

  ### Microtasks (чеклист)
  - [x] **LIST-IND-M1** `mobile` — `Home.connected.tsx`: обработка `reset`; `sortToolbarActive`; проп в `HomeView`. **Build (2026-04-10):** `isHomeSubcategoriesSortAppliedToQuery` + `onSelectSortOption` (`reset` → `null`).  
  - [x] **LIST-IND-M2** `mobile` — `HomeViewProps`, `Home.screen.tsx`, `CreateHomeBlocksRenderersParams`. **Build (2026-04-10):** прокинут `sortToolbarActive` в `createHomeBlocksRenderers`.  
  - [x] **LIST-IND-M3** `mobile` — UI метки в toolbar. **Build (2026-04-10):** `SortToolbarActiveDot` (`highlightPrimary`), `CtaButton` `rightSlot`.  
  - [x] **LIST-IND-M4** `tests` — RNTL + pure helper Jest. **Build (2026-04-10):** `isHomeSubcategoriesSortAppliedToQuery.test.ts`, `Home.screen.test`, `HomeBlocksRenderers.test`; `AppRestyleProvider` в фикстуре Cosmos + RNTL; `Home.connected.test` — green.  

  **Planning:** ✅ 2026-04-10 (`/plan`).  
  **Reflect (2026-04-10):** `memory-bank/reflection/reflection-home-subcategories-sort-toolbar-active-indicator-2026-04-10.md`
