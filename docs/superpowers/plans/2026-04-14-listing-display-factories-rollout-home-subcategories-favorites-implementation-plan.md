# Listing Display Factories Rollout (HomeSubcategories + Favorites) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Унифицировать отображение объявлений в `HomeSubcategories` и `Favorites` через `domain/listingDisplay` (тон, цена, адрес, список картинок) с обратной совместимостью текущего UI.

**Architecture:** Вся бизнес-логика отображения (`price`, `address`, `promotion tone`, `price mode label`, `tone color token`) остается в `satib/domain/listingDisplay`. Экранные мапперы переводятся на единый display-VM и отдают в UI как новые поля (`images`, `addressText`, `promotionToneKey`), так и legacy shim (`image`, `subtitle`, `priceText`) для безопасного rollout без массового рефактора карточек.

**Tech Stack:** React Native (Expo), TypeScript, Jest, React Native Testing Library, Restyle theme tokens.

---

## File Structure (before tasks)

- **Modify:** `satib/screens/HomeSubcategories/Home.types.ts`
  - Расширить `HomeSectionItem` для новых display-полей: `images`, `addressText`, `promotionToneKey`.
- **Modify:** `satib/screens/HomeSubcategories/domain/homeAdsMapper.ts`
  - Перевести на `buildListingPriceDisplay`, `buildListingAddressDisplay`, `buildListingPromotionTone`, убрать legacy `resolveListingPriceHintFromListDto`.
- **Modify:** `satib/screens/HomeSubcategories/domain/homeAdsMapper.test.ts`
  - Зафиксировать тон/цену/адрес/картинки и backward compatibility.
- **Modify:** `satib/screens/Favorites/Favorites.types.ts`
  - Расширить `FavoriteCardVM` новыми полями display-модели (`images`, `addressText`, `promotionToneKey`).
- **Modify:** `satib/screens/Favorites/domain/mapFavoriteAdDtoToCard.ts`
  - Удалить локальные price/address heuristics, использовать `listingDisplay` фабрики.
- **Modify:** `satib/screens/Favorites/domain/favoritesMapping.ts`
  - Синхронизировать mapPaymos-to-card через те же фабрики.
- **Modify:** `satib/screens/Favorites/components/WrapperFlatList.tsx`
  - Проксировать `images/addressText/promotionToneKey` в `HomeSectionItem` shim.
- **Modify:** `satib/screens/Favorites/domain/mapFavoriteAdDtoToCard.test.ts`
  - Обновить expectations по цене/адресу/картинкам/тону.
- **Modify:** `satib/screens/Favorites/components/WrapperFlatList.test.tsx`
  - Добавить проверки прокидывания новых полей в `HomeOfferCardGrid`.
- **Optional modify:** `satib/screens/Home/components/HomeBlocksRenderers/HomeBlocksRenderers.tsx`
  - Если есть жесткий drop `priceText`, сохранить единый контракт (не ломать существующее поведение).

---

### Task 1: HomeSubcategories Type Contract (Display VM Extension)

**Files:**
- Modify: `satib/screens/HomeSubcategories/Home.types.ts`
- Test: `satib/screens/HomeSubcategories/domain/homeAdsMapper.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
it('returns images/addressText/promotionToneKey while keeping legacy fields', () => {
  const item = mapAdToHomeItem(dto, 0, copy);
  expect(item.images?.length).toBeGreaterThan(0);
  expect(item.addressText).toBeTruthy();
  expect(item.promotionToneKey).toBeDefined();
  expect(item.image).toBeDefined(); // legacy shim
  expect(item.subtitle).toBeTruthy(); // legacy shim
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test -- screens/HomeSubcategories/domain/homeAdsMapper.test.ts -t "returns images/addressText/promotionToneKey"`  
Expected: FAIL with missing fields in `HomeSectionItem` / mapper output.

- [ ] **Step 3: Write minimal implementation**

```ts
// Home.types.ts
export type HomeSectionItem = {
  // existing fields ...
  image?: ImageSourcePropType | ImageSourcePropType[]; // legacy
  images?: ImageSourcePropType[]; // new
  addressText?: string;
  promotionToneKey?: 'active' | 'caution' | 'neutral';
};
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm --dir satib test -- screens/HomeSubcategories/domain/homeAdsMapper.test.ts -t "returns images/addressText/promotionToneKey"`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add satib/screens/HomeSubcategories/Home.types.ts satib/screens/HomeSubcategories/domain/homeAdsMapper.test.ts
git commit -m "feat(home-subcategories): extend home section item display contract"
```

---

### Task 2: HomeSubcategories Mapper Migration to listingDisplay

**Files:**
- Modify: `satib/screens/HomeSubcategories/domain/homeAdsMapper.ts`
- Test: `satib/screens/HomeSubcategories/domain/homeAdsMapper.test.ts`

- [ ] **Step 1: Write failing tests for listingDisplay parity**

```ts
it('builds fixed/negotiable/free/exchange prices via listingDisplay factory', () => {
  const fixed = mapAdToHomeItem(dtoFixed, 0, copy);
  const free = mapAdToHomeItem(dtoFree, 0, copy);
  expect(fixed.priceKind).toBe('fixed');
  expect(fixed.priceText).toMatch(/сум|UZS/i);
  expect(free.priceKind).toBe('free');
  expect(free.priceText).toBe(copy.freePriceLabel);
});

it('builds addressText with factory fallback order', () => {
  const item = mapAdToHomeItem(dtoAddressFallback, 0, copy);
  expect(item.addressText).toBe('Ташкент, Юнусабад');
});

it('keeps first image in legacy image and full list in images', () => {
  const item = mapAdToHomeItem(dtoManyPhotos, 0, copy);
  expect(item.images).toHaveLength(3);
  expect(item.image).toEqual(item.images?.[0]);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test -- screens/HomeSubcategories/domain/homeAdsMapper.test.ts`  
Expected: FAIL on old `resolveListingPriceHintFromListDto` behavior / missing images list.

- [ ] **Step 3: Write minimal implementation (factory-based mapper)**

```ts
import {
  buildListingAddressDisplay,
  buildListingPriceDisplay,
  buildListingPromotionTone,
} from '@/domain/listingDisplay';

const price = buildListingPriceDisplay({
  mode: priceMode,
  amount: ad.price ?? undefined,
  currency: ad.currency ?? undefined,
  paidStatusCodes: promotionCodesNormalized,
});

const address = buildListingAddressDisplay({
  addressRaw: ad.addressRaw,
  address: ad.address,
  city: ad.city_name,
  region: ad.region_name ?? ad.region,
});

const tone = buildListingPromotionTone({
  promotedNow: ad.status === 'ADVERTISED',
  paidStatusCodes: promotionCodesNormalized,
});

const images = resolveAdImages(ad); // from photos[] + previewUrl

return {
  // existing fields...
  priceKind: price.kind === 'missing' ? undefined : price.kind,
  priceText: price.kind === 'missing' ? undefined : price.text,
  addressText: address.text,
  promotionToneKey: tone.toneKey,
  images,
  image: images[0],
  subtitle: address.text, // shim
};
```

- [ ] **Step 4: Run tests to verify pass**

Run: `pnpm --dir satib test -- screens/HomeSubcategories/domain/homeAdsMapper.test.ts`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add satib/screens/HomeSubcategories/domain/homeAdsMapper.ts satib/screens/HomeSubcategories/domain/homeAdsMapper.test.ts
git commit -m "refactor(home-subcategories): use listing display factories in ads mapper"
```

---

### Task 3: Favorites DTO Mapper Unification

**Files:**
- Modify: `satib/screens/Favorites/domain/mapFavoriteAdDtoToCard.ts`
- Test: `satib/screens/Favorites/domain/mapFavoriteAdDtoToCard.test.ts`

- [ ] **Step 1: Write failing tests for factory parity**

```ts
it('maps dto price via listingDisplay factory and preserves price kind', () => {
  const vm = mapFavoriteAdDtoToCard({ dto: dtoNegotiable, fallbackTitle: 'Untitled' });
  expect(vm.priceKind).toBe('negotiable');
  expect(vm.priceText).toBe('Договорная');
});

it('maps addressText and subtitle from listing address display', () => {
  const vm = mapFavoriteAdDtoToCard({ dto: dtoNoAddressRaw, fallbackTitle: 'Untitled' });
  expect(vm.addressText).toBe('Ташкент, Чиланзар');
  expect(vm.subtitle).toBe(vm.addressText);
});

it('maps images list and first image uri fallback', () => {
  const vm = mapFavoriteAdDtoToCard({ dto: dtoPhotosOnly, fallbackTitle: 'Untitled' });
  expect(vm.images).toHaveLength(2);
  expect(vm.imageUri).toContain('http');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test -- screens/Favorites/domain/mapFavoriteAdDtoToCard.test.ts`  
Expected: FAIL on missing `images` / `addressText` and old local display logic.

- [ ] **Step 3: Write minimal implementation**

```ts
import {
  buildListingAddressDisplay,
  buildListingPriceDisplay,
  buildListingPromotionTone,
} from '@/domain/listingDisplay';

const price = buildListingPriceDisplay({
  mode: derivedMode,
  amount: typeof dto.price === 'number' ? dto.price : undefined,
  currency: dto.currency ?? undefined,
  paidStatusCodes: promotionCodesNormalized,
});

const address = buildListingAddressDisplay({
  addressRaw: dto.addressRaw,
  address: dto.address,
  city: dto.city_name,
  region: dto.region_name ?? dto.region,
});

return {
  // existing
  priceKind: price.kind === 'missing' ? 'fixed' : price.kind,
  priceText: price.kind === 'missing' ? '' : price.text,
  subtitle: address.text,
  addressText: address.text,
  promotionToneKey: tone.toneKey,
  images,
  imageUri: firstImageUri,
};
```

- [ ] **Step 4: Run tests**

Run: `pnpm --dir satib test -- screens/Favorites/domain/mapFavoriteAdDtoToCard.test.ts`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add satib/screens/Favorites/domain/mapFavoriteAdDtoToCard.ts satib/screens/Favorites/domain/mapFavoriteAdDtoToCard.test.ts
git commit -m "refactor(favorites): align dto mapping with listing display factories"
```

---

### Task 4: Favorites Local Mapping (`Paymos`) Unification

**Files:**
- Modify: `satib/screens/Favorites/domain/favoritesMapping.ts`
- Test: `satib/screens/Favorites/domain/mapFavoriteAdDtoToCard.test.ts` (or dedicated `favoritesMapping.test.ts`)

- [ ] **Step 1: Write failing tests**

```ts
it('maps local paymos item price/address using listingDisplay rules', () => {
  const vm = mapPaymosToFavorite({ item, isLiked: true, defaultImageUri: 'x', fallbackTitle: 'T' });
  expect(vm.priceKind).toBeDefined();
  expect(typeof vm.priceText).toBe('string');
  expect(vm.addressText).toBeDefined();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test -- screens/Favorites/domain`  
Expected: FAIL due to old local pricing/address logic.

- [ ] **Step 3: Write minimal implementation**

```ts
// remove formatDisplayPrice/getPriceText local branches
// reuse buildListingPriceDisplay + buildListingAddressDisplay
// keep existing fallback behavior for missing data
```

- [ ] **Step 4: Run tests**

Run: `pnpm --dir satib test -- screens/Favorites/domain`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add satib/screens/Favorites/domain/favoritesMapping.ts
git commit -m "refactor(favorites): unify local favorite mapping with listing display factories"
```

---

### Task 5: Favorites VM + WrapperFlatList Shim

**Files:**
- Modify: `satib/screens/Favorites/Favorites.types.ts`
- Modify: `satib/screens/Favorites/components/WrapperFlatList.tsx`
- Test: `satib/screens/Favorites/components/WrapperFlatList.test.tsx`

- [ ] **Step 1: Write failing test**

```ts
it('forwards images/address/tone fields into HomeSectionItem shim', () => {
  render(<WrapperFlatList vm={vmWithRichFavoriteItem} ... />);
  expect(mockHomeOfferCardGrid).toHaveBeenCalledWith(
    expect.objectContaining({
      item: expect.objectContaining({
        images: expect.any(Array),
        subtitle: 'Ташкент, Юнусабад',
      }),
    }),
    expect.anything()
  );
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir satib test -- screens/Favorites/components/WrapperFlatList.test.tsx`  
Expected: FAIL with missing forwarded fields.

- [ ] **Step 3: Implement minimal shim**

```ts
function mapFavoriteToHomeItem(item: FavoriteCardVM): HomeSectionItem {
  return {
    id: item.id,
    title: item.title,
    subtitle: item.addressText ?? item.subtitle,
    priceText: item.priceText,
    priceKind: item.priceKind ?? 'fixed',
    image: item.images?.[0] ?? (item.imageUri ? { uri: item.imageUri } : undefined),
    images: item.images,
    badge: item.badge,
    promotionCodes: item.promotionCodes ?? [],
    addressText: item.addressText,
    promotionToneKey: item.promotionToneKey,
  };
}
```

- [ ] **Step 4: Run tests**

Run: `pnpm --dir satib test -- screens/Favorites/components/WrapperFlatList.test.tsx`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add satib/screens/Favorites/Favorites.types.ts satib/screens/Favorites/components/WrapperFlatList.tsx satib/screens/Favorites/components/WrapperFlatList.test.tsx
git commit -m "feat(favorites): add display vm fields and shim them to home offer card"
```

---

### Task 6: Cross-Screen Regression Suite

**Files:**
- Test: `satib/screens/HomeSubcategories/__tests__/Home.connected.test.tsx`
- Test: `satib/screens/Favorites/Favorites.integration.test.tsx`
- Optional test update: `satib/screens/Home/domain/homeAdsMapper.test.ts`

- [ ] **Step 1: Add failing regression tests**

```ts
it('HomeSubcategories preserves card rendering with new display fields', async () => {
  // render connected and assert no crash + expected card values
});

it('Favorites grid still opens details and toggles like after mapper unification', async () => {
  // interaction assertions
});
```

- [ ] **Step 2: Run test to verify failures**

Run: `pnpm --dir satib test -- screens/HomeSubcategories/__tests__/Home.connected.test.tsx screens/Favorites/Favorites.integration.test.tsx`  
Expected: FAIL before final glue fixes.

- [ ] **Step 3: Apply minimal compatibility fixes**

```ts
// only if needed:
// - adjust fixtures
// - align optional fields in tests
// - keep old testID contracts unchanged
```

- [ ] **Step 4: Run full targeted suite**

Run:
`pnpm --dir satib test -- screens/HomeSubcategories/domain/homeAdsMapper.test.ts screens/HomeSubcategories/__tests__/Home.connected.test.tsx screens/Favorites/domain/mapFavoriteAdDtoToCard.test.ts screens/Favorites/components/WrapperFlatList.test.tsx screens/Favorites/Favorites.integration.test.tsx`

Expected: all PASS.

- [ ] **Step 5: Commit**

```bash
git add satib/screens/HomeSubcategories satib/screens/Favorites
git commit -m "test(listings): add rollout regression coverage for home subcategories and favorites"
```

---

### Task 7: Documentation Sync

**Files:**
- Modify: `docs/superpowers/plans/2026-04-14-global-listing-display-factories-rollout-notes.md`
- Modify: `memory-bank/tasks.md` (mark execution status)

- [ ] **Step 1: Add rollout notes entry**

```md
## Wave 2
- HomeSubcategories migrated to listingDisplay factories.
- Favorites migrated to listingDisplay factories.
- Added display VM fields: images/addressText/promotionToneKey with legacy shims.
```

- [ ] **Step 2: Verify docs-only diff**

Run: `git diff -- docs/superpowers/plans/2026-04-14-global-listing-display-factories-rollout-notes.md memory-bank/tasks.md`  
Expected: docs changes only.

- [ ] **Step 3: Commit**

```bash
git add docs/superpowers/plans/2026-04-14-global-listing-display-factories-rollout-notes.md memory-bank/tasks.md
git commit -m "docs(listing-display): record wave2 rollout for home subcategories and favorites"
```

---

## Rollout Update (Task 6)

- Hidden block defaults aligned with visibility policy: `featured`, `accordion`, `reels`, `promoSlot` are off by default.
- Parity scope is unchanged in this rollout: category even/odd distribution remains an independent helper-level behavior across `Home`, `HomeSubcategories`, and `Favorites`.

## Self-Review

- **Spec coverage:** Покрыты все запрошенные поля: `tone`, `price`, `address`, `images list`; применено к `HomeSubcategories` и `Favorites`, с учетом already-migrated `Home`.
- **Placeholder scan:** Нет `TODO/TBD`; каждый шаг содержит конкретные файлы, команды и ожидаемый результат.
- **Type consistency:** Используются согласованные поля `images`, `addressText`, `promotionToneKey`, сохранены `image/subtitle/priceText` как shim.

