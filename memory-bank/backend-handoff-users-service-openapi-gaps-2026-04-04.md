# Backend handoff: users-service — схемы OpenAPI (balance, UpdateUser)

**Дата:** 2026-04-04  
**Клиент:** Satib mobile (`satib/api/users/*`)  
**Swagger UI (users-service):** [dev.satib.uz — users-service](https://dev.satib.uz/serverApi/docs/?urls.primaryName=users-service)  
**Связанный RFC (mobile):** `memory-bank/rfc/rfc-users-service-profile-stack-2026-03-26.md`, активный follow-up `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` (M1–M3).

---

## 1. Проблема

В опубликованном OpenAPI для **users-service** на момент handoff:

1. Ответ **`GET /users/me/balance`** (или эквивалентный путь в спеке) — **200 без схемы тела** (или пустая схема), из‑за чего мобильный клиент не может сгенерировать строгие типы и вынужден использовать **гибкий маппер** (`mapBalanceDtoToWalletDisplay`) и комментарии в `UserMeBalanceResponseDto`.
2. Тело **`UpdateUserDto`** для **`PUT /users/me`** — **пустое / неполное** в спеке, хотя клиент уже отправляет конкретные поля (профиль, контакты и т.д.).

Это повышает риск рассинхрона имён полей и типов (string vs number для денежных сумм).

---

## 2. Запрос к бэкенду (Definition of Done для спеки)

### 2.1 `GET .../users/me/balance` (успех 200)

- Описать **JSON Schema** ответа с **реальными** полями, которые отдаёт прод/staging.
- Явно указать типы: для денег — предпочтительно **string (decimal)** или **number** (единый стиль по сервису).
- Пример `example` в Swagger для копипаста в клиентские fixture-тесты (без PII).

**Ожидаемые кандидаты полей** (клиент уже терпимо маппит; спека должна выбрать канон):

- баланс кошелька: одно из `balance` | `walletBalance` (или оба с семантикой);
- бонусы: одно из `bonus` | `bonusBalance` | `bonuses`;
- при наличии пагинации транзакций — `transactions`, `nextCursor` и т.д.

После публикации схемы — мобильный клиент сузит `UserMeBalanceResponseDto` и закроет M1–M2 эпика.

### 2.2 `UpdateUserDto` для `PUT /users/me`

- Заполнить схему **всеми** поддерживаемыми полями (имя, телефон, email, … — как в реальном handler).
- Для каждого поля: тип, optional/required, ограничения (regex, maxLength).
- Ошибки 4xx: при возможности — общая модель ошибки + коды, релевантные для валидации.

---

## 3. Проверка

- В Swagger UI выбрать **users-service** → найти операции `me/balance` и `PUT /users/me` → убедиться, что **Schema** для 200 / body не пустые.
- Клиент: после обновления спеки — при необходимости регенерация типов или ручное обновление `satib/api/users/users.types.ts` + тесты маппера.

---

## 4. Контакт / приоритет

- **Приоритет:** medium (блокирует «жёсткий» контракт и снимает техдолг маппера).
- **Mobile backlog (связано):** `memory-bank/tasks.md` — пункт про публикацию схемы `GET /users/me/balance` и `UpdateUserDto` (shared | docs).
