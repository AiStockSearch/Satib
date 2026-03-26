# Agenda / Change Notes

## DeleteAccount (2026-03-26)

- **Новый формат фичи**
  - Отдельный экран **удалён**: `DeleteAccountScreen` больше не существует.
  - Flow удаления живёт в модалке на `Settings`: `satib/screens/Settings/Settings.connected.tsx`.
  - Роут `DeleteAccount` удалён из:
    - `satib/navigation/AppNavigator.tsx`
    - `satib/navigation/types.ts`
    - `satib/constants/ROUTER.tsx`

- **Бизнес-логика (modal-first)**
  - Логика удаления вынесена в хук `satib/screens/Settings/hooks/useDeleteAccountAction.ts`.
  - Подключение в Settings:
    - `ActionModal` подтверждения удаления;
    - guard на отсутствие `userId`/неавторизованное состояние;
    - `StatusModal` с текстом “Нужна авторизация”.

- **Backend flow**
  - Удаление аккаунта: `DELETE /users/:id` через `usersApi.deleteUser`.
  - После успеха: закрыть confirm modal → `signOut()` → **(только bearer transport)** `tokenManager.clearTokens('delete-account')`.

- **Auth transport**
  - Переключение: `EXPO_PUBLIC_AUTH_TRANSPORT` (`bearer` | `cookie`).
  - Bearer: `Authorization: Bearer ...`, `401 → refreshAccessToken → retry once`.
  - Cookie: `withCredentials`, `401 → /auth/refresh ({} + Set-Cookie persist) → retry once`.

- **Логирование**
  - В `useDeleteAccountAction` добавлены structured events:
    - `delete_account.confirm.attempt`
    - `delete_account.confirm.blocked`
    - `delete_account.confirm.success`
    - `delete_account.confirm.error`
  - Без PII: логируется `hasUserId`, `transport`, `isPending` (без `userId`).

- **Тесты (Jest)**
  - Новый hook-test: `satib/screens/Settings/hooks/useDeleteAccountAction.test.tsx`
  - Новый integration-test: `satib/screens/Settings/hooks/useDeleteAccountAction.integration.test.tsx`
    - проверяет полную последовательность для bearer/cookie transport:
      - bearer: токены создаются в token store → delete → `clearTokens` очищает store;
      - cookie: delete выполняется, но token store в этом hook не очищается.
    - сетевой ответ `DELETE /users/:id` эмулируется через `axios + axios-mock-adapter` (без доменных `axios` DTO моков).
  - Обновлён connected-test: `satib/screens/Settings/Settings.connected.test.tsx` (включая кейс `userId` отсутствует → auth-required modal).
  - Старые DeleteAccount screen-тесты/фикстуры удалены вместе с экраном.

- **React Cosmos**
  - Добавлен fixture полного UI-flow для Settings:
    - `satib/screens/Settings/Settings.integration.fixture.tsx`
    - сценарии:
      - `DeleteFlowAuthorized` (нажатие delete открывает confirm `ActionModal`)
      - `DeleteFlowMissingUser` (нажатие delete открывает `StatusModal` “Нужна авторизация”)

## DeleteAccount hardening (2026-03-27)

- **Cookie/bearer parity (security)**
  - В `satib/screens/Settings/hooks/useDeleteAccountAction.ts` усилен flow:
    - `cookie`: после `DELETE /users/:id` выполняется явный `cookieSessionCleanup` (logout + очистка cookie jar) до `signOut()`.
    - `bearer`: после delete — `signOut()` + `tokenManager.clearTokens('delete-account')`.
  - Валидация: `satib/screens/Settings/hooks/useDeleteAccountAction.integration.test.tsx` (axios-mock-adapter) покрывает cookie logout путь и bearer token cleanup.

- **UX: error + retry**
  - В `satib/screens/Settings/Settings.connected.tsx` добавлен `StatusModal` ошибки удаления (`testIDPrefix='delete-account-error'`) с CTA “Повторить”.
  - `useDeleteAccountAction` расширен callback’ом `onDeleteError(error)`, чтобы connected-слой мог показать правильное сообщение.

- **Shared helper: API error parsing**
  - Добавлен `parseApiError(err, fallback) -> { status, message }` в `satib/api/http/httpError.ts` + тесты `satib/api/http/httpError.test.ts`.
  - Delete error modal теперь показывает parsed message (например, `Error.message` в тестах).
  - Второе использование (для DoD “минимум 2 места”): `satib/screens/NotificationsSettings/NotificationsSettings.connected.tsx` + тест `satib/screens/NotificationsSettings/NotificationsSettings.connected.test.tsx`.

- **Restyle tokens для modal CTA**
  - В UI kit добавлены варианты `CtaButton`: `modalPrimary | modalSecondary | modalDestructive` (см. `ctaButtonCatalog`).
  - `satib/components/Modal/ActionModal/ActionModal.screen.tsx` переведён на `modalDestructive`/`modalSecondary` (без hex/rgba).

- **Cosmos**
  - `satib/screens/Settings/Settings.integration.fixture.tsx` расширен сценариями:
    - `DeleteFlowConfirmOpened`
    - `DeleteFlowErrorStatus`

## Home Marketing / Offer Cards (2026-03-26)

- **Рефакторинг `HomeOfferCardFeatured`**
  - Вынесены inline-стили из `satib/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.tsx`.
  - Добавлен отдельный стилевой слой: `satib/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.styles.ts`.
  - Разделение на:
    - static styles (`homeOfferCardFeaturedStaticStyles`);
    - themed factory (`createHomeOfferCardFeaturedThemedStyles`) через токены темы.
  - В компоненте используется `useMemo` для themed-стилей и сохранён текущий UI/поведение.

- **Mock-ассеты для Home accordion**
  - Добавлены 5 новых изображений в `satib/assets/images/home-mock/` для полосы "Популярные предложения".
  - `satib/screens/Home/hooks/HomeSectionListMockBuilder.ts` расширен полем `accordionStrip` (фиксированный массив из 5 изображений).
  - В `accordionItems` добавлена детерминированная подстановка картинок по порядку.
  - `satib/screens/Home/hooks/useHomeMockViewModel.ts` обновлён: новые ассеты подключены и прокинуты в `HomeSectionListMockBuilder`.

- **Фикс типизации/рендера `HomeOfferCard`**
  - Восстановлена реализация `satib/components/Molecules/HomeOfferCard/HomeOfferCard.tsx` (был обрыв на пустом `return`).
  - Добавлено корректное ветвление по `variant`:
    - `grid` → `HomeOfferCardGrid`
    - `featured` → `HomeOfferCardFeatured`
  - Установлен дефолт `ctaLabel = 'Подать заявку'`.

- **Верификация**
  - `pnpm exec jest components/Molecules/HomeOfferCard/HomeOfferCard.test.tsx` — passed (7/7).
  - Линтер по затронутым файлам: без новых ошибок.

