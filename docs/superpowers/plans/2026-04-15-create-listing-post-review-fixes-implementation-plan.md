# CreateListing Post-Review Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix critical regressions and test gaps found after CreateListing structure reordering while preserving intended publish and media UX.

**Architecture:** Implement a narrow, behavior-first patch set: (1) restore silent media-picker cancel behavior, (2) fix provider wiring in publish-hook tests after flow-provider refactor, (3) lock publish-success navigation with explicit mode-aware tests, (4) remove currency UI hardcoding by deriving tabs from copy config. Keep changes minimal and localized to CreateListing modules/tests.

**Tech Stack:** TypeScript, React Native, Jest, React Native Testing Library, existing CreateListing flow/domain providers.

---

## Scope Check

This plan targets one subsystem (`CreateListing`) and one outcome class (post-review regressions + missing coverage).  
It remains self-contained and shippable without additional cross-feature refactors.

## File Structure Lock-In

- Modify: `satib/screens/CreateListing/components/MediaDocumentsWizard/connected.tsx`
- Modify: `satib/screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx`
- Modify: `satib/screens/CreateListing/__tests__/usePublishListing.test.tsx`
- Modify: `satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts`
- Modify: `satib/screens/CreateListing/__tests__/CreateListing.integration.test.tsx`
- Modify: `satib/screens/CreateListing/components/PriceContactsWizard/screen.tsx`
- Modify: `satib/screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx`

---

### Task 1: Restore Silent Cancel for Video Pickers

**Files:**
- Modify: `satib/screens/CreateListing/components/MediaDocumentsWizard/connected.tsx`
- Test: `satib/screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx`

- [ ] **Step 1: Write failing tests for cancel flows**

```ts
it('does not show toast/log when gallery video pick is cancelled', async () => {
  mockPickVideoGallery.mockResolvedValueOnce(null);
  const { result } = renderConnectedWizard();

  await act(async () => {
    await result.current.onPickVideoGallery();
  });

  expect(mockShowErrorToast).not.toHaveBeenCalled();
  expect(mockLoggerWarn).not.toHaveBeenCalled();
});

it('does not show toast/log when camera video pick is cancelled', async () => {
  mockPickVideoCamera.mockResolvedValueOnce(null);
  const { result } = renderConnectedWizard();

  await act(async () => {
    await result.current.onPickVideoCamera();
  });

  expect(mockShowErrorToast).not.toHaveBeenCalled();
  expect(mockLoggerWarn).not.toHaveBeenCalled();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:
```bash
pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx
```

Expected: FAIL because cancel path currently triggers malformed-payload handling.

- [ ] **Step 3: Implement null-cancel early return**

```ts
const rawPicked = await pickVideoGallery();
if (rawPicked == null) {
  return;
}

const picked = sanitizePickedVideoResult(rawPicked);
if (picked == null) {
  showErrorToast(copy.videoPickMalformedMessage);
  logger.warn('media_video_pick_malformed', { source: 'gallery' });
  return;
}
```

- [ ] **Step 4: Run tests to verify pass**

Run:
```bash
pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add satib/screens/CreateListing/components/MediaDocumentsWizard/connected.tsx satib/screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx
git commit -m "fix(create-listing): keep video picker cancel silent without error toast"
```

---

### Task 2: Fix Publish Hook Test Provider Wiring

**Files:**
- Modify: `satib/screens/CreateListing/__tests__/usePublishListing.test.tsx`

- [ ] **Step 1: Write/adjust wrapper to use canonical provider composition**

```tsx
const wrapper: React.FC<PropsWithChildren> = ({ children }) => (
  <CreateListingProviders
    flowMode="create"
    sourceAdId={null}
    initialWizardState={buildWizardStateFixture()}
  >
    {children}
  </CreateListingProviders>
);
```

- [ ] **Step 2: Run suite to verify current failure**

Run:
```bash
pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/usePublishListing.test.tsx
```

Expected: FAIL before wrapper migration with `usePublishListing must be used within ListingWizardProvider`.

- [ ] **Step 3: Replace old provider usage with `CreateListingProviders`**

```ts
// before: CreateListingFlowProvider + direct assumptions
// after: single canonical root provider wrapper
renderHook(() => usePublishListing(args), { wrapper });
```

- [ ] **Step 4: Re-run publish hook tests**

Run:
```bash
pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/usePublishListing.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add satib/screens/CreateListing/__tests__/usePublishListing.test.tsx
git commit -m "test(create-listing): align usePublishListing tests with root providers"
```

---

### Task 3: Lock Publish Success Navigation by Flow Mode

**Files:**
- Modify: `satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts`
- Test: `satib/screens/CreateListing/__tests__/CreateListing.integration.test.tsx`

- [ ] **Step 1: Add failing integration tests for publish-success navigation**

```ts
it('navigates to paid promotion on create success', async () => {
  const { triggerPublishSuccess } = renderCreateListingFlow({ flowMode: 'create' });
  await triggerPublishSuccess();

  expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.PaidServicesFlow, {
    screen: PAID_SERVICES_FLOW_ROUTER.Promotion,
    params: { source: 'hub' },
  });
});

it('keeps expected behavior for edit success (mode-specific assertion)', async () => {
  const { triggerPublishSuccess } = renderCreateListingFlow({ flowMode: 'edit' });
  await triggerPublishSuccess();
  expectModeSpecificEditSuccessBehavior();
});
```

- [ ] **Step 2: Run test to verify gap/failure**

Run:
```bash
pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/CreateListing.integration.test.tsx
```

Expected: FAIL or missing assertions for mode-aware publish success behavior.

- [ ] **Step 3: Make mode-aware success branch explicit in VM hook**

```ts
if (publishVm.state.status === 'success') {
  if (flowMode === 'create') {
    navigation.navigate(APP_ROUTER.PaidServicesFlow, {
      screen: PAID_SERVICES_FLOW_ROUTER.Promotion,
      params: { source: 'hub' },
    });
  } else {
    setModerationModalVisible(true);
  }
}
```

- [ ] **Step 4: Run integration tests**

Run:
```bash
pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/CreateListing.integration.test.tsx
```

Expected: PASS with explicit mode coverage.

- [ ] **Step 5: Commit**

```bash
git add satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts satib/screens/CreateListing/__tests__/CreateListing.integration.test.tsx
git commit -m "test(create-listing): cover publish success behavior per flow mode"
```

---

### Task 4: Derive Currency Tabs from Copy Config

**Files:**
- Modify: `satib/screens/CreateListing/components/PriceContactsWizard/screen.tsx`
- Test: `satib/screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx`

- [ ] **Step 1: Add failing test for dynamic currency list source**

```ts
it('renders currency tabs from copy.currencyOptions', () => {
  const copy = {
    ...buildCopyFixture(),
    currencyOptions: { UZS: 'сум', TJS: 'сомони', USD: 'доллар' },
  };
  renderWizard({ copy });

  expect(screen.getByText('сум')).toBeTruthy();
  expect(screen.getByText('сомони')).toBeTruthy();
  expect(screen.getByText('доллар')).toBeTruthy();
});
```

- [ ] **Step 2: Run test to verify failure**

Run:
```bash
pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx
```

Expected: FAIL if UI still hardcodes currency keys.

- [ ] **Step 3: Replace hardcoded list with typed entries**

```tsx
const currencyEntries = Object.entries(copy.currencyOptions) as Array<
  [PriceContactsWizardCurrency, string]
>;

{currencyEntries.map(([code, label]) => (
  <CtaButton
    key={code}
    title={label}
    type={priceCurrency === code ? 'primary' : 'outline'}
    onPress={() => onChangePriceCurrency(code)}
  />
))}
```

- [ ] **Step 4: Run tests**

Run:
```bash
pnpm --dir satib test -- --runInBand screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add satib/screens/CreateListing/components/PriceContactsWizard/screen.tsx satib/screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx
git commit -m "refactor(create-listing): render currency tabs from i18n copy options"
```

---

### Task 5: Final Targeted Regression Gate

**Files:**
- Test-only gate across modified scope.

- [ ] **Step 1: Run full targeted CreateListing regression**

Run:
```bash
pnpm --dir satib test -- --runInBand \
screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx \
screens/CreateListing/__tests__/usePublishListing.test.tsx \
screens/CreateListing/__tests__/CreateListing.integration.test.tsx \
screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx
```

Expected: PASS.

- [ ] **Step 2: Lint edited files**

Run:
```bash
pnpm --dir satib lint -- satib/screens/CreateListing/components/MediaDocumentsWizard/connected.tsx satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts satib/screens/CreateListing/components/PriceContactsWizard/screen.tsx
```

Expected: PASS with no new lint issues.

- [ ] **Step 3: Commit final verification checkpoint**

```bash
git add satib/screens/CreateListing/components/MediaDocumentsWizard/connected.tsx satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts satib/screens/CreateListing/components/PriceContactsWizard/screen.tsx satib/screens/CreateListing/__tests__/MediaDocumentsWizard.connected.test.tsx satib/screens/CreateListing/__tests__/usePublishListing.test.tsx satib/screens/CreateListing/__tests__/CreateListing.integration.test.tsx satib/screens/CreateListing/__tests__/PriceContactsWizard.connected.test.tsx
git commit -m "test(create-listing): close post-review regressions and lock behavior"
```

---

## Plan Self-Review Checklist (completed)

- Spec coverage: includes both high findings (picker cancel regression + publish test harness break) and medium/low items (publish-mode tests + dynamic currency tabs).
- Placeholder scan: no TODO/TBD placeholders; each task includes concrete code and exact commands.
- Type consistency: provider API (`CreateListingProviders`), currency type (`PriceContactsWizardCurrency`), and publish mode checks are consistently named across tasks.
