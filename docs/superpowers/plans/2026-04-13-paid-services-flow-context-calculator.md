# Paid Services Flow Context + Applied Services Calculator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ввести единый in-memory React Context на корне `PaidServicesFlowStack`, хранить черновик пакетов + продвижения + заглушку размещения + флаги флоу; заменить блок «Применяемые услуги» на калькулятор-строки с мок-суммой за день и итого v1 по спецификации `docs/superpowers/specs/2026-04-13-paid-services-flow-context-promotion-calculator-design.md`.

**Architecture:** Типы и начальное состояние в `satib/screens/PaidServices/flow/`; провайдер оборачивает `Stack.Navigator` в `PaidServicesFlowStack.tsx`. Обновления через `useReducer` и узкий публичный хук `usePaidServicesFlow()`. Чистые функции расчёта строк и сумм в `satib/screens/PaidServices/domain/paidServicesAppliedCalculator.ts` (без Lingui). Connected-экраны читают контекст, собирают i18n-строки и view-model для View. Отдельная молекула строки «лейбл — пунктир — значение» в `satib/components/Molecules/PaidServicesAppliedRow/`.

**Tech Stack:** React Native, React Navigation native-stack, TypeScript, Lingui (только в connected), Jest + RNTL, Restyle.

**Примечание:** Спецификация описывает группу стеков (размещение, summary, платёж); в коде сейчас один `PaidServicesFlowStack` с четырьмя экранами. Провайдер кладётся на существующий корень; поля `placement` резервируются типом — отдельные маршруты добавляются позже без смены границы контекста.

---

## Карта файлов

| Файл | Ответственность |
|------|-----------------|
| `satib/screens/PaidServices/flow/paidServicesFlowTypes.ts` | Типы `PaidServicesFlowPackagesState`, `PaidServicesPlacementState`, `PaidServicesFlowFlags`, `PaidServicesFlowState`, union действий редьюсера. |
| `satib/screens/PaidServices/flow/paidServicesFlowInitialState.ts` | `createInitialPaidServicesFlowState()`, дефолтный `PromotionDraft` как сейчас в `PaidServicesPromotion.connected.tsx`. |
| `satib/screens/PaidServices/flow/paidServicesFlowReducer.ts` | Чистый `paidServicesFlowReducer(state, action)`. |
| `satib/screens/PaidServices/flow/PaidServicesFlowContext.tsx` | `PaidServicesFlowProvider`, `usePaidServicesFlow`, контекст + `useReducer`. |
| `satib/screens/PaidServices/flow/PaidServicesFlowStack.tsx` | Обёртка `<PaidServicesFlowProvider><Stack.Navigator>…` |
| `satib/screens/PaidServices/flow/PaidServicesFlowParamList.ts` | Все экраны стека с `undefined` в params (или пустой объект); убрать передачу `promotionDraft` через навигацию. |
| `satib/screens/PaidServices/domain/paidServicesAppliedCalculator.ts` | `buildAppliedCalculatorModel(...)`, мок-цены услуг (числа), `perDaySom`, `totalSomV1`. |
| `satib/screens/PaidServices/domain/__tests__/paidServicesAppliedCalculator.test.ts` | Тесты модели калькулятора. |
| `satib/components/Molecules/PaidServicesAppliedRow/` | Презентационная строка + styles + `index.ts`. |
| `satib/screens/PaidServicesPromotion/types.ts` | Типы для строк калькулятора и новых props View. |
| `satib/screens/PaidServicesPromotion/PaidServicesPromotion.screen.tsx` | Рендер списка строк калькулятора + итого. |
| `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx` | Контекст вместо локального `useState` для draft; сборка `appliedCalculatorRows` через domain. |
| `satib/screens/PaidServicesPackages/PaidServicesPackages.connected.tsx` | Контекст вместо локального state для пакета и terms. |
| `satib/screens/PaidServicesPromotionAdSelect/PaidServicesPromotionAdSelect.connected.tsx` | Чтение `packageId` и `promotionDraft` из контекста. |
| Тесты `*.connected.test.tsx`, `flow.PaidServicesFlowStack.test.tsx` | Обёртка `PaidServicesFlowProvider` при рендере экранов; обновить `navigate` без лишних params. |

---

### Task 1: Типы и начальное состояние флоу

**Files:**

- Create: `satib/screens/PaidServices/flow/paidServicesFlowTypes.ts`
- Create: `satib/screens/PaidServices/flow/paidServicesFlowInitialState.ts`

- [ ] **Step 1: Добавить `paidServicesFlowTypes.ts`**

```typescript
import type { PromotionDraft } from '../domain/promotionDraft';

/** Шаг пакетов: выбранный пакет, правовая галочка, продуктовая опция B (отдельно от terms). */
export type PaidServicesFlowPackagesState = {
  selectedPackageId: string;
  termsAccepted: boolean;
  optionB: boolean;
  /**
   * Количество поднятий для калькулятора; если не задано — в connected подставляется adsCount выбранного пакета.
   */
  boostsCount: number | null;
};

/** Зарезервировано под экран «Размещение»; пока пустой объект-заглушка. */
export type PaidServicesPlacementState = Record<string, never>;

export type PaidServicesFlowFlags = {
  enteredPromotion: boolean;
};

export type PaidServicesFlowState = {
  packages: PaidServicesFlowPackagesState;
  placement: PaidServicesPlacementState;
  promotion: PromotionDraft;
  flowFlags: PaidServicesFlowFlags;
};

export type PaidServicesFlowAction =
  | { type: 'packages/set'; payload: Partial<PaidServicesFlowPackagesState> }
  | { type: 'promotion/set'; payload: PromotionDraft }
  | { type: 'promotion/patch'; payload: Partial<PromotionDraft> }
  | { type: 'placement/set'; payload: PaidServicesPlacementState }
  | { type: 'flowFlags/set'; payload: Partial<PaidServicesFlowFlags> };
```

- [ ] **Step 2: Добавить `paidServicesFlowInitialState.ts`**

```typescript
import { PAID_SERVICES_DEFAULT_PACKAGE_ID } from '../domain/paidServicesMockPackages';
import type { PaidServicesFlowState } from './paidServicesFlowTypes';

const INITIAL_PROMOTION = {
  services: {
    top: false,
    priceHighlight: false,
    colorHighlight: false,
    urgent: false,
    reels: false,
    autoRenew: false,
  },
  top: { enabled: false },
  previewChannel: 'mobile' as const,
};

export function createInitialPaidServicesFlowState(): PaidServicesFlowState {
  return {
    packages: {
      selectedPackageId: PAID_SERVICES_DEFAULT_PACKAGE_ID,
      termsAccepted: false,
      optionB: false,
      boostsCount: null,
    },
    placement: {},
    promotion: INITIAL_PROMOTION,
    flowFlags: { enteredPromotion: false },
  };
}
```

- [ ] **Step 3: Коммит**

```bash
git add satib/screens/PaidServices/flow/paidServicesFlowTypes.ts satib/screens/PaidServices/flow/paidServicesFlowInitialState.ts
git commit -m "feat(paid-services): add flow context state types and initial state"
```

---

### Task 2: Редьюсер и контекст-провайдер

**Files:**

- Create: `satib/screens/PaidServices/flow/paidServicesFlowReducer.ts`
- Create: `satib/screens/PaidServices/flow/PaidServicesFlowContext.tsx`
- Modify: `satib/screens/PaidServices/flow/PaidServicesFlowStack.tsx`

- [ ] **Step 1: Реализовать `paidServicesFlowReducer.ts`**

```typescript
import type { PaidServicesFlowAction, PaidServicesFlowState } from './paidServicesFlowTypes';

export function paidServicesFlowReducer(
  state: PaidServicesFlowState,
  action: PaidServicesFlowAction,
): PaidServicesFlowState {
  switch (action.type) {
    case 'packages/set':
      return { ...state, packages: { ...state.packages, ...action.payload } };
    case 'promotion/set':
      return { ...state, promotion: action.payload };
    case 'promotion/patch':
      return { ...state, promotion: { ...state.promotion, ...action.payload } };
    case 'placement/set':
      return { ...state, placement: action.payload };
    case 'flowFlags/set':
      return { ...state, flowFlags: { ...state.flowFlags, ...action.payload } };
    default:
      return state;
  }
}
```

- [ ] **Step 2: Реализовать `PaidServicesFlowContext.tsx`**

Использовать `React.createContext`, `useReducer`, `useMemo` для значения `{ state, dispatch }`. Экспорт:

- `PaidServicesFlowProvider({ children }: { children: React.ReactNode })` — `useReducer(paidServicesFlowReducer, undefined, () => createInitialPaidServicesFlowState())`.
- `usePaidServicesFlow()` — бросает понятную ошибку вне провайдера.

```typescript
import React, { createContext, useContext, useMemo, useReducer } from 'react';

import { createInitialPaidServicesFlowState } from './paidServicesFlowInitialState';
import { paidServicesFlowReducer } from './paidServicesFlowReducer';
import type { PaidServicesFlowAction, PaidServicesFlowState } from './paidServicesFlowTypes';

type PaidServicesFlowContextValue = {
  state: PaidServicesFlowState;
  dispatch: React.Dispatch<PaidServicesFlowAction>;
};

const PaidServicesFlowContext = createContext<PaidServicesFlowContextValue | null>(null);

export function PaidServicesFlowProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(
    paidServicesFlowReducer,
    undefined,
    createInitialPaidServicesFlowState,
  );
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <PaidServicesFlowContext.Provider value={value}>{children}</PaidServicesFlowContext.Provider>;
}

export function usePaidServicesFlow(): PaidServicesFlowContextValue {
  const ctx = useContext(PaidServicesFlowContext);
  if (!ctx) {
    throw new Error('usePaidServicesFlow must be used within PaidServicesFlowProvider');
  }
  return ctx;
}
```

- [ ] **Step 3: Обёрнуть навигатор в `PaidServicesFlowStack.tsx`**

```tsx
import { PaidServicesFlowProvider } from './PaidServicesFlowContext';

export function PaidServicesFlowStack() {
  return (
    <PaidServicesFlowProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={PAID_SERVICES_FLOW_ROUTER.Packages}>
        {/* без изменений Screen */}
      </Stack.Navigator>
    </PaidServicesFlowProvider>
  );
}
```

- [ ] **Step 4: Запустить тест стека**

Run: `pnpm --dir satib test -- screens/PaidServices/__tests__/flow.PaidServicesFlowStack.test.tsx --no-cache`  
Expected: PASS (пока провайдер не ломает smoke).

- [ ] **Step 5: Коммит**

```bash
git add satib/screens/PaidServices/flow/paidServicesFlowReducer.ts satib/screens/PaidServices/flow/PaidServicesFlowContext.tsx satib/screens/PaidServices/flow/PaidServicesFlowStack.tsx
git commit -m "feat(paid-services): add flow reducer and provider wrapping stack"
```

---

### Task 3: Упростить params стека и навигацию

**Files:**

- Modify: `satib/screens/PaidServices/flow/PaidServicesFlowParamList.ts`
- Modify: `satib/screens/PaidServicesPackages/PaidServicesPackages.connected.tsx`
- Modify: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx`
- Modify: `satib/screens/PaidServicesPromotionAdSelect/PaidServicesPromotionAdSelect.connected.tsx`
- Modify: `satib/screens/PaidServices/__tests__/flow.PaidServicesFlowStack.test.tsx`

- [ ] **Step 1: Обновить `PaidServicesFlowParamList.ts`**

```typescript
export type PaidServicesStackParamList = {
  PaidServicesPackages: undefined;
  PaidServicesPromotion: undefined;
  PaidServicesPromotionAdSelect: undefined;
  PaidServicesSuccess: undefined;
};
```

Импорт `PromotionDraft` из этого файла удалить — тип больше не используется в params.

- [ ] **Step 2: `PaidServicesPackages.connected.tsx`** — убрать `useState` для `selectedPackageId` и `termsAccepted`; использовать `const { state, dispatch } = usePaidServicesFlow()`; `onSelectRow` → `dispatch({ type: 'packages/set', payload: { selectedPackageId: id } })`; `onToggleTerms` → `packages/set` с `termsAccepted`; при монтировании не сбрасывать (провайдер живёт на стеке). `onPressProceed`: `dispatch({ type: 'flowFlags/set', payload: { enteredPromotion: true } }); navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Promotion);` без params.

- [ ] **Step 3: `PaidServicesPromotion.connected.tsx`** — убрать `useRoute` для `packageId`; `packageId = state.packages.selectedPackageId`. Заменить локальный `useState` для `draft` на `state.promotion` и обновления через `dispatch({ type: 'promotion/set', payload: next })` или `promotion/patch`. При первом фокусе опционально: `dispatch({ type: 'flowFlags/set', payload: { enteredPromotion: true } })` если ещё не true (или только из Packages при переходе — достаточно одного места). `onPressNext`: `navigation.navigate(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect);` без params; draft уже в контексте.

- [ ] **Step 4: `PaidServicesPromotionAdSelect.connected.tsx`** — `const { state } = usePaidServicesFlow(); const packageId = state.packages.selectedPackageId; const promotionDraft = state.promotion;` убрать `useRoute` params.

- [ ] **Step 5: Обновить nested navigate в тесте** `flow.PaidServicesFlowStack.test.tsx`:

```typescript
navigationRef.navigate(APP_ROUTER.PaidServicesFlow, {
  screen: PAID_SERVICES_FLOW_ROUTER.Promotion,
});
```

- [ ] **Step 6: Запустить тесты затронутых экранов**

Run: `pnpm --dir satib test -- screens/PaidServicesPackages/PaidServicesPackages.connected.test.tsx screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx screens/PaidServicesPromotionAdSelect/PaidServicesPromotionAdSelect.connected.test.tsx screens/PaidServices/__tests__/flow.PaidServicesFlowStack.test.tsx --no-cache`  
Expected: PASS после обновления моков `navigate` (см. следующий step).

- [ ] **Step 7: Починить connected-тесты** — в каждом файле обернуть экран в `<PaidServicesFlowProvider>` (импорт из `@/screens/PaidServices/flow/PaidServicesFlowContext`), либо вынести хелпер `renderPaidServicesScreen(ui)` в локальный `test-utils` рядом с тестами. Обновить `expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect, …)` на вызов **без** второго аргумента или с `undefined`.

- [ ] **Step 8: Коммит**

```bash
git add satib/screens/PaidServices/flow/PaidServicesFlowParamList.ts satib/screens/PaidServicesPackages/PaidServicesPackages.connected.tsx satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx satib/screens/PaidServicesPromotionAdSelect/PaidServicesPromotionAdSelect.connected.tsx satib/screens/PaidServices/__tests__/flow.PaidServicesFlowStack.test.tsx satib/screens/PaidServicesPackages/PaidServicesPackages.connected.test.tsx satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx satib/screens/PaidServicesPromotionAdSelect/PaidServicesPromotionAdSelect.connected.test.tsx
git commit -m "refactor(paid-services): route flow state through context and drop stack params"
```

---

### Task 4: Домен калькулятора + тесты (TDD)

**Files:**

- Create: `satib/screens/PaidServices/domain/paidServicesAppliedCalculator.ts`
- Create: `satib/screens/PaidServices/domain/__tests__/paidServicesAppliedCalculator.test.ts`

- [ ] **Step 1: Написать падающий тест `paidServicesAppliedCalculator.test.ts`**

```typescript
import type { PromotionDraft } from '../promotionDraft';
import { buildAppliedCalculatorModel } from '../paidServicesAppliedCalculator';

const baseDraft: PromotionDraft = {
  services: {
    top: false,
    priceHighlight: false,
    colorHighlight: false,
    urgent: false,
    reels: false,
    autoRenew: false,
  },
  top: { enabled: false },
  previewChannel: 'mobile',
};

describe('buildAppliedCalculatorModel', () => {
  it('first row is ads count from packages', () => {
    const m = buildAppliedCalculatorModel({
      adsCount: 7,
      boostsCount: 7,
      draft: baseDraft,
    });
    expect(m.rows[0]).toMatchObject({ kind: 'number', field: 'adsCount', value: 7 });
  });

  it('includes boosts row when boostsCount > 0', () => {
    const m = buildAppliedCalculatorModel({ adsCount: 1, boostsCount: 5, draft: baseDraft });
    expect(m.rows.some((r) => r.kind === 'number' && r.field === 'boostsCount')).toBe(true);
  });

  it('totalV1 sums enabled service mocks and top first-day price when top on', () => {
    const draft: PromotionDraft = {
      ...baseDraft,
      services: { ...baseDraft.services, top: true, reels: true },
      top: { enabled: true, days: 20 },
    };
    const m = buildAppliedCalculatorModel({ adsCount: 2, boostsCount: 2, draft });
    // 300 (top 20d first day per PAID_SERVICES_TOP_DAY_OPTIONS) + 7000 (reels mock) = 7300
    expect(m.perDaySom).toBe(300 + 7000);
    expect(m.totalSomV1).toBe(m.perDaySom);
  });
});
```

- [ ] **Step 2: Запустить тест — ожидание FAIL**

Run: `pnpm --dir satib test -- screens/PaidServices/domain/__tests__/paidServicesAppliedCalculator.test.ts --no-cache`  
Expected: FAIL (модуль не найден / функция не определена).

- [ ] **Step 3: Реализовать `paidServicesAppliedCalculator.ts`**

Константы моков в сомах (согласовать с подписями в `PaidServicesPromotion.connected.tsx`): priceHighlight 3000, colorHighlight 5000, urgent 8000, reels 7000, autoRenew 2000. Для `top` брать `firstDayPriceSom` из `PAID_SERVICES_TOP_DAY_OPTIONS` по `draft.top.days`, иначе 0.

Тип строки (пример):

```typescript
export type AppliedCalcRow =
  | { kind: 'number'; field: 'adsCount' | 'boostsCount' | 'topDays'; value: number }
  | { kind: 'toggle'; field: 'reels' | 'priceHighlight' | 'colorHighlight' | 'urgent' | 'autoRenew'; on: boolean };

export function buildAppliedCalculatorModel(input: {
  adsCount: number;
  boostsCount: number;
  draft: PromotionDraft;
}): { rows: AppliedCalcRow[]; perDaySom: number; totalSomV1: number } {
  const rows: AppliedCalcRow[] = [];
  rows.push({ kind: 'number', field: 'adsCount', value: input.adsCount });
  if (input.boostsCount > 0) {
    rows.push({ kind: 'number', field: 'boostsCount', value: input.boostsCount });
  }
  if (input.draft.services.top && input.draft.top.enabled) {
    const days = input.draft.top.days ?? 0;
    if (days > 0) rows.push({ kind: 'number', field: 'topDays', value: days });
  }
  const toggles: AppliedCalcRow['field'][] = ['reels', 'priceHighlight', 'colorHighlight', 'urgent', 'autoRenew'];
  for (const field of toggles) {
    const key = field === 'priceHighlight' ? 'priceHighlight' : field;
    const on = input.draft.services[key as keyof typeof input.draft.services] as boolean;
    if (on) rows.push({ kind: 'toggle', field, on: true });
  }
  // perDaySom / totalSomV1: сумма моков включённых услуг + топ
  // ...
  return { rows, perDaySom, totalSomV1: perDaySom };
}
```

(Реализацию дописать полностью в файле — без псевдокомментария `// ...`.)

- [ ] **Step 4: Запустить тест — ожидание PASS**

Run: `pnpm --dir satib test -- screens/PaidServices/domain/__tests__/paidServicesAppliedCalculator.test.ts --no-cache`  
Expected: PASS.

- [ ] **Step 5: Коммит**

```bash
git add satib/screens/PaidServices/domain/paidServicesAppliedCalculator.ts satib/screens/PaidServices/domain/__tests__/paidServicesAppliedCalculator.test.ts
git commit -m "feat(paid-services): add applied services calculator domain and tests"
```

---

### Task 5: Молекула строки калькулятора

**Files:**

- Create: `satib/components/Molecules/PaidServicesAppliedRow/PaidServicesAppliedRow.tsx`
- Create: `satib/components/Molecules/PaidServicesAppliedRow/PaidServicesAppliedRow.styles.ts`
- Create: `satib/components/Molecules/PaidServicesAppliedRow/PaidServicesAppliedRow.types.ts`
- Create: `satib/components/Molecules/PaidServicesAppliedRow/index.ts`

- [ ] **Step 1: Типы props**

```typescript
export type PaidServicesAppliedRowProps = {
  label: string;
  /** Число, текст суммы или флаг «включено» — ренер иконки галочки в value-слоте */
  variant: { type: 'text'; value: string } | { type: 'check' };
  testID?: string;
};
```

- [ ] **Step 2: Реализовать View** — `StyleSheet.create`: слева `label`, справа значение; между ними `borderBottomWidth: 1`, `borderStyle: 'dotted'` или отдельный `View` с flex и серией точек (выбрать один стабильный паттерн под RN). Следовать `useTheme` / токенам как в соседних молекулах.

- [ ] **Step 3: Экспорт из `index.ts`**

- [ ] **Step 4: Минимальный тест RNTL** `PaidServicesAppliedRow.test.tsx` — ренер с `variant: { type: 'text', value: '7' }`, `getByText('7')`.

- [ ] **Step 5: Коммит**

```bash
git add satib/components/Molecules/PaidServicesAppliedRow/
git commit -m "feat(ui): add PaidServicesAppliedRow molecule for calculator lines"
```

---

### Task 6: Подключить калькулятор к экрану продвижения

**Files:**

- Modify: `satib/screens/PaidServicesPromotion/types.ts`
- Modify: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx`
- Modify: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.screen.tsx`

- [ ] **Step 1: Расширить `PaidServicesPromotionViewProps`** — заменить `appliedServicesLines: string[]` на, например:

```typescript
export type PaidServicesAppliedCalculatorRowVm = {
  label: string;
  variant: { type: 'text'; value: string } | { type: 'check' };
};

export type PaidServicesPromotionViewProps = {
  // ...
  appliedCalculatorRows: PaidServicesAppliedCalculatorRowVm[];
  appliedPerDayLabel: string;
  appliedPerDayValue: string;
  appliedTotalLabel: string;
  appliedTotalValue: string;
};
```

Удалить `appliedServicesLines` из типа и всех использований.

- [ ] **Step 2: В `PaidServicesPromotion.connected.tsx`** — импорт `PAID_SERVICES_MOCK_PACKAGES`, `buildAppliedCalculatorModel`, `usePaidServicesFlow`. Вычислить `adsCount` из выбранного пакета по `state.packages.selectedPackageId`. `boostsCount = state.packages.boostsCount ?? adsCount`. Вызвать `buildAppliedCalculatorModel({ adsCount, boostsCount, draft: state.promotion })`. Смапить `rows` в `PaidServicesAppliedCalculatorRowVm` через `i18n._(t\`…\`)` для лейблов полей (`adsCount` → «Количество объявлений» и т.д. по макету). Строки «Сумма продвижения за 1 день» и «Итого» — отдельные props с `formatSumAmount` из существующего util.

- [ ] **Step 3: В `PaidServicesPromotion.screen.tsx`** — в карточке `paid-services-promotion-applied-card` заменить цикл `Typography` на `appliedCalculatorRows.map` → `<PaidServicesAppliedRow … />`, затем две строки итога (либо две молекулы, либо те же строки с жирным value для итого — согласовать со `StyleSheet`).

- [ ] **Step 4: Обновить `PaidServicesPromotion.connected.test.tsx`** — мок View: ожидать `appliedCalculatorRows` массив; при необходимости задать state через `dispatch` в обёртке с провайдером **или** принять непустой массив по умолчанию.

- [ ] **Step 5: Запустить тесты**

Run: `pnpm --dir satib test -- screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx --no-cache`  
Expected: PASS.

- [ ] **Step 6: Коммит**

```bash
git add satib/screens/PaidServicesPromotion/types.ts satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx satib/screens/PaidServicesPromotion/PaidServicesPromotion.screen.tsx satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.test.tsx
git commit -m "feat(paid-services): render applied services calculator from flow state"
```

---

### Task 7: Связать обновления promotion только через dispatch

**Files:**

- Modify: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx` (рефактор внутри одного файла при необходимости)

- [ ] **Step 1:** Убедиться, что все `setDraft` заменены на `dispatch` + иммутабельные копии (уже в Task 3/6); модалка топ-дней обновляет `state.promotion` через `promotion/set` с полным объектом или `promotion/patch`.

- [ ] **Step 2:** Запустить полный прогон узкого набора:

Run: `pnpm --dir satib test -- screens/PaidServices --no-cache`  
Expected: все тесты в папке PaidServices — PASS.

- [ ] **Step 3: Коммит** (если были доработки)

```bash
git commit -am "refactor(paid-services): normalize promotion updates through flow dispatch"
```

---

### Task 8: Опцион B и boostsCount (если ещё не проведены)

**Files:**

- Modify: `satib/screens/PaidServicesPackages/PaidServicesPackages.screen.tsx` (или только connected): если продукт требует отдельный UI для **option B**, добавить чекбокс и `dispatch({ type: 'packages/set', payload: { optionB: v } })`. Если UI отложен — оставить `optionB` в state для будущего и не показывать.

- [ ] **Step 1:** Документировать в комментарии у `optionB` в типах связь с продуктом.

- [ ] **Step 2:** При появлении модалки «поднятий» на шаге пакетов — писать `boostsCount` в `packages/set`; до этого калькулятор использует fallback `adsCount`.

---

## Self-review (план vs spec)

| Раздел spec | Задача плана |
|-------------|--------------|
| §3 Группа навигации, провайдер на корне | Task 2 `PaidServicesFlowStack` |
| §4 Модель packages/placement/promotion/flowFlags | Task 1–2 |
| §6 Калькулятор, порядок строк, мок за день, итого v1 | Task 4, 6 |
| §7 UI молекула строки | Task 5 |
| §8 Тесты чистых функций | Task 4 |
| §9 Связь с `PromotionDraft` / замена `appliedServicesLines` | Task 3–6 |
| Плейсхолдеры в плане | Нет TBD/TODO в смысле skill; `placement` явно пустой тип |

**Замечание:** Полные маршруты «размещение / summary / платёж» в план не входят — они добавятся новыми `Stack.Screen` **под тем же** `PaidServicesFlowProvider` без переписывания контекста.

---

**План сохранён в** `docs/superpowers/plans/2026-04-13-paid-services-flow-context-calculator.md`.

**Два варианта выполнения:**

1. **Subagent-Driven (рекомендуется)** — отдельный субагент на каждую задачу, ревью между задачами, быстрые итерации. **Обязательный суб-скилл:** superpowers:subagent-driven-development.

2. **Inline Execution** — выполнять задачи в этой сессии пакетами с чекпоинтами для ревью. **Обязательный суб-скилл:** superpowers:executing-plans.

Какой вариант выбираете?
