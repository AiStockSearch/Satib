# ADR-20260326-users-service-profile-stack: Satib mobile — интеграция ветки профиля с users-service

## Status

Accepted

## Context

Мобильное приложение Satib (`satib/`) должно отображать и редактировать данные пользователя и баланс с бэкенда **users-service** (OpenAPI), в рамках стека экранов ветки «Профиль». Ранее:

- баланс/бонусы в **`WalletContext`** задавались локально и обновлялись через `applyTopUpPayment` / `applyPromotionPayment` без обязательной сверки с сервером (**ADR-20260326 wallet-context**);
- экраны контактов, email, реквизитов, удаления аккаунта работали в основном на локальном state).

Продуктовое решение: **полный стек ветки профиля** и **единственный источник отображаемых сумм** — **`GET /users/me/balance`** (логический путь клиента `/users/me/balance` при `baseURL=.../serverApi`).

## Decision

1. **HTTP:** модуль `satib/api/users/*` на **`createAuthenticatedAxiosClient`**; пути **`/users/...`** (без дублирования сегмента `serverApi` в path).
2. **Server state:** **React Query** для `GET /users/me`, `GET /users/me/balance`, реквизитов; стабильные `queryKey`; после мутаций и после успешного top-up — **`invalidateQueries`** по ключам из RFC.
3. **Отображаемые `walletBalance` / `bonusBalance`:** только из ответа **`GET /users/me/balance`** (через query + проброс в **`WalletProvider`** / потребители). Локальные операции контекста **не** являются источником истины для UI-сумм; после успешных сценариев оплаты/пополнения — refetch balance.
4. **Удаление аккаунта:** **`DELETE /users/{id}`** с `id` из **`GET /users/me`**; без вызова при отсутствии `id`.
5. **`NotificationsSettings`:** не связывать гранулярный список тогглов с **`PUT /users/me/settings`** без явного контракта; до согласования — explicit scope в коде (mock / только `NotificationSettings` из `me` / отложено).

## Amends

- **ADR-20260326 (Wallet context):** решения по **`WalletProvider`** и схемам `applyTopUpPayment` / `applyPromotionPayment` сохраняются для **UI draft** (сумма ввода, выбор метода, оценка бонуса), но **отображаемые** балансы на профиле/кошельке/модалках после интеграции users-service должны следовать пункту **Decision §3** выше.

## Alternatives Considered

### Option A: Оставить только локальный WalletContext без API

- **Cons:** расхождение с продуктовым требованием и с вебом/бэком.

### Option B: Отдельный `baseURL` с полным префиксом `/serverApi/users`

- **Cons:** дублирует паттерн `notificationApi`, выше риск ошибок в путях.

## Consequences

- **Positive:** единый источник правды для баланса; переиспользование axios + React Query; тестируемые мапперы.
- **Negative:** зависимость от полноты OpenAPI (часть DTO пустая в swagger — нужна верификация живым API); объём рефакторинга `WalletContext` и connected-экранов.

## References

- RFC: `memory-bank/rfc/rfc-users-service-profile-stack-2026-03-26.md`
- Swagger: `https://dev.satib.uz/serverApi/users/docs/swagger.json`
