# Help Screen Support Entry Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a dedicated `Помощь` screen opened from `Мои сообщения` support card, with two active CTA buttons that currently route to placeholder destinations.

**Architecture:** Keep `Help` inside the existing chat stack for clean back-navigation and low coupling. Use Triple Split (`index` + `connected` + `screen`) for the new screen, and keep CTA routing in one connected-layer mapper so placeholder targets can be swapped later without touching UI.

**Tech Stack:** React Native, React Navigation Native Stack, Lingui, Restyle theme, Jest + React Native Testing Library, TanStack Query (existing chats flow context).

---

## File Structure / Responsibilities

- Modify: `satib/navigation/types.ts` - add `Help` route type in `ChatStackParamList`.
- Modify: `satib/constants/ROUTER.tsx` - add `APP_ROUTER.Help` key.
- Modify: `satib/navigation/AppNavigator.tsx` - register `Help` in `ChatRouteStack`.
- Create: `satib/screens/Help/index.ts` - screen export.
- Create: `satib/screens/Help/Help.connected.tsx` - copy, handlers, route mapping to placeholders.
- Create: `satib/screens/Help/Help.screen.tsx` - stateless UI.
- Modify: `satib/screens/Chats/Chats.types.ts` - add `onPressSupport`.
- Modify: `satib/screens/Chats/hooks/useChatsController.ts` - implement navigation to `Help`.
- Modify: `satib/screens/Chats/Chats.screen.tsx` - pass support-card press handler.
- Modify: `satib/screens/Chats/components/ChatSupportCard.tsx` - make card pressable.
- Modify: `satib/screens/Chats/__tests__/Chats.connected.test.tsx` - verify support navigation.
- Create: `satib/screens/Help/__tests__/Help.connected.test.tsx` - verify both CTA routes to placeholder.

---

### Task 1: Add navigation contracts for `Help` screen

**Files:**
- Modify: `satib/navigation/types.ts`
- Modify: `satib/constants/ROUTER.tsx`
- Modify: `satib/navigation/AppNavigator.tsx`
- Test: `satib/navigation/RootNavigator.bottomTabs.test.tsx` (smoke run, no edits expected)

- [ ] **Step 1: Write failing type-level usage test by referencing `APP_ROUTER.Help` in navigator registration**

```tsx
// satib/navigation/AppNavigator.tsx
const SafeHelpScreen = makeSafeScreen(HelpScreen, APP_ROUTER.Help);
// ... later inside ChatRouteStack
<ChatStack.Screen name={APP_ROUTER.Help} component={SafeHelpScreen} options={options} />
```

Expected right now: TypeScript compile error (`Property 'Help' does not exist`).

- [ ] **Step 2: Run type check to confirm failure**

Run: `pnpm --dir satib tsc --noEmit`

Expected: FAIL with missing `APP_ROUTER.Help` and/or chat stack route typing error.

- [ ] **Step 3: Add minimal route contracts**

```ts
// satib/navigation/types.ts
export type ChatStackParamList = {
  Chats: undefined;
  ChatDialog: { chatId: string; title: string; listingId?: string; blockedByMe?: boolean };
  Help: undefined;
};
```

```ts
// satib/constants/ROUTER.tsx
type AppRouterMap = {
  [K in keyof AppStackParamList]: K;
} & {
  ChatDialog: 'ChatDialog';
  Help: 'Help';
  // ...
};

export const APP_ROUTER = {
  // ...
  Help: 'Help',
} as const satisfies AppRouterMap;
```

- [ ] **Step 4: Register `Help` screen in chat stack**

```tsx
// satib/navigation/AppNavigator.tsx
import { HelpScreen } from '@/screens/Help';
// ...
const SafeHelpScreen = makeSafeScreen(HelpScreen, APP_ROUTER.Help);
// ...
<ChatStack.Screen name={APP_ROUTER.Help} component={SafeHelpScreen} options={options} />
```

- [ ] **Step 5: Run type check and a navigation smoke test**

Run:
- `pnpm --dir satib tsc --noEmit`
- `pnpm --dir satib test -- satib/navigation/RootNavigator.bottomTabs.test.tsx --runInBand`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add satib/navigation/types.ts satib/constants/ROUTER.tsx satib/navigation/AppNavigator.tsx
git commit -m "feat(chats): add Help route to chat navigation stack"
```

---

### Task 2: Implement new `Help` screen (Triple Split) with approved UI

**Files:**
- Create: `satib/screens/Help/index.ts`
- Create: `satib/screens/Help/Help.connected.tsx`
- Create: `satib/screens/Help/Help.screen.tsx`
- Test: `satib/screens/Help/__tests__/Help.connected.test.tsx`

- [ ] **Step 1: Write failing test for Help CTA navigation mapping**

```tsx
// satib/screens/Help/__tests__/Help.connected.test.tsx
it('routes both CTAs to placeholder targets', async () => {
  const { getByTestId } = renderWithProviders(<HelpScreen />);
  fireEvent.press(getByTestId('help-support-button'));
  expect(mockParentNavigate).toHaveBeenCalledWith(APP_ROUTER.Menu, {
    screen: APP_ROUTER.Placeholder,
    params: { feature: 'support', title: 'Служба поддержки' },
  });

  fireEvent.press(getByTestId('help-faq-button'));
  expect(mockParentNavigate).toHaveBeenCalledWith(APP_ROUTER.Menu, {
    screen: APP_ROUTER.Placeholder,
    params: { feature: 'help', title: 'Вопрос-ответ' },
  });
});
```

- [ ] **Step 2: Run test to verify failure**

Run: `pnpm --dir satib test -- satib/screens/Help/__tests__/Help.connected.test.tsx --runInBand`

Expected: FAIL (`Cannot find module '@/screens/Help'`).

- [ ] **Step 3: Add `Help.screen.tsx` as stateless view**

```tsx
// satib/screens/Help/Help.screen.tsx
export function HelpView(props: HelpViewProps) {
  return (
    <View style={styles.screen}>
      <AppHeader variant='light' title={props.title} canGoBack onPressBack={props.onPressBack} />
      <View style={styles.card} testID='help-card'>
        <Image source={props.iconSource} style={styles.icon} resizeMode='contain' />
        <Typography variant='body' weight='semibold' style={styles.heading}>
          {props.heading}
        </Typography>
        <Typography variant='caption' weight='regular' style={styles.description}>
          {props.description}
        </Typography>
        <Pressable testID='help-support-button' onPress={props.onPressSupport}>
          <Typography variant='body' weight='regular'>{props.supportCta}</Typography>
        </Pressable>
        <Pressable testID='help-faq-button' onPress={props.onPressFaq}>
          <Typography variant='body' weight='regular'>{props.faqCta}</Typography>
        </Pressable>
      </View>
    </View>
  );
}
```

- [ ] **Step 4: Add `Help.connected.tsx` with copy + route mapper**

```tsx
// satib/screens/Help/Help.connected.tsx
const helpPlaceholderTargets = {
  support: { feature: 'support' as const, title: i18n._(t`Служба поддержки`) },
  faq: { feature: 'help' as const, title: i18n._(t`Вопрос-ответ`) },
};

const openPlaceholder = (target: typeof helpPlaceholderTargets.support) => {
  navigation.getParent()?.navigate(APP_ROUTER.Menu, {
    screen: APP_ROUTER.Placeholder,
    params: target,
  });
};
```

- [ ] **Step 5: Export screen entrypoint**

```ts
// satib/screens/Help/index.ts
export { HelpScreen } from './Help.connected';
```

- [ ] **Step 6: Run Help test and update snapshot expectations if needed**

Run: `pnpm --dir satib test -- satib/screens/Help/__tests__/Help.connected.test.tsx --runInBand`

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add satib/screens/Help
git commit -m "feat(help): add Help screen with placeholder CTA routing"
```

---

### Task 3: Wire `Чат-поддержка` card tap to open `Help`

**Files:**
- Modify: `satib/screens/Chats/Chats.types.ts`
- Modify: `satib/screens/Chats/hooks/useChatsController.ts`
- Modify: `satib/screens/Chats/Chats.screen.tsx`
- Modify: `satib/screens/Chats/components/ChatSupportCard.tsx`
- Test: `satib/screens/Chats/__tests__/Chats.connected.test.tsx`

- [ ] **Step 1: Write failing test for support-card navigation**

```tsx
// satib/screens/Chats/__tests__/Chats.connected.test.tsx
it('navigates to Help when support card pressed', async () => {
  await waitFor(() => expect(capturedProps?.onPressSupport).toBeTruthy());
  capturedProps.onPressSupport();
  expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Help);
});
```

- [ ] **Step 2: Run chats test to verify failure**

Run: `pnpm --dir satib test -- satib/screens/Chats/__tests__/Chats.connected.test.tsx --runInBand`

Expected: FAIL (`onPressSupport` is undefined).

- [ ] **Step 3: Add new callback contract to chats view types**

```ts
// satib/screens/Chats/Chats.types.ts
export type ChatsViewProps = {
  // ...
  onPressSupport: () => void;
};
```

- [ ] **Step 4: Implement navigation handler in controller**

```ts
// satib/screens/Chats/hooks/useChatsController.ts
const onPressSupport = useCallback(() => {
  navigation.navigate(APP_ROUTER.Help);
}, [navigation]);

// include in viewProps
onPressSupport,
```

- [ ] **Step 5: Pass handler through view and make support card pressable**

```tsx
// satib/screens/Chats/Chats.screen.tsx
<ChatSupportCard title={supportTitle} subtitle={supportSubtitle} onPress={onPressSupport} />
```

```tsx
// satib/screens/Chats/components/ChatSupportCard.tsx
type ChatSupportCardProps = {
  title: string;
  subtitle: string;
  onPress: () => void;
};

<Pressable onPress={onPress} testID='chats-support-card' accessibilityRole='button'>
  <LinearGradient /* ... */>
    {/* existing card body */}
  </LinearGradient>
</Pressable>
```

- [ ] **Step 6: Run updated chats test**

Run: `pnpm --dir satib test -- satib/screens/Chats/__tests__/Chats.connected.test.tsx --runInBand`

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add satib/screens/Chats/Chats.types.ts satib/screens/Chats/hooks/useChatsController.ts satib/screens/Chats/Chats.screen.tsx satib/screens/Chats/components/ChatSupportCard.tsx satib/screens/Chats/__tests__/Chats.connected.test.tsx
git commit -m "feat(chats): open Help screen from support card"
```

---

### Task 4: Integration verification and localization sanity

**Files:**
- Modify (if missing localized strings extracted manually): `satib/locales/ru.json`, `satib/locales/en.json`, `satib/locales/uz.json`, `satib/locales/tg.json`, `satib/locales/kk.json`
- Test: `satib/screens/Help/__tests__/Help.connected.test.tsx`, `satib/screens/Chats/__tests__/Chats.connected.test.tsx`

- [ ] **Step 1: Add/verify Lingui macro strings used by Help connected layer**

```ts
// Help.connected.tsx excerpt
title: i18n._(t`Помощь`),
heading: i18n._(t`Не нашли ответ?`),
supportCta: i18n._(t`Служба поддержки`),
faqCta: i18n._(t`Вопрос-ответ`),
```

- [ ] **Step 2: Run targeted tests together**

Run:
`pnpm --dir satib test -- satib/screens/Help/__tests__/Help.connected.test.tsx satib/screens/Chats/__tests__/Chats.connected.test.tsx --runInBand`

Expected: PASS.

- [ ] **Step 3: Run lint diagnostics for changed files**

Run: `pnpm --dir satib eslint satib/screens/Help satib/screens/Chats satib/navigation/AppNavigator.tsx satib/navigation/types.ts satib/constants/ROUTER.tsx`

Expected: PASS (or only pre-existing warnings).

- [ ] **Step 4: Final verification run**

Run: `pnpm --dir satib test -- --runInBand`

Expected: PASS (or no regressions in touched area if full suite is long; document any unrelated failures).

- [ ] **Step 5: Commit**

```bash
git add satib/screens/Help satib/screens/Chats satib/navigation/types.ts satib/navigation/AppNavigator.tsx satib/constants/ROUTER.tsx satib/locales
git commit -m "test(help): verify support entry flow and placeholder CTA routing"
```

---

## Self-Review Checklist (Applied)

- Spec coverage: all approved requirements mapped to Tasks 1-4 (new Help screen, entry from chats card, two active CTA buttons to placeholders, tests, easy future route swap via mapper).
- Placeholder scan: no TBD/TODO placeholders in implementation steps.
- Type consistency: route key `Help` is consistently introduced across router map, chat stack params, and navigator registration.
