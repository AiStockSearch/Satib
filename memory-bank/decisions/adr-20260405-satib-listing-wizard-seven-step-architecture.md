# ADR: Satib — мастер размещения объявления (7 шагов): навигация, состояние, слои

**Status:** accepted  
**Date:** 2026-04-05  
**Scope:** `satib/` — флоу «Разместить объявление» (CTA центральной кнопки → экран визарда)  
**Связь:** черновик модели `satib/features/listing-wizard/`; экран визарда — **`satib/screens/CreateListing/`** (Triple Split); legacy re-export `satib/screens/CreateListingScreen.tsx`; **RFC визарда:** `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md` (edge cases / acceptance / sign-off / **LW-S0** Implementation Plan); смежно — `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` (публикация/edit — отдельные контракты).

---

## Context

Нужен продуктовый wizard из **7 шагов** (заголовок/категория → карта → характеристики → фото → описание → цена/опции/контакт → превью/публикация). Состояние должно быть **единым и детерминированным**, переходы — предсказуемыми; UI — горизонтальный пейджер без нижних табов на время флоу.

---

## Decision

1. **Состояние:** один **`useReducer`** + типизированный union **`ListingWizardAction`** + **`React.createContext`** для `state`/`dispatch` (`ListingWizardProvider`, `useListingWizard`). Источник правды — редьюсер; без Redux/RTK для v1 визарда (scope ограничен одним флоу).

2. **Форма черновика:** тип **`ListingWizardDraft`** в `listingWizardState.ts` — все поля всех шагов; смена **`categoryId`** сбрасывает **`subcategoryId`** и **`characteristics`** (уже в редьюсере).

3. **Навигация (React Navigation, без Expo Router):** один экран-контейнер (замена заглушки **`CreateListingScreen`** или Triple Split вокруг него) с **горизонтальным `FlatList`**, `horizontal`, `pagingEnabled`, **`windowSize`** ≥ 7 (или рендер всех страниц при необходимости UX). Индекс страницы синхронизировать с **`stepIndex`**: программно — `scrollToIndex` + `WIZARD_GO_STEP`; от пользователя — **`onViewableItemsChanged`** (порог видимости ≥ 50%) → `dispatch`.

4. **Область провайдера:** обернуть **только** дерево экрана визарда (или отдельный nested stack «ListingWizard»), чтобы черновик не жил глобально в приложении и сбрасывался при уходе с маршрута (`WIZARD_RESET` на blur/focus по продуктовому правилу — уточнить при `/build`).

5. **Нижние табы:** на время показа визарда скрывать **`AppBottomTabs`** через существующую шину **`uiEventBus.emit('ui:bottom-tabs:hide')`** при `focus` маршрута и **`ui:bottom-tabs:show`** при `blur`/`beforeRemove` (как уже сделано для других full-screen флоу в проекте — выровнять с каноном при интеграции).

6. **Слои (FSD-подобно внутри фичи):**
   - **`model/`** — state, actions, reducer, context (уже есть).
   - **`ui/steps/`** (или `components/steps/`) — презентационные шаги: только props/callbacks, без прямых вызовов API; **`dispatch`** пробрасывать с connected-слоя или тонкими хелперами.
   - **Connected:** один `CreateListing.connected.tsx` (или эквивалент) собирает Lingui, навигацию «Назад», заголовок шага, **`onNext`/`onBack`**, валидацию шага.

7. **Нижний CTA:** фиксированная зона внизу экрана (**`StyleSheet`** + layout), контент шага — **`ScrollView`/`KeyboardAvoidingView`** выше CTA; копка на последнем шаге — «Опубликовать» (до появления API — заглушка/очередь с явным TODO в коде, не silent).

8. **Публикация и редактирование:** контракт HTTP и маппинг `draft → DTO` — не в этом ADR; после **`/step3_data`** / backend-handoff — отдельный слой `api/` фичи или `satib/api/ads/*`.

---

## Alternatives considered

| Вариант | Почему не выбран |
|--------|-------------------|
| Отдельный маршрут на каждый шаг | Дублирование params/sync, сложнее анимация «карусели», больше записей в stack. |
| Zustand / глобальный store | Избыточно для одного изолированного флоу; редьюсер проще тестировать и аудировать. |
| Только `FlatList` без `stepIndex` в state | Риск рассинхрона при programmatic navigation и валидации «нельзя на шаг 5 без шага 1». |

---

## Consequences

- **Плюсы:** явная машина состояния, тесты редьюсера без RN, чёткая граница фичи, соответствие playbook (flow as reducer).
- **Минусы:** нужна аккуратная синхронизация списка и state; при `scrollToIndex` — guard на layout (`getItemLayout` или измерение ширины экрана).
- **Риск:** маршрут **`CreateListing`** должен быть зарегистрирован в **`AppNavigator`** (на момент аудита экран мог отсутствовать в stack — проверить при интеграции).

---

## Follow-up

- [ ] Зарегистрировать экран в `AppNavigator` + провайдер + hide/show табов.
- [ ] RFC snippet или `contracts.md` для `POST`/черновиков при появлении API.
- [ ] RNTL: connected визарда (минимум — синхрон шага и CTA disabled).
