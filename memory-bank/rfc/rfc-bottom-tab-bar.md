# RFC: Bottom Tab Bar (бизнес-требования)

**Task ID**: `bottom-tab-bar`  
**Phase**: IDEA  
**Source design**: Figma `VU2YpVZH2OsU3ehg9H7CJN` node `2102:75679`  
**Last updated**: 2026-03-18

---

## Step 1 — Business requirements

### Problem statement

Нужен единый нижний таббар, который:

- даёт быстрый доступ к ключевым зонам приложения (4 раздела),
- выделяет центральное ключевое действие (CTA) «Разместить объявление»,
- визуально отражает активный раздел и наличие новых событий (badge) для «Чаты».

### Goals (business)

- Уменьшить время до основного действия (создание объявления доступно всегда).
- Сделать навигацию предсказуемой и “стандартной” для пользователя (паттерн marketplace/classifieds).
- Поддержать сигнал “есть новое” в чатах без захода в раздел.

### Non-goals

- Проработка бизнес-логики создания объявления (контент/валидации/платежи) — отдельный эпик.
- Полная дизайн-система/токены под весь UI — только то, что нужно для таббара.

### Information architecture (IA)

Таббар содержит 5 интерактивных элементов:

1. **Tab**: Главная
2. **Tab**: Избранное
3. **CTA** (центр): Разместить объявление (“+”)
4. **Tab**: Чаты (с возможным badge-dot)
5. **Tab**: Личный кабинет

### User stories

- Как пользователь, я могу перейти в любой раздел одним тапом по табу.
- Как пользователь, я могу начать создание объявления из любой точки, нажав центральную CTA.
- Как пользователь, я вижу индикатор новых сообщений в чатах (badge-dot) и могу перейти в «Чаты».

### Functional requirements

- **FR-1**: Тап по табу открывает соответствующий раздел.
- **FR-2**: Активный таб визуально выделен (подложка/пилюля как в макете).
- **FR-3**: Центральная CTA всегда видима и кликабельна.
- **FR-4**: Badge-dot для «Чаты» отображается при наличии непрочитанных событий.
- **FR-5**: Поддержать `onLongPress` на табах (для будущих UX сценариев) — без обязательного действия сейчас.

### UX rules / expected behavior (MVP)

- Поведение “повторный тап по активному табу”:
  - вариант B: `pop-to-top` (reset вложенного стека к корню текущей зоны).
  - В реализации: при повторном тапе по активному табу делается `CommonActions.reset` на соответствующий root-маршрут (`App`, затем `Home|Favorites|Chats|Profile`).

### Accessibility requirements (A11y)

- Каждый элемент имеет корректный `accessibilityRole` (tab/button) и `accessibilityLabel`.
- Активный таб объявляется как selected (`accessibilityState.selected`).
- Tap-target не меньше ~44×44dp, `hitSlop` ≥ 8dp.
- Safe-area снизу учитывается.
- Badge-dot должен быть отражён в доступности (например, “Чаты, новые сообщения”).
  - В текущей реализации badge-dot имеет стабильные `testID`, но `accessibilityLabel` для badge копии остаётся **TBD** по согласованному тексту.

### Analytics requirements

- `tab_press` (tab_id)
- `cta_press` (create_listing)
- `tab_long_press` (tab_id) — опционально

Схема именования/пэйлоады — **TBD** (зависит от системы аналитики). На текущий момент трекинг в коде не реализован.

### Acceptance criteria (business-level)

- Пользователь может за 1 тап перейти в 4 зоны.
- Пользователь может стартовать создание объявления через центральную CTA.
- В «Чаты» корректно отображается badge-dot при наличии unread.

---

## Open questions (carry to Step 2/3)

- Как именно открывается flow создания объявления (modal vs stack)?
  - Фиксация: используется stack-маршрут `CreateListing` (navigation через `CommonActions.navigate('App', { screen: 'CreateListing' })`).
- Источник truth для badge (локально/сервер/RTK Query) и правила “прочитано”.
  - Фиксация (MVP): `unreadChats` передаётся в `AppBottomTabs` из навигационного слоя (сейчас boolean; правила прочитанности/серверная синхронизация — вне scope таббара).
- Повторный тап по активному табу: scroll-to-top или pop-to-top?
  - Фиксация: pop-to-top через `reset` (см. выше).

## Step 2 — Execution / Integration notes (по факту реализации)

### Интеграционные точки

- Компонент: `satib/components/AppBottomTabs`
  - Ключевые интерактивные селекторы:
    - табы: `testID='bottom-tab-${tabKey}'` (например `bottom-tab-Chats`)
    - CTA: `testID='bottom-tab-cta'`
    - badge-dot (unread): `testID='bottom-tab-${tabKey}-badge'` и `bottom-tab-${tabKey}-badge-dot`
- Навигация:
  - `satib/navigation/RootNavigator.tsx`
    - `onTabPress` реализован как `CommonActions.reset(...)` для возврата к корню выбранной зоны
    - `onCtaPress` реализован как `CommonActions.navigate('App', { screen: 'CreateListing' })`

### Тестовое покрытие (integration)

- Добавлен сквозной Jest-тест `satib/navigation/RootNavigator.bottomTabs.test.tsx`, который проверяет:
  - `dispatch(reset(...))` при тапах по табам
  - `dispatch(navigate(...))` при тапе по CTA
  - guard `rootNavigationRef.isReady()`

### Что остаётся TBD

- `onLongPress` для табов: в текущей реализации не добавлен обработчик.
- Доступность badge-dot: `accessibilityLabel`/copy для “новые сообщения” требует согласования текста.
- Аналитика: `tab_press` / `cta_press` пока не трекаются в коде.

