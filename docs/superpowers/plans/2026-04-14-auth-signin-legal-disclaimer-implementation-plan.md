# Auth SignIn Legal Disclaimer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Добавить нижний юридический дисклеймер на `SignInSmsStart` для обоих табов с кликабельной ссылкой на пользовательское соглашение.

**Architecture:** Сохраняем Triple Split: данные/строки/обработчики готовятся в flow + connected, экран остается презентационным. Дисклеймер рендерится в `SignInSmsStart.screen.tsx`, а действие открытия ссылки и fallback-обработка живут вне view-логики.

**Tech Stack:** React Native, TypeScript, Lingui (`@lingui/macro`), React Native Linking API, Jest + RNTL.

---

## Scope Check

Спека покрывает один изолированный кусок (`SignInSmsStart`), без независимых подсистем. Разбивка на отдельные планы не требуется.

## File Structure (lock before tasks)

- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.types.ts`
  - Расширить `vm` и `handlers` для legal-дисклеймера.
- Modify: `satib/screens/SignInSmsStart/useSignInSmsStartFlow.ts`
  - Добавить локализованные `legalPrefixText`/`legalLinkText` в `vm`.
- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.screen.tsx`
  - Добавить bottom centered legal-блок и tappable link fragment.
- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.connected.tsx`
  - Добавить `onPressUserAgreement` с `Linking.openURL`, логом и fallback.
- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.connected.test.tsx`
  - Добавить тест вызова `Linking.openURL`.
- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.integration.test.tsx`
  - Добавить тесты рендера дисклеймера (оба таба) и интерактивности ссылки.

---

### Task 1: Расширить view model и flow (TDD first)

**Files:**
- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.types.ts`
- Modify: `satib/screens/SignInSmsStart/useSignInSmsStartFlow.ts`
- Test: `satib/screens/SignInSmsStart/SignInSmsStart.integration.test.tsx`

- [ ] **Step 1: Write failing test for legal texts in UI**

```tsx
it('renders legal disclaimer prefix and link text', () => {
  const nav = { navigate: jest.fn() };
  const { getByText } = renderWithRestyle(
    <LinguiProvider>
      <SignInSmsStartConnected navigation={nav as any} route={{ params: undefined } as any} />
    </LinguiProvider>
  );

  expect(getByText(/Авторизуюсь, вы соглашаетесь/i)).toBeTruthy();
  expect(getByText(/пользовательским соглашением/i)).toBeTruthy();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:
`pnpm --dir satib test SignInSmsStart.integration.test.tsx -t "renders legal disclaimer prefix and link text"`

Expected:
- FAIL (`Unable to find an element with text`).

- [ ] **Step 3: Extend types and flow vm minimally**

```ts
// SignInSmsStart.types.ts
export type SignInSmsStartViewModel = {
  tabLoginLabel: string;
  tabRegisterLabel: string;
  mode: 'login' | 'register';
  phoneLabel: string;
  phonePlaceholder: string;
  submitLabel: string;
  selectedCountryTitle: string;
  selectedCountryFlag: string;
  selectedDialCode: string;
  isSubmitting: boolean;
  errorMessage: string | null;
  legalPrefixText: string;
  legalLinkText: string;
};

export type SignInSmsStartHandlers = {
  onChangeMode: (value: 'login' | 'register') => void;
  onPressCountry: () => void;
  onChangePhone: (rawNationalDigits: string) => void;
  onSubmit: () => void;
  onPressUserAgreement: () => void;
};
```

```ts
// useSignInSmsStartFlow.ts inside vm useMemo
legalPrefixText: deps.i18n._(
  t`Авторизуюсь, вы соглашаетесь с политикой обработки персональных данных и`
),
legalLinkText: deps.i18n._(t`пользовательским соглашением`),
```

- [ ] **Step 4: Run test to verify vm text now appears after UI wiring**

Run:
`pnpm --dir satib test SignInSmsStart.integration.test.tsx -t "renders legal disclaimer prefix and link text"`

Expected:
- May still FAIL before Task 2 UI render wiring (acceptable at this checkpoint).

- [ ] **Step 5: Commit Task 1 changes**

```bash
git add satib/screens/SignInSmsStart/SignInSmsStart.types.ts satib/screens/SignInSmsStart/useSignInSmsStartFlow.ts satib/screens/SignInSmsStart/SignInSmsStart.integration.test.tsx
git commit -m "feat(auth): add legal disclaimer fields to sms start view model"
```

---

### Task 2: Реализовать bottom legal UI block в screen

**Files:**
- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.screen.tsx`
- Test: `satib/screens/SignInSmsStart/SignInSmsStart.integration.test.tsx`

- [ ] **Step 1: Add failing interaction test for legal link press**

```tsx
it('pressing legal link triggers user agreement handler', () => {
  const onPressUserAgreement = jest.fn();
  const vm = {
    tabLoginLabel: 'Вход',
    tabRegisterLabel: 'Регистрация',
    mode: 'login',
    phoneLabel: 'Номер телефона',
    phonePlaceholder: '90 123-45-67',
    submitLabel: 'Получить смс',
    selectedCountryTitle: 'Узбекистан',
    selectedCountryFlag: '🇺🇿',
    selectedDialCode: '+998',
    isSubmitting: false,
    errorMessage: null,
    legalPrefixText: 'Авторизуюсь, вы соглашаетесь с политикой обработки персональных данных и',
    legalLinkText: 'пользовательским соглашением',
  };

  const handlers = {
    onChangeMode: jest.fn(),
    onPressCountry: jest.fn(),
    onChangePhone: jest.fn(),
    onSubmit: jest.fn(),
    onPressUserAgreement,
  };

  const { getByTestId } = renderWithRestyle(
    <SignInSmsStartScreen vm={vm} handlers={handlers} country={getPhoneCountry('uz')} phoneDigits="" />
  );

  fireEvent.press(getByTestId('signInSmsStart.legal.userAgreementLink'));
  expect(onPressUserAgreement).toHaveBeenCalledTimes(1);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:
`pnpm --dir satib test SignInSmsStart.integration.test.tsx -t "pressing legal link triggers user agreement handler"`

Expected:
- FAIL (`Unable to find element by testID`).

- [ ] **Step 3: Implement bottom legal block in screen**

```tsx
// SignInSmsStart.screen.tsx (imports)
import { StyleSheet, Text, View } from 'react-native';

// styles
legalWrap: {
  marginTop: 'auto',
  paddingTop: vs(16),
  paddingBottom: vs(12),
  alignItems: 'center',
},
legalText: {
  textAlign: 'center',
  maxWidth: s(320),
  color: colors.foregroundSecondary,
},
legalLink: {
  color: colors.linkPrimary,
  textDecorationLine: 'underline',
},
```

```tsx
// jsx below CTA
<View style={styles.legalWrap}>
  <Text style={styles.legalText}>
    {vm.legalPrefixText}{' '}
    <Text
      testID='signInSmsStart.legal.userAgreementLink'
      accessibilityRole='link'
      onPress={handlers.onPressUserAgreement}
      style={styles.legalLink}
    >
      {vm.legalLinkText}
    </Text>
  </Text>
</View>
```

- [ ] **Step 4: Run focused tests**

Run:
`pnpm --dir satib test SignInSmsStart.integration.test.tsx -t "renders legal disclaimer prefix and link text|pressing legal link triggers user agreement handler"`

Expected:
- PASS for both tests.

- [ ] **Step 5: Commit Task 2 changes**

```bash
git add satib/screens/SignInSmsStart/SignInSmsStart.screen.tsx satib/screens/SignInSmsStart/SignInSmsStart.integration.test.tsx
git commit -m "feat(auth): render bottom legal disclaimer and tappable agreement link"
```

---

### Task 3: Wiring openURL in connected + error fallback

**Files:**
- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.connected.tsx`
- Modify: `satib/screens/SignInSmsStart/SignInSmsStart.connected.test.tsx`

- [ ] **Step 1: Add failing connected test for opening user agreement URL**

```tsx
import { Linking } from 'react-native';

jest.spyOn(Linking, 'openURL').mockResolvedValueOnce(true as never);

it('opens user agreement url from legal link press', () => {
  const { getByTestId } = renderWithRestyle(
    <LinguiProvider>
      <SignInSmsStartConnected navigation={nav as any} route={{ params: { initialMode: 'login' } } as any} />
    </LinguiProvider>
  );

  fireEvent.press(getByTestId('signInSmsStart.legal.userAgreementLink'));
  expect(Linking.openURL).toHaveBeenCalledWith('https://birbir.uz/ru/legal/user-agreement');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:
`pnpm --dir satib test SignInSmsStart.connected.test.tsx -t "opens user agreement url from legal link press"`

Expected:
- FAIL (handler not wired / no call).

- [ ] **Step 3: Implement connected handler with logging and fallback**

```tsx
// SignInSmsStart.connected.tsx imports
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast';
import { Linking } from 'react-native';

const USER_AGREEMENT_URL = 'https://birbir.uz/ru/legal/user-agreement';

// after flow creation:
const onPressUserAgreement = async () => {
  try {
    await Linking.openURL(USER_AGREEMENT_URL);
    uiLogInfo('ui.action', {
      actionId: 'auth.sms_start.open_user_agreement.success',
      screen: 'SignInSmsStart',
      target: 'Link',
    });
  } catch {
    uiLogInfo('ui.action', {
      actionId: 'auth.sms_start.open_user_agreement.error',
      screen: 'SignInSmsStart',
      target: 'Link',
    });
    showBriefHintToast(i18n._(t`Не удалось открыть ссылку`));
  }
};
```

```tsx
// pass handlers to screen
handlers={{
  ...flow.handlers,
  onPressUserAgreement,
}}
```

- [ ] **Step 4: Run connected + integration tests**

Run:
`pnpm --dir satib test SignInSmsStart.connected.test.tsx SignInSmsStart.integration.test.tsx`

Expected:
- PASS for all updated auth screen tests.

- [ ] **Step 5: Commit Task 3 changes**

```bash
git add satib/screens/SignInSmsStart/SignInSmsStart.connected.tsx satib/screens/SignInSmsStart/SignInSmsStart.connected.test.tsx satib/screens/SignInSmsStart/SignInSmsStart.integration.test.tsx
git commit -m "feat(auth): wire legal agreement link opening with fallback toast"
```

---

### Task 4: Final verification + i18n extraction checklist

**Files:**
- Modify (if needed): `locales/*` artifacts generated by Lingui workflow
- Verify: `satib/screens/SignInSmsStart/*`

- [ ] **Step 1: Run full targeted auth suite**

Run:
`pnpm --dir satib test SignInSmsStart.connected.test.tsx SignInSmsStart.integration.test.tsx -- --runInBand`

Expected:
- PASS, no new failing tests.

- [ ] **Step 2: Run Lingui pipeline if project process requires it**

Run:
`pnpm --dir satib lingui:extract && pnpm --dir satib lingui:compile`

Expected:
- Extract/compile successful, new keys for legal strings present.

- [ ] **Step 3: Quick lint/type sanity on touched files**

Run:
`pnpm --dir satib eslint screens/SignInSmsStart --ext .ts,.tsx`

Expected:
- No new lint errors in touched files.

- [ ] **Step 4: Final commit for generated i18n artifacts (if changed)**

```bash
git add locales satib/screens/SignInSmsStart
git commit -m "chore(i18n): add legal disclaimer translations for sms auth start"
```

