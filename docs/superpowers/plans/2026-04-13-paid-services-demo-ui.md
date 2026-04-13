# Paid Services Demo UI — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Подключить пункт профиля «Платные услуги» к новому экрану с мок-данными (пакеты / продвижение), bottom sheet выбора оплаты по макету и экран успеха — без реальных платежей и без доставочного чекаута.

**Architecture:** Один корневой экран `PaidServices` (Triple Split) держит вкладки и выбор пакета; оплата — отдельный презентационный блок на базе существующего паттерна `ModalWrapper` + `bottomSheet` (как `PaymentMethodModal`), либо тонкая обёртка над ним с мок-методами. Успех — отдельный маршрут в том же `ProfileStack`, чтобы back вёл предсказуимо. Данные — статические модули в `screen/PaidServices/domain/` для последующей замены на API.

**Tech Stack:** React Navigation native-stack, Lingui, Restyle (`AppRestyleTheme`), React Native `Modal` через `ModalWrapper`, Jest + RNTL.

**Спека (SoT):** `docs/superpowers/specs/2026-04-13-paid-services-demo-ui-design.md`

---

## Карта файлов

| Зона | Создать / изменить |
|------|---------------------|
| Маршруты | `satib/navigation/types.ts` — `PaidServices`, `PaidServicesSuccess` (оба `undefined` в v1). |
| Константы роутера | `satib/constants/ROUTER.tsx` — ключи синхронно с типами. |
| Профиль | `satib/constants/profileMenu.ts` — `navigateTo: 'PaidServices'` для `paid-services`. |
| Навигатор | `satib/navigation/AppNavigator.tsx` — два `ProfileStack.Screen`, импорты экранов. |
| Экран | `satib/screens/PaidServices/index.ts`, `PaidServices.connected.tsx`, `PaidServices.screen.tsx`, `PaidServices.types.ts`. |
| Домен-моки | `satib/screens/PaidServices/domain/paidServicesMockPackages.ts`, `paidServicesMockPaymentMethods.ts`, при необходимости `paidServicesMockPromotions.ts`. |
| UI-компоненты (колокация) | `satib/screens/PaidServices/components/...` — сегмент табов, карточка пакета с radio, промо-баннер, футер с итого + CTA, чекбокс условий; `PaidServicesPaymentSheet/` — разметка листа оплаты (props-only). |
| Успех | `satib/screens/PaidServicesSuccess/` — Triple Split или минимум `connected` + `screen` + `index` + `types`. |
| Тема | `satib/theme/restyleTheme.ts` — только если не хватает существующих токенов для selected border / promo pill (избегать сырых hex в TSX). |
| i18n | `satib/locales/*` после `yarn extract` / compile из каталога `satib`. |
| Тесты | `PaidServices.connected.test.tsx` (+ при необходимости тест листа на уровне screen). |

---

### Task 1: Маршруты и вход из профиля

**Files:**

- Modify: `satib/navigation/types.ts` — добавить `PaidServices: undefined;` и `PaidServicesSuccess: undefined;` в `AppStackParamList`.
- Modify: `satib/constants/ROUTER.tsx` — `PaidServices`, `PaidServicesSuccess` в `APP_ROUTER` + тип `AppRouterMap` должен компилироваться.
- Modify: `satib/constants/profileMenu.ts` — у шаблона `id: 'paid-services'` указать `navigateTo: 'PaidServices'` (проверить, что ключ входит в `RoutesWithoutParams`).

- [ ] **Step 1:** Внести изменения типов и констант.
- [ ] **Step 2:** `pnpm --dir satib exec tsc --noEmit` (или эквивалентный typecheck проекта) — без ошибок в затронутых файлах.

---

### Task 2: Заглушки экранов + регистрация в `AppNavigator`

**Files:**

- Create: `satib/screens/PaidServices/index.ts` — реэкспорт `PaidServicesScreen` из connected.
- Create: `satib/screens/PaidServices/PaidServices.connected.tsx` — временно `return null` или текст-заглушка + заголовок через существующий `AppHeader` паттерн.
- Create: `satib/screens/PaidServices/PaidServices.screen.tsx` / `PaidServices.types.ts` — минимальные props.
- Create: то же для `PaidServicesSuccess` (одна строка «Успех» + кнопка назад).
- Modify: `satib/navigation/AppNavigator.tsx` — зарегистрировать оба экрана в `ProfileStack` рядом с `Payments` / `MyWallet`.

- [ ] **Step 1:** Создать файлы-заглушки и зарегистрировать стек.
- [ ] **Step 2:** Ручная проверка: Профиль → Платные услуги открывает заглушку; назад возвращает в профиль.

---

### Task 3: Мок-данные пакетов и способов оплаты

**Files:**

- Create: `satib/screens/PaidServices/domain/paidServicesMockPackages.ts` — массив из 8 позиций (id, titleKey или готовые строки для v1, discountLabel, totalSom, perUnitSom, `radio` value).
- Create: `satib/screens/PaidServices/domain/paidServicesMockPaymentMethods.ts` — id `wallet` | `paynet` | `click` | `payme`, лейблы, опционально `balanceSom` для кошелька.
- Create: `paidServicesMockPromotions.ts` — 2–3 элемента для вкладки «Продвижение» (тот же shape, что пакеты, или упрощённый).

- [ ] **Step 1:** Заполнить числа строго как в макете спеки/скринов (сум, проценты).
- [ ] **Step 2:** Юнит-тест на чистую функцию `getDefaultSelectedPackageId()` или на длину/уникальность id — опционально, минимум.

---

### Task 4: UI вкладок и списка пакетов (без листа оплаты)

**Files:**

- Modify: `PaidServices.types.ts` — view props: таб, список, selectedId, termsAccepted, колбэки, строки copy.
- Modify: `PaidServices.screen.tsx` — `ScrollView` / `FlatList` с `keyExtractor`, сегмент «Пакеты» | «Продвижение», секция заголовка, карточки, баннер, ссылка условий.
- Create: `components/PaidServicesPackageCard/` (или плоско в `components/`) — radio, border selected, badge скидки.
- Create: `components/PaidServicesSegmentedTabs/` — два сегмента, a11y `testID`.
- Modify: `PaidServices.connected.tsx` — состояние таба/пакета/чекбокса, Lingui для всех видимых строк, `onPressTerms` → `showBriefHintToast` или заглушка из спеки.
- Modify: `restyleTheme.ts` — только при необходимости новые семантические ключи.

- [ ] **Step 1:** Сверстать список и футер «Итого…» + disabled «Перейти к оплате» при `!termsAccepted` (зафиксировать один вариант: только disabled **или** disabled + toast — как в спеке §6).
- [ ] **Step 2:** Cosmos-фикстура опционально; иначе пропустить.

---

### Task 5: Bottom sheet оплаты

**Files:**

- Create: `satib/screens/PaidServices/components/PaidServicesPaymentSheet/PaidServicesPaymentSheet.tsx` (+ `styles` / `types`) — разметка как в макете: заголовок, «Закрыть», список методов, toggle бонусов, кнопка «Оплатить N сум».
- Подсказка реализации: обернуть в `ModalWrapper` с `bottomSheet` + `visible`/`onClose` из connected (см. `PaymentMethodModal.screen.tsx`).
- Modify: `PaidServices.connected.tsx` — открытие по CTA, выбранный метод, `bonusEnabled`, `payInFlight`, `onPay` → `await` мок-таймера → `navigation.navigate('PaidServicesSuccess')` (или `APP_ROUTER` константу).

- [ ] **Step 1:** Подключить лист к состоянию и мок-сумме (с учётом выбранного пакета; бонусы — чисто визуальный toggle, сумма может не пересчитываться в v1 — явно задокументировать в коде один комментарий «mock»).
- [ ] **Step 2:** Закрытие листа сбрасывает только состояние листа.

---

### Task 6: Экран успеха

**Files:**

- Modify: `PaidServicesSuccess.connected.tsx` — мок `orderRef` (константа или `useMemo` random в dev — лучше константа для тестов).
- Modify: `PaidServicesSuccess.screen.tsx` — иконка успеха, текст, номер заказа, 1–2 кнопки (`goHome` / `goProfile`) через `navigation.navigate` / `popToTop` в соответствии с текущими хелперами проекта.

- [ ] **Step 1:** Проверить жест «назад» hardware back на Android (ожидаемо pop с успеха).

---

### Task 7: Lingui и каталоги

**Files:**

- Все новые строки — макросы `t` в connected.
- Run: `pnpm --dir satib lingui:extract` / `compile` (или скрипты из `package.json`).

- [ ] **Step 1:** Нет «сырых» русских строк в `.screen.tsx`.

---

### Task 8: Тесты RNTL

**Files:**

- Create: `satib/screens/PaidServices/PaidServices.connected.test.tsx` — паттерн как `Payments.connected.test.tsx`: мок навигации, рендер, смена пакета, чекбокс включает CTA, открытие листа, мок pay ведёт на `navigate` с именем успеха.

- [ ] **Step 1:** Написать тест(ы).
- [ ] **Step 2:** `pnpm --dir satib test PaidServices` — зелёный.

---

### Task 9: Финальная проверка

- [ ] `pnpm --dir satib test` — по крайней мере затронутые тесты зелёные.
- [ ] Пройти руками: профиль → платные услуги → табы → оплата → успех → назад.
- [ ] Убедиться, что спека non-goals соблюдены (нет экранов доставки).

---

## Зависимости между задачами

`Task 1` → `Task 2` → (`Task 3` параллельно с началом Task 4) → `Task 4` → `Task 5` → `Task 6` → `Task 7` → `Task 8` → `Task 9`.

---

## Риски и снятие

| Риск | Митигация |
|------|-----------|
| Дублирование `PaymentMethodModal` | Если разметка совпадает на 80%+, рассмотреть reuse view-слоя с другими props; иначе копия только визуала в `PaidServicesPaymentSheet` без связи с кошельком объявлений. |
| Раздувание `connected` | Вынести `usePaidServicesDemoFlow` в `hooks/usePaidServicesDemoFlow.ts` рядом с экраном. |
| Навигация «успех» застревает в стеке | Использовать явный `navigation.navigate('Profile')` на вторичной кнопке, если `pop` недостаточен. |
