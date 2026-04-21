# Create Listing Map, Validation, Price, Toolbar & Lingui — Phased Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship spec [2026-04-22-create-listing-map-toolbar-i18n-phased-design.md](../specs/2026-04-22-create-listing-map-toolbar-i18n-phased-design.md) in three mergeable phases: (1) map + form validation, (2) price/attributes semantics, (3) toolbar/WebView/phone/Lingui polish.

**Architecture:** Reuse existing listing-wizard constants and `features/listing-wizard` validators; adjust `useListingWizardStep1` geocode→search UX; extend price VM/payload only where API/category schema requires an explicit «цена от» characteristic; fix toolbar colors via theme tokens (`mainColor.text`) or replace low-contrast `tintColor`/`stroke` on Android-affected screens; Lingui via `pnpm --dir satib exec lingui extract|compile` against `satib/lingui.config.js`.

**Tech stack:** React Native (Expo), Lingui macro, `@shopify/restyle`, `react-native-webview`, Jest, OSM geocode chain in `satib/core/location-kit`.

**Spec reference:** `docs/superpowers/specs/2026-04-22-create-listing-map-toolbar-i18n-phased-design.md`

---

## File map (ownership)

| Area | Primary files |
|------|----------------|
| Title/description limits | `satib/features/listing-wizard/constants.ts`, `satib/features/listing-wizard/domain/step0-validation/isListingWizardStep0Valid.ts`, `satib/features/listing-wizard/domain/step4-validation/isListingWizardStep4Valid.ts` |
| Copy / Lingui | `satib/screens/CreateListing/hooks/useCreateListingCustomText.ts`, `satib/locales/*` |
| Map search + reverse geocode | `satib/screens/CreateListing/hooks/useListingWizardStep1.ts`, `satib/core/location-kit/resolve/reverseGeocodeChain.ts`, `satib/core/location-kit/format/formatCoordinateFallback.ts` |
| Title hint UI | `satib/screens/CreateListing/components/CatalogSelectWizardView/connected.tsx` |
| Description hint UI | `satib/screens/CreateListing/components/DescriptionWizard/screen.tsx`, fixtures under same folder |
| Price preview & payload | `satib/screens/CreateListing/domain/draftToPreviewDetailsVm.ts`, `satib/screens/CreateListing/domain/build-create-payload/buildCreateListingPayload.ts`, wizard options in `features/listing-wizard` |
| Phone flag/+7 | `satib/components/Molecules/PhoneField/PhoneField.tsx` |
| WebView payment | `satib/components/Modal/PaymentRedirectWebViewModal/PaymentRedirectWebViewModal.tsx` |
| Home search icons | `satib/screens/HomeSearch/HomeSearch.screen.tsx` (inline SVG `sortSvg` / `filterSvg`) |
| My ads toolbar | `satib/screens/advertisement-screen/components/AdvertisementScreenFilterBar/AdvertisementScreenFilterBar.tsx`, `satib/screens/advertisement-screen/Advertisement.screen.tsx` |
| Wallet / payments entry | `satib/screens/MyWallet/MyWallet.connected.tsx` (already uses `PaymentRedirectWebViewModal`) |
| Lingui catalogs | `satib/locales/{locale}.po` or json per `lingui.config.js` output |

---

## Phase 1 — Map and form

### Task 1.1: Align title minimum length to 5 (constant + tests)

**Files:**
- Modify: `satib/features/listing-wizard/constants.ts` (`LISTING_WIZARD_TITLE_MIN_LEN`)
- Modify: `satib/screens/CreateListing/__tests__/CatalogSelectWizardView.step.test.tsx` (replace hardcoded «Минимум 16 символов» / expectations with values derived from constant)
- Modify: `satib/screens/CreateListing/__fixtures__/CatalogSelectWizardView.step.fixture.tsx` (`titleMinLengthHint` aligned with `useCreateListingCustomText`: «Минимум 5 символов»)
- Modify: any test that mocked `LISTING_WIZARD_TITLE_MIN_LEN: 2` — `satib/screens/CreateListing/__tests__/useCreateListingWizardConnector.test.tsx`

- [ ] **Step 1:** Set constant to 5.

```ts
// satib/features/listing-wizard/constants.ts
export const LISTING_WIZARD_TITLE_MIN_LEN = 5;
```

- [ ] **Step 2:** Update `CatalogSelectWizardView.step.test.tsx` so the min-length hint test uses `LISTING_WIZARD_TITLE_MIN_LEN` and the same hint string as production (`copy.titleMinLengthHint` from fixture or `Минимум 5 символов`).

- [ ] **Step 3:** Run Jest for the touched tests.

```bash
pnpm --dir satib test --watchman=false screens/CreateListing/__tests__/CatalogSelectWizardView.step.test.tsx screens/CreateListing/__tests__/useCreateListingWizardConnector.test.tsx
```

Expected: all PASS.

- [ ] **Step 4:** Commit.

```bash
git add satib/features/listing-wizard/constants.ts satib/screens/CreateListing/__tests__/CatalogSelectWizardView.step.test.tsx satib/screens/CreateListing/__fixtures__/CatalogSelectWizardView.step.fixture.tsx satib/screens/CreateListing/__tests__/useCreateListingWizardConnector.test.tsx
git commit -m "fix(create-listing): align title min length to 5 with validation"
```

---

### Task 1.2: Description copy — «20» → «5» in Lingui strings and toasts

**Files:**
- Modify: `satib/screens/CreateListing/hooks/useCreateListingCustomText.ts` (search for `` t`Введите не менее 20 символов` `` and replace with `` t`Введите не менее 5 символов` `` for both `enterMinDescriptionLen` and `minLengthHint` blocks tied to description min length)
- Modify: `satib/screens/CreateListing/components/DescriptionWizard/step.fixture.tsx` (`minLengthHint`, `minLen={5}` to match `LISTING_WIZARD_DESCRIPTION_MIN_LEN`)
- Modify: `satib/screens/CreateListing/hooks/createListingToasts.ts` if it assumes 20 in comments only

- [ ] **Step 1:** Edit strings in `useCreateListingCustomText.ts` so Russian source strings say **5**, not 20, for description hints (keep single source of truth: constant `LISTING_WIZARD_DESCRIPTION_MIN_LEN` is already 5).

- [ ] **Step 2:** Align `DescriptionWizard/step.fixture.tsx` to `minLen={5}` and matching hint text.

- [ ] **Step 3:** Run tests touching description wizard.

```bash
pnpm --dir satib test --watchman=false screens/CreateListing/__tests__/DescriptionWizard.connected.test.tsx screens/CreateListing/hooks/__tests__/useCreateListingCtaHandlers.test.tsx
```

- [ ] **Step 4:** Commit.

```bash
git commit -am "fix(create-listing): description min hint copy matches 5 chars"
```

---

### Task 1.3: Reverse geocode fallback — do not pollute search field with coordinate string

**Files:**
- Modify: `satib/screens/CreateListing/hooks/useListingWizardStep1.ts` (`applyReverseGeocode` branch when `parts.coordinateOnly`)

**Behavior:** When `resolveAddressFromLatLng` returns `coordinateOnly: true`, keep draft `addressLabel` consistent with product copy but **avoid** setting the search `query` to `formatCoordinateFallbackLabel` output (user sees raw decimals). Prefer: leave previous non-empty query, or set to short label «Точка» / localized placeholder from step1 copy (add key in `useCreateListingCustomText` if needed), and ensure existing `onReverseGeocodeCoordinateFallback` still opens the limit/error modal when wired.

- [ ] **Step 1:** In `applyReverseGeocode`, after `dispatch` with `parts.label`, replace `setQuery(parts.label)` with logic:

```ts
// Pseudocode — implement with real copy source
if (parts.coordinateOnly) {
  setQuery((q) => (q.trim().length > 0 ? q : fallbackSearchPlaceholder));
} else {
  setQuery(parts.label);
}
```

Use a dedicated i18n string for `fallbackSearchPlaceholder` (e.g. «Адрес уточняется») added next to other step1 strings in `useCreateListingCustomText.ts`, or reuse `searchPlaceholder` from the same hook.

- [ ] **Step 2:** Add/extend unit test in `satib/screens/CreateListing/__tests__/useListingWizardStep1.test.tsx`: mock `resolveAddressFromLatLng` to return `{ label: 'Точка: 1.000000, 2.000000', coordinateOnly: true }` and assert `searchQuery` does not equal the coordinate string.

- [ ] **Step 3:**

```bash
pnpm --dir satib test --watchman=false screens/CreateListing/__tests__/useListingWizardStep1.test.tsx
```

- [ ] **Step 4:** Commit.

```bash
git commit -am "fix(create-listing): avoid coordinate string as map search query on geocode fallback"
```

---

### Task 1.4: Manual address modal — ensure error path matches OSM failure (smoke)

**Files:**
- Review: `satib/screens/CreateListing/hooks/useListingWizardStep1.ts` (`submitManualAddressToMap`)
- Modify only if UX still shows contradictory state when `fetchOsmForwardGeocodeFirst` throws vs empty

- [ ] **Step 1:** Manually trace: empty label → `empty_query`; no hit → `not_found`; network error → same as `not_found` today — if product requires distinct toast, add single string in `useCreateListingCustomText` and map `submitError` key; otherwise document «no change».

- [ ] **Step 2:** Add Jest case for `not_found` after forward geocode miss (mock `fetchOsmForwardGeocodeFirst`).

- [ ] **Step 3:** Commit if code changed.

---

## Phase 2 — Price and attributes

### Task 2.1: Preview VM — «договорная» when price amount is 0 in price mode without extras

**Files:**
- Modify: `satib/screens/CreateListing/domain/draftToPreviewDetailsVm.ts` (`buildPriceText`)
- Modify: `satib/screens/CreateListing/__tests__/domain.draftToPreviewDetailsVm.test.ts`

**Rule (from spec):** If user is in **price** mode, `negotiable` is false, `exchangePossible` is false, and parsed amount is **0** or empty → show **negotiable** label (same as `negotiableLabel`), not «Бесплатно», unless explicit **free** tab mode is selected in draft (track `draft` mode if stored separately — inspect `ListingWizardDraft` for price vs free tab).

Inspect `features/listing-wizard` for how `mode` / `options` encode the selected tab; adjust `buildPriceText` only after confirming draft shape (grep `priceMode` / `options` on draft).

- [ ] **Step 1:** Read `ListingWizardDraft` type in `satib/features/listing-wizard` and `buildCreateListingStepProps` price mode dispatchers to know how «free/exchange/price» is represented.

- [ ] **Step 2:** Implement `buildPriceText` branch: e.g. when in price tab with numeric 0 → `negotiableLabel`.

- [ ] **Step 3:** Extend `domain.draftToPreviewDetailsVm.test.ts` with cases: price tab + amount `0` → negotiable string; price tab + amount `100` → formatted price.

- [ ] **Step 4:**

```bash
pnpm --dir satib test --watchman=false screens/CreateListing/__tests__/domain.draftToPreviewDetailsVm.test.ts
```

- [ ] **Step 5:** Commit.

---

### Task 2.2: «Цена от» as characteristic when price &gt; 0

**Files:**
- Modify: `satib/screens/CreateListing/domain/build-create-payload/buildCreateListingPayload.ts` OR assembler that merges `draft.characteristics`
- Reference: category attributes API — locate code that sets price-related attrs (grep `characteristics` and `price` under `satib/screens/CreateListing/domain`)

- [ ] **Step 1:** Identify backend/API contract for «цена от» (attribute code from Swagger or `CategoryAttrDto` samples). If the API expects a boolean or string in `characteristics`, set it when `parsePriceAmount(draft.priceAmount) > 0` and clear when reverting to zero.

- [ ] **Step 2:** Merge attribute in payload builder so publish sends correct shape; add unit test in existing domain test file for payload.

- [ ] **Step 3:** Commit.

---

## Phase 3 — UI, WebView, Lingui

### Task 3.1: PhoneField — shift flag and +7 up by ~2px

**Files:**
- Modify: `satib/components/Molecules/PhoneField/PhoneField.tsx` (`styles.dialCode`, `styles.countryButton`)

- [ ] **Step 1:** Reduce `paddingTop` on `dialCode` from `ms(5)` to `ms(3)` **or** add `marginTop: -vs(2)` on the `Pressable` `countryButton` — pick one approach and keep visual alignment on iOS + Android.

- [ ] **Step 2:** Snapshot/manual: open Cosmos fixture `satib/components/Molecules/PhoneField/PhoneField.fixture.tsx` if available.

- [ ] **Step 3:** Commit.

```bash
git commit -am "style(phone-field): align dial code and flag vertically"
```

---

### Task 3.2: Payment WebView modal — top inset 10px

**Files:**
- Modify: `satib/components/Modal/PaymentRedirectWebViewModal/PaymentRedirectWebViewModal.tsx`

- [ ] **Step 1:** Wrap `WebView` in `View` with `paddingTop: 10` **or** set `style={[styles.webview, { marginTop: 10 }]}` — prefer padding inside modal content below header so close button stays flush.

```tsx
// Example direction
<View style={{ flex: 1, paddingTop: 10 }}>
  <WebView ... style={styles.webview} />
</View>
```

- [ ] **Step 2:** Commit.

---

### Task 3.3: HomeSearch — default dark strokes for sort/filter SVGs

**Files:**
- Modify: `satib/screens/HomeSearch/HomeSearch.screen.tsx` (`sortSvg`, `filterSvg` — replace `#45484B` / `white` strokes with `#111111` or `colorsConstants.mainColor.text` via template if strings become dynamic)

- [ ] **Step 1:** Change embedded SVG stroke colors to high-contrast dark on light background.

- [ ] **Step 2:** Run `pnpm --dir satib test --watchman=false screens/HomeSearch/__tests__/HomeSearch.connected.test.tsx` if exists.

- [ ] **Step 3:** Commit.

---

### Task 3.4: Advertisement (My ads) filter bar — icon tint

**Files:**
- Modify: `satib/screens/advertisement-screen/components/AdvertisementScreenFilterBar/AdvertisementScreenFilterBar.tsx`

- [ ] **Step 1:** Replace `iconAccent = theme.colors.advertisementListItemTitleAccent` with `colorsConstants.mainColor.text` for all `SymbolView` `tintColor` props in this file (search, sort, clear).

- [ ] **Step 2:** Verify header in `Advertisement.screen.tsx` already uses `actionGlyphTint={colorsConstants.mainColor.text}`; if icons still wrong, trace `AppHeader` implementation in `satib/wrapper/AppHeader`.

- [ ] **Step 3:** Commit.

---

### Task 3.5: Category subcategories / payments toolbar sweep

**Files:**
- Grep: `tintColor={iconAccent}`, `advertisementListItemTitleAccent`, `stroke="white"` under `satib/screens/CategoryFilters`, `satib/screens/MyWallet`, `satib/screens/Payments` (adjust paths after grep)

- [ ] **Step 1:** Run ripgrep:

```bash
rg "advertisementListItemTitleAccent|stroke=\"white\"|stroke='white'" satib/screens --glob "*.tsx"
```

- [ ] **Step 2:** For each hit on user-facing toolbars (sort, filter, magnifier), set tint/stroke to `colorsConstants.mainColor.text` or theme `mainColor.text`.

- [ ] **Step 3:** Commit per screen group or single commit with message listing screens.

---

### Task 3.6: Lingui extract, compile, fill locales

**Files:**
- Run against: `satib/lingui.config.js`
- Output: `satib/locales/*`

- [ ] **Step 1:**

```bash
cd satib && pnpm exec lingui extract && pnpm exec lingui compile
```

- [ ] **Step 2:** For each locale in `locales` (`en`, `kk`, `tg`, `uz`), fill empty/missing translations for new or changed msgids introduced in phases 1–3.

- [ ] **Step 3:** Run typecheck and tests.

```bash
pnpm --dir satib type-check
pnpm --dir satib test --watchman=false
```

- [ ] **Step 4:** Commit locale files.

---

## Self-review (spec coverage)

| Spec section | Tasks |
|--------------|--------|
| 2.1 Map / geocode search not raw coords | 1.3 |
| 2.2 Title min 5 + hint visibility | 1.1 (constant aligns with copy); hint visibility already driven by `titleTrim.length > 0 && titleTrim.length < titleMinLen` in `CatalogSelectWizardView/connected.tsx` — re-test after constant bump |
| 2.3 Description min 5 copy | 1.2 |
| 3 Price negotiable / цена от | 2.1, 2.2 |
| 4.1 Toolbar icons | 3.3–3.5 |
| 4.2 Phone field | 3.1 |
| 4.3 WebView padding | 3.2 |
| 4.4 Lingui | 3.6 |
| §5 Testing | Each task includes test command |

**Placeholder scan:** No TBD steps; Task 2.2 requires discovering attribute code from API — engineer must grep project/Swagger before coding (explicit in step).

---

## Execution handoff

Plan saved to `docs/superpowers/plans/2026-04-22-create-listing-map-toolbar-i18n-phased-implementation-plan.md`.

**Two execution options:**

1. **Subagent-Driven (recommended)** — dispatch a fresh subagent per task; review between tasks.  
2. **Inline execution** — run tasks in one session with checkpoints after each phase.

Which approach do you want?
