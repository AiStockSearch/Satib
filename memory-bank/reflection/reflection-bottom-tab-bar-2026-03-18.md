# Reflection: Bottom Tab Bar

**Task ID**: `bottom-tab-bar`  
**Date**: 2026-03-18  
**Scope**: Expo + React Native (satib) — UI bottom tabs + integration testing + a11y

---

## What shipped (code-level)

- **Bottom tabs UX закреплён**: повторный тап по активному табу делает `pop-to-top` через `CommonActions.reset(...)` (навигация в `RootNavigator`).
- **CTA flow закреплён**: центральная кнопка ведёт в `CreateListing` (`CommonActions.navigate('App', { screen: 'CreateListing' })`).
- **A11y улучшения**:
  - CTA: `accessibilityRole='button'` + `accessibilityLabel` через Lingui.
  - Badge-dot: добавлен `accessibilityLabel` (“Чаты, новые сообщения”) и `accessible` на контейнер badge.
- **Test IDs стабилизированы**:
  - Tabs: `bottom-tab-${tabKey}`
  - CTA: `bottom-tab-cta`
  - Badge: `bottom-tab-${tabKey}-badge` / `bottom-tab-${tabKey}-badge-dot`
- **FR-5 longPress**: добавлен `onTabLongPress` (проброс через `AppBottomTabs*` и обработчик в `RootNavigator`).
- **Analytics scaffold**: добавлен минимальный **no-op** адаптер `utils/bottomTabsAnalytics.ts` с вызовами из `RootNavigator` (`tab_press`, `cta_press`, `tab_long_press` как интерфейс для будущего SDK).

---

## Testing & Coverage

- **Integration test**: `satib/navigation/RootNavigator.bottomTabs.test.tsx`
  - Проверяет `dispatch(reset)` при тапах по табам.
  - Проверяет `dispatch(navigate)` при тапе по CTA.
  - Проверяет guard `rootNavigationRef.isReady()`.
  - Проверяет вызовы analytics adapter на press/cta/longPress (без навигации на longPress).
- **Tooling**: поднят Jest + RNTL (`jest-expo`, `jest.config.cjs`, `jest.setup.ts`).
- **CI-like checks** (локально):
  - `cd satib && pnpm test` ✅
  - `cd satib && pnpm type-check` ✅

---

## Decisions (why)

- **Навигация повторного тапа**: выбран `reset` как самый детерминированный MVP-подход (не зависит от реализации screen scroll-to-top).
- **Analytics**: выбран no-op адаптер, чтобы:
  - не блокировать UI/навигацию зависимостью от SDK,
  - стабильно зафиксировать контракт событий и точки вызова,
  - упростить будущую замену на реальный SDK без рефакторинга UI.
- **Badge a11y copy**: зафиксирован минимальный текст “Чаты, новые сообщения” (через Lingui), чтобы обеспечить доступность уже в MVP.

---

## Issues / Follow-ups

- **Analytics payload/schema**: нужно согласовать поля/нейминг и подключить реальный SDK (сейчас no-op).
- **Badge a11y copy**: возможно потребуется уточнить формулировку (“есть новые сообщения” vs “новые сообщения”) и правила, когда объявлять.
- **Maestro**: в репозитории пока нет `.maestro/*.yaml` и установки Maestro — можно добавить позже для e2e.

---

## Files touched (high-signal)

- `satib/components/AppBottomTabs/*`
- `satib/navigation/RootNavigator.tsx`
- `satib/utils/bottomTabsAnalytics.ts`
- `satib/navigation/RootNavigator.bottomTabs.test.tsx`
- `satib/jest.config.cjs`, `satib/jest.setup.ts`, `satib/babel.config.js`
- `memory-bank/rfc.md`, `memory-bank/rfc/rfc-bottom-tab-bar.md`, `memory-bank/tasks.md`

