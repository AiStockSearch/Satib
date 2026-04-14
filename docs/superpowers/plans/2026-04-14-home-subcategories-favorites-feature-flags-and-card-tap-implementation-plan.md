# Home/Subcategories/Favorites Feature Flags and Card Tap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Скрыть `Reels` и `Выгодное место...` через feature flags на `Home`/`HomeSubcategories`/`Favorites`, унифицировать двухрядную раскладку категорий по чет/нечет, и сделать карточку объявления кликабельной по root с изолированным `Favorite`, плюс дожать рекомендации через `listingDisplay` фабрики.

**Architecture:** Изменения вносятся в существующие экраны минимальным патчем (без большого рефактора), но критическая логика выносится в маленькие pure-функции (`isHomeBlockVisible`, `splitCategoriesByParity`) и переиспользуется в трех поверхностях. Интеракции карточки фиксируются на уровне компонента (`root press` vs `favorite press`) с тестами регрессии. Recommendation mapping в целевых экранах собирается через публичный API `satib/domain/listingDisplay/index.ts`.

**Tech Stack:** React Native, TypeScript, existing Home/Favorites modules, `satib/domain/listingDisplay`, Jest + RNTL.

---

## File Structure (before tasks)

- Modify: `satib/screens/Home/homeBlocksConfig.ts` — добавить новые kind/id для отключаемых блоков и единый контракт.
- Modify: `satib/screens/HomeSubcategories/homeBlocksConfig.ts` — синхронизировать block kinds.
- Create: `satib/screens/Home/domain/homeBlockVisibility.ts` — feature-flag видимость Home-блоков.
- Create: `satib/screens/Home/domain/splitCategoriesByParity.ts` — helper раскладки категорий.
- Create: `satib/screens/Home/domain/splitCategoriesByParity.test.ts` — unit helper.
- Modify: `satib/screens/Home/hooks/useHomeBackendViewModel.ts` — применять фильтрацию блоков + parity helper.
- Modify: `satib/screens/HomeSubcategories/hooks/useHomeBackendViewModel.ts` — аналогичное применение.
- Modify: `satib/screens/Favorites/components/WrapperFlatList.tsx` — применить паритетную раскладку/блок-фильтр где используется двухрядная плашечная сетка.
- Modify: `satib/components/Molecules/HomeOfferCard/*` (конкретный файл карточки grid-версии) — root press + isolated favorite.
- Modify: `satib/screens/Favorites/components/WrapperFlatList.tsx` — убедиться, что `onPress` карточки вызывается только от root.
- Modify: `satib/screens/Favorites/domain/favoritesMapping.ts` (или текущий mapper) — recommendation display через `listingDisplay` index exports.
- Test: `satib/screens/Home/components/HomeBlocksRenderers/__tests__/HomeBlocksRenderers.test.tsx` — флаги/видимость.
- Test: `satib/screens/Home/__tests__/Home.connected.test.tsx` — интеграция флагов и parity.
- Test: `satib/screens/HomeSubcategories/__tests__/Home.connected.test.tsx` — parity/visibility.
- Test: `satib/screens/Favorites/components/WrapperFlatList.test.tsx` — root press/favorite press.

---

### Task 1: Добавить feature-flag слой для `Reels` и promo блока

**Files:**
- Create: `satib/screens/Home/domain/homeBlockVisibility.ts`
- Modify: `satib/screens/Home/homeBlocksConfig.ts`
- Modify: `satib/screens/HomeSubcategories/homeBlocksConfig.ts`
- Test: `satib/screens/Home/components/HomeBlocksRenderers/__tests__/HomeBlocksRenderers.test.tsx`

- [ ] **Step 1: Write the failing test for visibility policy**

```ts
import { isHomeBlockVisible } from '@/screens/Home/domain/homeBlockVisibility';

describe('isHomeBlockVisible', () => {
  it('hides reels and promo when flags are false', () => {
    expect(isHomeBlockVisible('reels', { reelsEnabled: false, promoSlotEnabled: false })).toBe(false);
    expect(isHomeBlockVisible('promoSlot', { reelsEnabled: false, promoSlotEnabled: false })).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test satib/screens/Home/components/HomeBlocksRenderers/__tests__/HomeBlocksRenderers.test.tsx -t "hides reels and promo"`
Expected: FAIL (`isHomeBlockVisible` not found).

- [ ] **Step 3: Implement minimal visibility policy**

```ts
// satib/screens/Home/domain/homeBlockVisibility.ts
export type HomeBlockVisibilityFlags = { reelsEnabled: boolean; promoSlotEnabled: boolean };

export function isHomeBlockVisible(kind: string, flags: HomeBlockVisibilityFlags): boolean {
  if (kind === 'reels') return flags.reelsEnabled;
  if (kind === 'promoSlot') return flags.promoSlotEnabled;
  return true;
}
```

- [ ] **Step 4: Wire policy into block configs and renderer pipeline**

Run: update `homeBlocksConfig.ts` and `HomeSubcategories/homeBlocksConfig.ts` to include new kinds/ids and filter block arrays using `isHomeBlockVisible`.
Expected: `reels` and `promoSlot` absent when flags default to false.

- [ ] **Step 5: Run tests**

Run: `pnpm --dir satib test satib/screens/Home/components/HomeBlocksRenderers/__tests__/HomeBlocksRenderers.test.tsx`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add satib/screens/Home/domain/homeBlockVisibility.ts satib/screens/Home/homeBlocksConfig.ts satib/screens/HomeSubcategories/homeBlocksConfig.ts satib/screens/Home/components/HomeBlocksRenderers/__tests__/HomeBlocksRenderers.test.tsx
git commit -m "feat(home): gate reels and promo blocks behind feature flags"
```

---

### Task 2: Вынести и применить раскладку категорий по чет/нечет

**Files:**
- Create: `satib/screens/Home/domain/splitCategoriesByParity.ts`
- Create: `satib/screens/Home/domain/splitCategoriesByParity.test.ts`
- Modify: `satib/screens/Home/hooks/useHomeBackendViewModel.ts`
- Modify: `satib/screens/HomeSubcategories/hooks/useHomeBackendViewModel.ts`
- Modify: `satib/screens/Favorites/components/WrapperFlatList.tsx` (где применима двухрядная сетка/плашки)

- [ ] **Step 1: Write failing unit tests for parity helper**

```ts
import { splitCategoriesByParity } from '@/screens/Home/domain/splitCategoriesByParity';

it('splits by index parity and preserves order', () => {
  const input = ['a', 'b', 'c', 'd', 'e'];
  const { topRow, bottomRow } = splitCategoriesByParity(input);
  expect(topRow).toEqual(['a', 'c', 'e']);
  expect(bottomRow).toEqual(['b', 'd']);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test satib/screens/Home/domain/splitCategoriesByParity.test.ts`
Expected: FAIL (helper missing).

- [ ] **Step 3: Implement helper**

```ts
export function splitCategoriesByParity<T>(items: T[]): { topRow: T[]; bottomRow: T[] } {
  const topRow: T[] = [];
  const bottomRow: T[] = [];
  items.forEach((item, index) => (index % 2 === 0 ? topRow.push(item) : bottomRow.push(item)));
  return { topRow, bottomRow };
}
```

- [ ] **Step 4: Integrate helper in Home/HomeSubcategories/Favorites pipelines**

Run: adapt connected/data layer so view-model получает `topRow`/`bottomRow` (или эквивалент), UI перестает выполнять ad-hoc раскладку.
Expected: parity behavior consistent across all three surfaces.

- [ ] **Step 5: Run targeted tests**

Run:
- `pnpm --dir satib test satib/screens/Home/__tests__/Home.connected.test.tsx`
- `pnpm --dir satib test satib/screens/HomeSubcategories/__tests__/Home.connected.test.tsx`
- `pnpm --dir satib test satib/screens/Favorites/components/WrapperFlatList.test.tsx`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add satib/screens/Home/domain/splitCategoriesByParity.ts satib/screens/Home/domain/splitCategoriesByParity.test.ts satib/screens/Home/hooks/useHomeBackendViewModel.ts satib/screens/HomeSubcategories/hooks/useHomeBackendViewModel.ts satib/screens/Favorites/components/WrapperFlatList.tsx satib/screens/Home/__tests__/Home.connected.test.tsx satib/screens/HomeSubcategories/__tests__/Home.connected.test.tsx satib/screens/Favorites/components/WrapperFlatList.test.tsx
git commit -m "feat(home): apply even-odd category row distribution"
```

---

### Task 3: Сделать root-tap карточки объявления единственной навигацией в details

**Files:**
- Modify: `satib/components/Molecules/HomeOfferCard/*` (grid-card component)
- Modify: `satib/screens/Favorites/components/WrapperFlatList.tsx`
- Test: `satib/screens/Favorites/components/WrapperFlatList.test.tsx`

- [ ] **Step 1: Write failing interaction tests**

```ts
it('navigates to details on root card press', () => {
  // render card and press root
  // expect onPressFavoriteItem called once
});

it('does not navigate to details on favorite press', () => {
  // press favorite button
  // expect onPressFavoriteItem not called
  // expect onToggleLike called
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test satib/screens/Favorites/components/WrapperFlatList.test.tsx -t "favorite press"`
Expected: FAIL with current propagation behavior.

- [ ] **Step 3: Implement root press + isolated favorite press**

```tsx
<Pressable onPress={onPress} testID={testID}>
  {/* card content */}
  <Pressable style={styles.favoriteOverlay} onPress={onPressFavorite} testID={`${testID}-favorite`}>
    {/* icon */}
  </Pressable>
</Pressable>
```

- [ ] **Step 4: Remove tap behavior from subtitle/label area**

Run: remove explicit `onPress` from lower caption node (if present) and keep it text-only.
Expected: only root card tap opens details.

- [ ] **Step 5: Run tests**

Run: `pnpm --dir satib test satib/screens/Favorites/components/WrapperFlatList.test.tsx`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add satib/components/Molecules/HomeOfferCard satib/screens/Favorites/components/WrapperFlatList.tsx satib/screens/Favorites/components/WrapperFlatList.test.tsx
git commit -m "fix(cards): use root press navigation and isolate favorite action"
```

---

### Task 4: Перевести recommendation display mapping на `listingDisplay` фабрики

**Files:**
- Modify: `satib/screens/Favorites/domain/favoritesMapping.ts` (или эквивалентный mapper файла `FavoriteCardVM`)
- Modify: `satib/screens/Favorites/components/WrapperFlatList.tsx` (если контракт VM изменится)
- Test: `satib/screens/Favorites/components/WrapperFlatList.test.tsx`

- [ ] **Step 1: Write failing mapper test**

```ts
it('builds favorite card display via listingDisplay factories', () => {
  // arrange raw favorite/ad item
  // expect priceKind/priceText/address/promotion fields from factory outputs
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test satib/screens/Favorites/components/WrapperFlatList.test.tsx -t "listingDisplay factories"`
Expected: FAIL with existing local formatting.

- [ ] **Step 3: Implement mapper via index exports**

```ts
import {
  buildListingAddressDisplay,
  buildListingPriceDisplay,
  buildListingPriceTone,
  buildListingPromotionTone,
} from '@/domain/listingDisplay';
```

Use these outputs as single source for favorite/recommendation display fields.

- [ ] **Step 4: Verify no deep imports and type consistency**

Run: ensure imports come from `@/domain/listingDisplay` (`index.ts`), not direct scattered relative paths.
Expected: consistent module boundary.

- [ ] **Step 5: Run tests**

Run: `pnpm --dir satib test satib/screens/Favorites/components/WrapperFlatList.test.tsx`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add satib/screens/Favorites/domain/favoritesMapping.ts satib/screens/Favorites/components/WrapperFlatList.tsx satib/screens/Favorites/components/WrapperFlatList.test.tsx
git commit -m "refactor(favorites): map recommendation cards through listing display factories"
```

---

### Task 5: Финальная регрессия по целевым поверхностям

**Files:**
- Modify: `docs/superpowers/plans/2026-04-14-home-subcategories-favorites-feature-flags-and-card-tap-implementation-plan.md` (checkbox updates / execution notes)

- [ ] **Step 1: Run targeted test pack**

Run:
- `pnpm --dir satib test satib/screens/Home/__tests__/Home.connected.test.tsx`
- `pnpm --dir satib test satib/screens/HomeSubcategories/__tests__/Home.connected.test.tsx`
- `pnpm --dir satib test satib/screens/Favorites/components/WrapperFlatList.test.tsx`
- `pnpm --dir satib test satib/screens/Home/components/HomeBlocksRenderers/__tests__/HomeBlocksRenderers.test.tsx`

Expected: all PASS.

- [ ] **Step 2: Smoke-check no new lint errors in touched files**

Run: `pnpm --dir satib eslint satib/screens/Home satib/screens/HomeSubcategories satib/screens/Favorites satib/components/Molecules/HomeOfferCard satib/screens/Home/domain`
Expected: no new errors in touched files (repo-wide baseline issues can remain outside scope).

- [ ] **Step 3: Document rollout defaults**

Run: add short note in plan execution log: default flags `reelsEnabled=false`, `promoSlotEnabled=false`.
Expected: rollout behavior explicit for QA/release.

- [ ] **Step 4: Commit**

```bash
git add docs/superpowers/plans/2026-04-14-home-subcategories-favorites-feature-flags-and-card-tap-implementation-plan.md
git commit -m "docs(plan): capture implementation and verification steps for home/favorites ux patch"
```

---

## Rollout Update (Task 6)

- Default hidden blocks are `featured`, `accordion`, `reels`, and `promoSlot` (`false` by default).
- Visibility filtering scope: apply before VM composition on `Home` and `HomeSubcategories`; hidden blocks do not contribute data/status.
- Parity scope: two-row category distribution remains a separate helper flow and is preserved for `Home`, `HomeSubcategories`, and `Favorites`.

