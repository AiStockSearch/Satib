# Paid Services Flow + Promotion Step 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ввести вложенный стек `PaidServicesFlow` (как `CreateListingFlowStack`), вынести экран **только пакетов** с CTA «Перейти к продвижению», добавить экран **«Продвижение» (шаг 1)** по спеке `docs/superpowers/specs/2026-04-13-paid-services-promotion-step1-design.md` с валидацией ТОП+дни в модалке и передачей `promotionDraft` на заглушку следующего шага.

**Architecture:** Отдельный `createNativeStackNavigator<PaidServicesStackParamList>` в `satib/screens/PaidServices/flow/`; родитель `ProfileStack` регистрирует один экран `PaidServicesFlow`. Доменные типы и `isPromotionStepValid` в `satib/screens/PaidServices/domain/`. Triple Split для новых экранов. Вариант A: `navigate('PaidServicesPromotionAdSelect', { packageId, promotionDraft })`.

**Tech Stack:** React Native, React Navigation native-stack, Lingui, Jest + RNTL, Restyle (`satib/theme`), существующие модалки/паттерны из `satib/components/Modal/`.

---

## Карта файлов

| Путь | Роль |
|------|------|
| **Создать** `satib/screens/PaidServices/flow/PaidServicesFlowParamList.ts` | Типы `PaidServicesStackParamList`, экспорт `PromotionDraft` (или импорт из domain) |
| **Создать** `satib/screens/PaidServices/flow/PaidServicesFlowRouter.ts` | Константы имён маршрутов (`as const satisfies Record<..., keyof PaidServicesStackParamList>`) |
| **Создать** `satib/screens/PaidServices/flow/PaidServicesFlowStack.tsx` | Nested `Stack.Navigator`, `initialRouteName` = пакеты |
| **Создать** `satib/screens/PaidServices/domain/promotionDraft.ts` | Тип `PromotionDraft`, `TOP_DAY_CHOICES`, `isPromotionStepReadyForNext(draft): boolean` |
| **Создать** `satib/screens/PaidServices/domain/__tests__/promotionDraft.test.ts` | Юнит-тесты домена |
| **Создать** `satib/screens/PaidServicesPackages/` | Triple Split: только пакеты, без вкладки продвижения и без оплаты на этом шаге |
| **Создать** `satib/screens/PaidServicesPromotion/` | Triple Split + подпапки `components/` (степпер, строка опции, сводка, превью, модалка дней) |
| **Создать** `satib/screens/PaidServicesPromotionAdSelect/` | Заглушка: показ `packageId` + JSON/`testID` для `promotionDraft`; кнопка «Назад» + опционально «Демо → успех» |
| **Изменить** `satib/navigation/types.ts` | Удалить плоские `PaidServices`, `PaidServicesSuccess`; добавить `PaidServicesFlow: NavigatorScreenParams<PaidServicesStackParamList> \| undefined` |
| **Изменить** `satib/constants/ROUTER.tsx` | `PaidServicesFlow`; убрать или оставить старые ключи только если нужен shim (план: **убрать**, везде `PaidServicesFlow`) |
| **Изменить** `satib/constants/profileMenu.ts` | `navigateTo: 'PaidServicesFlow'` |
| **Изменить** `satib/navigation/AppNavigator.tsx` | Один `ProfileStack.Screen` для flow; импорт `PaidServicesFlowStack` |
| **Изменить** `satib/screens/PaidServices/index.ts` | Реэкспорт `PaidServicesFlowStack` как entry для навигатора (или отдельный `flow/index.ts`) |
| **Удалить/не использовать** текущий `PaidServicesScreen` как корневой | Логику пакетов перенести в `PaidServicesPackages`; старый комбинированный экран удалить после переноса тестов |
| **Изменить** `satib/screens/PaidServices/PaidServices.connected.test.tsx` | Перенести/переименовать в `PaidServicesPackages.connected.test.tsx`, ожидать `navigate` на Promotion с `packageId` |
| **Изменить** `satib/screens/PaidServices/PaidServices.integration.fixture.tsx` | Убрать сценарии с оплатой на пакетном экране; при необходимости новые фикстуры для Promotion |
| **Изменить** `satib/locales/*.json` + `pnpm --dir satib lingui:extract` / compile | Новые строки CTA, шагов, модалки |
| **Создать** `satib/screens/PaidServices/__tests__/flow.PaidServicesFlowStack.test.tsx` | По образцу `satib/screens/CreateListing/__tests__/flow.CreateListingFlowStack.test.tsx`: хост-стек с `PaidServicesFlow`, переход Packages → Promotion |

Файлы **не** трогать без необходимости: `PaidServicesHubTabs` можно оставить для будущего, но на экране пакетов вкладки **нет** — не импортировать.

---

### Task 1: Домен `PromotionDraft` и валидация

**Files:**
- Create: `satib/screens/PaidServices/domain/promotionDraft.ts`
- Create: `satib/screens/PaidServices/domain/__tests__/promotionDraft.test.ts`

- [ ] **Step 1: Написать падающий тест**

В `promotionDraft.test.ts`:

```ts
import { isPromotionStepReadyForNext, type PromotionDraft } from '../promotionDraft';

describe('isPromotionStepReadyForNext', () => {
  it('returns false when no service selected', () => {
    const draft: PromotionDraft = {
      services: { top: false, priceHighlight: false, colorHighlight: false, urgent: false, reels: false, autoRenew: false },
      top: { enabled: false },
      previewChannel: 'mobile',
    };
    expect(isPromotionStepReadyForNext(draft)).toBe(false);
  });

  it('returns false when top enabled but days missing', () => {
    const draft: PromotionDraft = {
      services: { top: true, priceHighlight: false, colorHighlight: false, urgent: false, reels: false, autoRenew: false },
      top: { enabled: true },
      previewChannel: 'mobile',
    };
    expect(isPromotionStepReadyForNext(draft)).toBe(false);
  });

  it('returns true when top enabled and days set', () => {
    const draft: PromotionDraft = {
      services: { top: true, priceHighlight: false, colorHighlight: false, urgent: false, reels: false, autoRenew: false },
      top: { enabled: true, days: 7 },
      previewChannel: 'mobile',
    };
    expect(isPromotionStepReadyForNext(draft)).toBe(true);
  });

  it('returns true when top disabled and at least one other service on', () => {
    const draft: PromotionDraft = {
      services: { top: false, priceHighlight: true, colorHighlight: false, urgent: false, reels: false, autoRenew: false },
      top: { enabled: false },
      previewChannel: 'mobile',
    };
    expect(isPromotionStepReadyForNext(draft)).toBe(true);
  });
});
```

- [ ] **Step 2: Запустить тест — ожидаем FAIL**

Run:

```bash
pnpm --dir satib test satib/screens/PaidServices/domain/__tests__/promotionDraft.test.ts --no-cache 2>&1 | tail -20
```

Ожидается: модуль не найден / функция не экспортирована.

- [ ] **Step 3: Реализовать `promotionDraft.ts`**

```ts
export type PromotionPreviewChannel = 'mobile' | 'desktop' | 'reels';

export type PromotionServiceFlags = {
  top: boolean;
  priceHighlight: boolean;
  colorHighlight: boolean;
  urgent: boolean;
  reels: boolean;
  autoRenew: boolean;
};

export type PromotionDraft = {
  services: PromotionServiceFlags;
  top: { enabled: boolean; days?: number };
  previewChannel: PromotionPreviewChannel;
};

export const PAID_SERVICES_TOP_DAY_CHOICES = [3, 7, 14] as const;

function hasAnyPromotionServiceSelected(draft: PromotionDraft): boolean {
  return Object.values(draft.services).some(Boolean);
}

export function isPromotionStepReadyForNext(draft: PromotionDraft): boolean {
  if (!hasAnyPromotionServiceSelected(draft)) return false;
  if (draft.top.enabled) {
    return typeof draft.top.days === 'number' && PAID_SERVICES_TOP_DAY_CHOICES.includes(draft.top.days as 3 | 7 | 14);
  }
  return true;
}
```

- [ ] **Step 4: Запустить тест — ожидаем PASS**

Run:

```bash
pnpm --dir satib test satib/screens/PaidServices/domain/__tests__/promotionDraft.test.ts --no-cache
```

- [ ] **Step 5: Commit**

```bash
git add satib/screens/PaidServices/domain/promotionDraft.ts satib/screens/PaidServices/domain/__tests__/promotionDraft.test.ts
git commit -m "feat(paid-services): promotion draft domain and step validation"
```

---

### Task 2: Параметры вложенного стека и константы маршрутов

**Files:**
- Create: `satib/screens/PaidServices/flow/PaidServicesFlowParamList.ts`
- Create: `satib/screens/PaidServices/flow/PaidServicesFlowRouter.ts`

- [ ] **Step 1: Добавить `PaidServicesFlowParamList.ts`**

Импортировать `PromotionDraft` из `../domain/promotionDraft.ts`.

```ts
import type { PromotionDraft } from '../domain/promotionDraft';

export type PaidServicesStackParamList = {
  PaidServicesPackages: undefined;
  PaidServicesPromotion: { packageId: string };
  PaidServicesPromotionAdSelect: { packageId: string; promotionDraft: PromotionDraft };
  PaidServicesSuccess: undefined;
};
```

- [ ] **Step 2: Добавить `PaidServicesFlowRouter.ts`**

```ts
import type { PaidServicesStackParamList } from './PaidServicesFlowParamList';

export const PAID_SERVICES_FLOW_ROUTER = {
  Packages: 'PaidServicesPackages',
  Promotion: 'PaidServicesPromotion',
  PromotionAdSelect: 'PaidServicesPromotionAdSelect',
  Success: 'PaidServicesSuccess',
} as const satisfies Record<string, keyof PaidServicesStackParamList>;
```

- [ ] **Step 2b: Проверка типов**

Run:

```bash
pnpm --dir satib exec tsc --noEmit
```

Ожидается: без новых ошибок в этих файлах.

- [ ] **Step 3: Commit**

```bash
git add satib/screens/PaidServices/flow/PaidServicesFlowParamList.ts satib/screens/PaidServices/flow/PaidServicesFlowRouter.ts
git commit -m "feat(paid-services): nested stack param list and route constants"
```

---

### Task 3: `PaidServicesFlowStack` + правка корневых типов и ROUTER

**Files:**
- Create: `satib/screens/PaidServices/flow/PaidServicesFlowStack.tsx`
- Modify: `satib/navigation/types.ts` (заменить два ключа на `PaidServicesFlow`)
- Modify: `satib/constants/ROUTER.tsx`
- Modify: `satib/constants/profileMenu.ts`
- Modify: `satib/navigation/AppNavigator.tsx`

- [ ] **Step 1: Реализовать `PaidServicesFlowStack.tsx`**

Шаблон (экраны-заглушки `PaidServicesPackagesScreen` временно можно импортировать из существующего `PaidServices.connected` **до** Task 4 — лучше сразу после Task 4 подставить реальный компонент; минимально для компиляции — создать `PaidServicesPackages/...` с `return null` и заменить в следующем таске).

Минимальный рабочий вариант после Task 4:

```tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import type { PaidServicesStackParamList } from './PaidServicesFlowParamList';
import { PAID_SERVICES_FLOW_ROUTER } from './PaidServicesFlowRouter';
import { PaidServicesPackagesScreen } from '../PaidServicesPackages';
import { PaidServicesPromotionScreen } from '../PaidServicesPromotion';
import { PaidServicesPromotionAdSelectScreen } from '../PaidServicesPromotionAdSelect';
import { PaidServicesSuccessScreen } from '@/screens/PaidServicesSuccess';

const Stack = createNativeStackNavigator<PaidServicesStackParamList>();

export function PaidServicesFlowStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={PAID_SERVICES_FLOW_ROUTER.Packages}>
      <Stack.Screen name={PAID_SERVICES_FLOW_ROUTER.Packages} component={PaidServicesPackagesScreen} />
      <Stack.Screen name={PAID_SERVICES_FLOW_ROUTER.Promotion} component={PaidServicesPromotionScreen} />
      <Stack.Screen name={PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect} component={PaidServicesPromotionAdSelectScreen} />
      <Stack.Screen name={PAID_SERVICES_FLOW_ROUTER.Success} component={PaidServicesSuccessScreen} />
    </Stack.Navigator>
  );
}
```

Порядок работ: выполнить **Task 4 и stub Task 6** до первого полного `tsc`, либо временные placeholder-компоненты в том же файле (не оставлять в репозитории).

- [ ] **Step 2: `types.ts` — заменить ключи**

Удалить:

```ts
  PaidServices: undefined;
  PaidServicesSuccess: undefined;
```

Добавить (импорт `PaidServicesStackParamList` из `@/screens/PaidServices/flow/PaidServicesFlowParamList`):

```ts
  PaidServicesFlow: NavigatorScreenParams<PaidServicesStackParamList> | undefined;
```

- [ ] **Step 3: `ROUTER.tsx`**

Заменить `PaidServices` / `PaidServicesSuccess` на:

```ts
  PaidServicesFlow: 'PaidServicesFlow',
```

Поиск по репозиторию `APP_ROUTER.PaidServices` и строка `'PaidServices'` в `navigate` — обновить на `PaidServicesFlow` (вход открывает nested stack с initial screen).

- [ ] **Step 4: `profileMenu.ts`**

`navigateTo: 'PaidServicesFlow'`.

- [ ] **Step 5: `AppNavigator.tsx`**

- Импорт: `import { PaidServicesFlowStack } from '@/screens/PaidServices/flow/PaidServicesFlowStack';`
- Один `makeSafeScreen(PaidServicesFlowStack, APP_ROUTER.PaidServicesFlow)`
- Заменить два `ProfileStack.Screen` (PaidServices, PaidServicesSuccess) на один `name={APP_ROUTER.PaidServicesFlow}`.

- [ ] **Step 6: `pnpm --dir satib test` (или точечные тесты) и `tsc`**

Исправить все компиляционные ссылки на старые имена маршрутов.

- [ ] **Step 7: Commit**

```bash
git add satib/screens/PaidServices/flow/PaidServicesFlowStack.tsx satib/navigation/types.ts satib/constants/ROUTER.tsx satib/constants/profileMenu.ts satib/navigation/AppNavigator.tsx satib/screens/PaidServices/** 
git commit -m "feat(navigation): paid services nested flow stack"
```

---

### Task 4: Экран `PaidServicesPackages` (только пакеты, CTA → продвижение)

**Files:**
- Create: `satib/screens/PaidServicesPackages/index.ts`
- Create: `satib/screens/PaidServicesPackages/PaidServicesPackages.connected.tsx`
- Create: `satib/screens/PaidServicesPackages/PaidServicesPackages.screen.tsx`
- Create: `satib/screens/PaidServicesPackages/PaidServicesPackages.types.ts` (если нужно; иначе переиспользовать типы из старого `PaidServices.types` без вкладок)
- Modify: `satib/screens/PaidServices/PaidServices.types.ts` — вынести общие типы строк пакета или скопировать минимум в Packages.types
- Modify: `satib/screens/PaidServices/PaidServices.screen.tsx` — **не использовать**; после миграции удалить или превратить в thin re-export (предпочтительно удалить и почистить импорты)
- Modify: `satib/screens/PaidServices/PaidServices.connected.tsx` — удалить после переноса логики

**Логика connected (перенос из текущего `PaidServices.connected.tsx`):**

- Оставить: `selectedPackageId`, пакетные `rows`, `termsAccepted`, `footerSummaryLeft` / `footerTotalFormatted` только для пакетов, `promoBannerMessage`, `onPressTermsLink`, `useBottomTabsVisibility`, `PaidServicesCheckoutFooter` с **новым** `proceedLabel` = `t\`Перейти к продвижению\``.
- `proceedDisabled`: `!termsAccepted` (как сейчас).
- `onPressProceed`:  
  `navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Promotion, { packageId: selectedPackageId });`
- Удалить: `mainTab`, promotion rows, `paymentOpen`, `PaymentMethodModal`, `onPay`, переход на Success.
- Тип навигации:  
  `NativeStackNavigationProp<PaidServicesStackParamList>` из `@react-navigation/native-stack`.

**View (`PaidServicesPackages.screen.tsx`):**

- Скопировать разметку из текущего `PaidServices.screen.tsx` **без** `PaidServicesHubTabs` и без второй секции; заголовок «Платные услуги» или «Пакеты объявлений» — как в продукте (Lingui).

- [ ] **Step 1: Перенести тест `PaidServices.connected.test.tsx` → `PaidServicesPackages.connected.test.tsx`**

Ожидание: при принятых условиях и нажатии CTA — `navigate('PaidServicesPromotion', { packageId: expect.any(String) })` (строка имени маршрута должна совпадать с `PAID_SERVICES_FLOW_ROUTER.Promotion`).

- [ ] **Step 2: Запустить тест**

```bash
pnpm --dir satib test satib/screens/PaidServicesPackages --no-cache
```

- [ ] **Step 3: Commit**

```bash
git add satib/screens/PaidServicesPackages satib/screens/PaidServices/PaidServices.connected.test.tsx
git commit -m "feat(paid-services): packages-only screen inside paid flow"
```

(Удаление старых `PaidServices.*` — отдельный микрокоммит после зелёных тестов всего flow.)

---

### Task 5: Экран `PaidServicesPromotion` (шаг 1, макет v1)

**Files:**
- Create: `satib/screens/PaidServicesPromotion/index.ts`
- Create: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.connected.tsx`
- Create: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.screen.tsx`
- Create: `satib/screens/PaidServicesPromotion/PaidServicesPromotion.types.ts`
- Create: `satib/screens/PaidServicesPromotion/domain/buildAppliedServicesLines.ts` (+ тест при нетривиальной сборке)
- Create: `satib/screens/PaidServicesPromotion/components/PaidServicesPromotionTopDaysModal/` (или существующий modal sheet + список дней из `PAID_SERVICES_TOP_DAY_CHOICES`)

**Connected:**

- `const route = useRoute<RouteProp<PaidServicesStackParamList, 'PaidServicesPromotion'>>();`
- `packageId = route.params.packageId`
- `useState<PromotionDraft>` с начальным значением: все `services` false, `top: { enabled: false }`, `previewChannel: 'mobile'`.
- Переключатели вызывают обновление `draft`; при **включении** `top` — открыть модалку выбора дней; при выключении — сбросить `top.days`.
- `canProceed = isPromotionStepReadyForNext(draft)` — уже включает «хотя бы одна услуга» + правило ТОП (см. Task 1).

- **Далее:**  
  `navigation.navigate(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect, { packageId, promotionDraft: draft });`

**Screen:** степпер (простая горизонталь «1 — 2»), список опций, карточка сводки, блок превью (минимум: заглушка-карточка с `testID='paid-services-promotion-preview'`), футер с `CtaButton` `testID='paid-services-promotion-next'`.

- [ ] **Step 1: Тест RNTL `PaidServicesPromotion.connected.test.tsx`**

Смок: рендер с navigation mock, включить топ без дней → кнопка disabled; открыть модалку, выбрать 7 дней → enabled; fireEvent → `navigate` с `promotionDraft.top.days === 7`.

- [ ] **Step 2: Запустить**

```bash
pnpm --dir satib test satib/screens/PaidServicesPromotion --no-cache
```

- [ ] **Step 3: Lingui**

Добавить макросы в connected, выполнить:

```bash
pnpm --dir satib run extract
pnpm --dir satib run compile
```

(Точные имена скриптов — из `satib/package.json`.)

- [ ] **Step 4: Commit**

```bash
git add satib/screens/PaidServicesPromotion satib/screens/PaidServices/domain/promotionDraft.ts satib/screens/PaidServices/domain/__tests__/promotionDraft.test.ts satib/locales
git commit -m "feat(paid-services): promotion step 1 screen with top days modal"
```

---

### Task 6: Заглушка `PaidServicesPromotionAdSelect`

**Files:**
- Create: `satib/screens/PaidServicesPromotionAdSelect/index.ts`
- Create: `satib/screens/PaidServicesPromotionAdSelect/PaidServicesPromotionAdSelect.connected.tsx`
- Create: `satib/screens/PaidServicesPromotionAdSelect/PaidServicesPromotionAdSelect.screen.tsx`

- [ ] **Показать** `packageId`, краткую сводку `promotionDraft` (например `Typography` + `testID='paid-services-ad-select-draft'`), кнопку «Назад» → `navigation.goBack()`.
- [ ] **Демо-кнопка** «К успеху (мок)» → `navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Success)` для ручного смока до появления оплаты.
- [ ] **Тест:** рендер с `initialParams` из `@react-navigation/native` test helper — см. паттерн в других screen tests.

```bash
pnpm --dir satib test satib/screens/PaidServicesPromotionAdSelect --no-cache
```

- [ ] **Commit:** `feat(paid-services): promotion ad select stub screen`

---

### Task 7: Интеграционный тест стека + чистка

**Files:**
- Create: `satib/screens/PaidServices/__tests__/flow.PaidServicesFlowStack.test.tsx`
- Modify: `satib/cosmos/cosmos-scenarios-paid-services.fixture.test.tsx` — обновить сценарии, если импортируют удалённый `PaidServicesView` с оплатой
- Delete: `satib/screens/PaidServices/PaidServices.connected.tsx`, `PaidServices.screen.tsx`, старый `index` реэкспорт — заменить на `export { PaidServicesFlowStack } from './flow/PaidServicesFlowStack'` в `satib/screens/PaidServices/index.ts`

- [ ] **Тест стека:** обёртка `NavigationContainer` + `createNativeStackNavigator` с одним экраном `PaidServicesFlow` = `PaidServicesFlowStack`, `navigation.navigate('PaidServicesFlow')`, затем внутри nested navigation к Promotion (как в CreateListing тесте).

- [ ] **Полный прогон:**

```bash
pnpm --dir satib test --no-cache 2>&1 | tail -40
```

- [ ] **Commit:** `test(paid-services): flow stack navigation smoke` и `chore(paid-services): remove legacy combined packages screen`

---

## Self-review (план vs спека)

| Требование спеки | Задача |
|------------------|--------|
| Отдельный nested stack | Task 2–3 |
| Пакеты → не оплата, а продвижение | Task 4 |
| Продвижение шаг 1, ТОП+дни модалка, валидация | Task 1 + 5 |
| Вариант A params | Task 2 param list + Task 5 navigate |
| Triple Split / domain | Tasks 4–5 |
| Минимальные тесты | Tasks 1, 4, 5, 6, 7 |
| Превью desktop/reels отложено | Task 5 UI: только mobile или плейсхолдер — соответствует non-goals спеки |

**Замечание:** Если полный `pnpm test` слишком тяжёлый в среде, в шагах достаточно целевых путей из задач; финальный прогон — перед merge.

---

## Execution handoff

План сохранён в `docs/superpowers/plans/2026-04-13-paid-services-flow-promotion-step1.md`.

**Два варианта выполнения:**

1. **Subagent-Driven (рекомендуется)** — отдельный субагент на каждую задачу, ревью между задачами, быстрые итерации (**subagent-driven-development**).

2. **Inline Execution** — выполнять задачи в этой сессии пакетами с чекпоинтами (**executing-plans**).

Какой вариант вам удобнее?
