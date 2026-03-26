# RFC — users-service ↔ Profile stack (mobile)

**task_id:** `users-service-profile-stack-2026-03-26`  
**Статус:** ✅ **RFC готов к реализации** (`/generate_rfc` 2026-03-26) — далее `/sync_rfc` → `/microtasks` → `/build`  
**OpenAPI:** [users-service swagger.json](https://dev.satib.uz/serverApi/users/docs/swagger.json)  
**Навигация:** `satib/navigation/AppNavigator.tsx` (`SettingsStack` / `ProfileStack`)

---

## Summary

Подключить **весь текущий стек экранов** ветки «Профиль» в `AppNavigator` (`Profile`, `Settings`, `EditContacts`, `EditEmail`, `HowToOrder`, `RequisitesSettings`, `NotificationsSettings`, `DeleteAccount`, `Advertisement`, `Reviews`, `Payments`, `MyWallet` — по факту использования users-service в UI) к **users-service** так, чтобы данные соответствовали OpenAPI: в том числе `GET/PUT /me`, `PUT /me/settings`, `GET/POST /requisites`. **Баланс и бонусы для отображения** в зоне профиля/кошелька — **единственный источник `GET /serverApi/users/me/balance`** (не локальный mock и не рассинхрон с другим источником без явного ADR). Админские и batch-операции Swagger — вне мобильного приложения.

---

## Business Requirements

### Ценность для пользователя и продукта

- **Актуальный личный кабинет:** данные профиля, доступные в приложении после входа, совпадают с сервером (меньше расхождений с вебом и поддержкой).
- **Предсказуемое редактирование:** изменения в настройках профиля, контактных данных и реквизитах сохраняются через единый доменный сервис и отражаются при повторном входе на экран.
- **Доверие к финансовому блоку:** суммы «Баланс / Бонусы» (и поля из ответа `GET /me/balance`, если они есть в UI) опираются **только** на **`GET /serverApi/users/me/balance`**; при необходимости **WalletContext** (и прочие потребители) получают те же значения через этот вызов или производное состояние, синхронизированное с ним (детали — `/step3_data`).

### Персоны и границы

- **В scope:** авторизованный конечный пользователь приложения Satib (продавец/покупатель в рамках текущего продукта).
- **Вне scope (mobile v1):** `create-admin`, массовое удаление, блокировки, списки `all/admins`, произвольные admin API — не целимся в паритет со Swagger целиком.

### Сценарии (scope = весь текущий стек ветки профиля)

1. **Профиль** (`Profile`): данные шапки/меню и **баланс/бонусы** с `GET /me` и **`GET /me/balance`** соответственно; навигация в подэкраны без регрессий.
2. **Настройки** (`Settings`) и цепочка **EditContacts / EditEmail / RequisitesSettings / DeleteAccount**: чтение/запись через соответствующие эндпоинты users-service по полям UI.
3. **HowToOrder, Advertisement, Reviews, Payments, MyWallet**: попасть в scope интеграции **там, где сегодня требуются данные пользователя или баланса**; чисто клиентские или чужие сервисы — без лишней связи, но **если экран показывает баланс** — он только из `GET /me/balance`.
4. **NotificationsSettings:** каналы уведомлений — по-прежнему контракт **notification-service**; пересечение с `UpdateSettingsDto` users-service — явно снять на `/step3_data`.
5. Выход из аккаунта: не регрессирует; logout не обязан жить в users-service.

### Разделение доменов (зафиксировано на уровне требований)

- **Настройки каналов уведомлений** (push/email/sms и т.д., если остаются в **notification-service**) не подменяются users-service без явного ADR: в RFC на этапах Data/Scope зафиксировать, какие поля где живут.
- **users-service** отвечает за профиль пользователя, пользовательские settings по OpenAPI и реквизиты — в рамках контракта.

---

## Non-goals

- Паритет со **всем** списком эндпоинтов users-service (admin, bulk delete, block и т.д.).
- RBAC/SUPERADMIN сценарии на мобильном клиенте.
- Дублирование источника баланса: **не** показывать пользователю баланс/бонусы из другого API, если для этого экрана выбран users-service как продуктовый источник (исключения только через будущий ADR).

---

## Продуктовые решения (утверждено 2026-03-26)

| Вопрос | Решение |
|--------|--------|
| Объём первой интеграции | **Весь текущий стек** экранов ветки профиля в навигации (перечень в § Сценарии); без усечённого MVP. |
| Баланс / бонусы | **Единственный источник — `GET /serverApi/users/me/balance`**. `WalletContext` и остальной UI должны с этим согласоваться на уровне данных (refetch, single provider of truth). |

---

## Non-functional requirements (NFR)

- **Безопасность:** единый авторизованный HTTP-клиент проекта; в логах — без телефонов/токенов/полных реквизитов; ошибки пользователю — обезличенные ключи/строки из Connected.
- **Устойчивость:** при недоступности users-service — понятные empty/error состояния, без «белого экрана» (паттерн как в других интеграциях satib).
- **Локализация:** копирайт через Lingui в Connected-слое.
- **Наблюдаемость:** структурированные события загрузки/сохранения (без PII) — см. § Edge Cases & § Execution Plan (логирование в API-слое).

---

## Scope & Impact Analysis (`/step2_scan`)

### Инфраструктура HTTP (переиспользование)

- **Паттерн:** `createAuthenticatedAxiosClient` из `satib/api/http/axiosClient.ts` — `baseURL = ${EXPO_PUBLIC_SATIB_SERVER_API_URL}/serverApi`, Bearer или cookie (`getAuthTransport`), 401 → refresh → retry (как `satib/api/notification/notificationApi.ts`).
- **Критично:** в OpenAPI пути указаны как **`/serverApi/users/...`**. При текущем `baseURL` запросы из клиента должны идти как **`/users/me`**, **`/users/me/balance`**, **`/users/requisites`** и т.д. (без второго префикса `serverApi`), иначе будет двойной сегмент URL.
- **Новый модуль (план):** `satib/api/users/` — `usersApi.ts` + `users.types.ts` (+ при принятии команды — React Query hooks по аналогии с `api/notification/*`).

### Навигация

- `satib/navigation/AppNavigator.tsx` — `SettingsStack`: внутри `ProfileStack.Navigator` смешаны **`ProfileStack.Screen`** и **`Stack.Screen`** (строки с `HowToOrder`, `Advertisement`, `Reviews`, `Payments`, `MyWallet`). **Риск:** некорректная регистрация экранов в React Navigation; **исправить на единый `ProfileStack.Screen`** в рамках задачи.
- `satib/navigation/types.ts` — `AppStackParamList` уже содержит все имена маршрутов вет профиля; параметры для delete/me при необходимости дополняются на step 3.

### Кошелёк и баланс (центральный impact)

- `satib/core/react/contexts/WalletContext.tsx` — **полностью локальный state**: дефолтные `walletBalance` / `bonusBalance`, мутации через `applyTopUpPayment` / `applyPromotionPayment` **без сервера**. Противоречит решению «единственный источник `GET /users/me/balance`».
- **Потребители `useWallet`:** `Profile.connected.tsx`, `MyWallet.connected.tsx`, `PaymentMethodModal.connected.tsx`, `useAdvertisementActions.ts` (пороги промо/«успех» оплаты от локального баланса).
- **Impact:** перестроить `WalletProvider` (или ввести слой синхронизации): начальные и отображаемые балансы/бонусы из **GET `/users/me/balance`**; локальные optimistic-апдейты после top-up/promotion либо убрать, либо согласовать с refetch/инвалидацией (step 3–4).

### Экраны ветки профиля — текущее состояние → ожидаемые эндпоинты

| Область | Файлы (ключевые) | Сейчас | Users-service (логический путь клиента) |
|--------|-------------------|--------|----------------------------------------|
| Профиль | `screens/Profile/Profile.connected.tsx`, `Profile.screen.tsx`, `constants/profileMenu` | Имя/рейтинг/отзывы из **`PROFILE_HEADER_DEFAULTS`**; финансы из `useWallet` | `GET /users/me` (профиль, рейтинги), **`GET /users/me/balance`** (баланс/бонусы для строк) |
| Настройки меню | `screens/Settings/Settings.connected.tsx` | Только навигация + модалка удаления без API | Удаление — см. `DeleteAccount` |
| Контакты | `screens/EditContacts/EditContacts.connected.tsx` | Локальный `useState`, TODO save | `GET /users/me` + **`PUT /users/me`** (`UpdateUserDto` — см. риск ниже) |
| Email | `screens/EditEmail/EditEmail.connected.tsx` | Локальный state + StatusModal | `PUT /users/me` + продуктовый flow подтверждения почты (если отдельный процесс на бэке — уточнить в step 3) |
| Реквизиты | `screens/RequisitesSettings/RequisitesSettings.connected.tsx` | Локальный state, save → StatusModal | **`GET/POST /users/requisites`**; маппинг полей UI ↔ `UpsertUserRequisitesDto` (**`egghul` в UI → `ogrn` в API**, индекс → `postalCode`, город/область → `region`) |
| Уведомления (email/sms/inApp) | `screens/NotificationsSettings/NotificationsSettings.connected.tsx` | Хардкод **`initialItems`**, без Lingui в данных | В `UserMeFullResponseDto` есть **`NotificationSettings`** (`email`/`sms`/`inApp`); **не путать** с гранулярными toggles экрана → решение на step 3 (два слоя или срез scope) |
| Удаление аккаунта | `screens/Settings/Settings.connected.tsx`, `screens/DeleteAccount/DeleteAccount.connected.tsx` | Модалки, **нет вызова API** | Кандидаты: **`DELETE /users/{id}`** (нужен `id` из `GET /me`) или контракт **`DELETE /users`** + body (в Swagger `DeleteByPhoneDto` пустой — **блокер контракта**) |
| MyWallet | `screens/MyWallet/MyWallet.connected.tsx` | `useWallet` + browser top-up flow | Отображение баланса/бонусов из **`GET /users/me/balance`**; операции пополнения — вне users-service или доп. эндпоинты (step 3) |
| Advertisement | `screens/advertisement-screen/hooks/useAdvertisementActions.ts` | `walletBalance` для порогов промо | Тот же источник баланса, что и профиль |
| HowToOrder / Reviews / Payments | соответствующие `screens/*` | **Нет** `useWallet` в скане | Подключение users-service **только если** появится отображение данных «me» или баланса (иначе вне данных-интеграции) |

### OpenAPI / контракт — риски для step 3

- **`UpdateUserDto` и `UpdateSettingsDto`** в опубликованном swagger — **пустые объекты** (`properties` нет). Без актуальной схемы нельзя безопасно типизировать PATCH профиля; нужны: реальный ответ бэка, обновление Swagger или ручное описание полей.
- **`GET /users/me/balance`:** тело ответа в скачанном фрагменте не раскрыто (`responses.200` пустой). Типы и маппинг в `walletBalance` / `bonusBalance` — на **`/step3_data`** (возможно через пробный вызов или доп. доку).
- **`UserMeFullResponseDto`** богатый (избранное, истории, `meta`); мобилка может потребовать только подмножество — избежать раздувания первого PR.

### Тесты и фикстуры

- `Profile.connected.test.tsx` — моки `WalletProvider`; обновить под новый источник баланса или query provider.
- `RequisitesSettings.connected.test.tsx`, `EditContacts.connected.test.tsx`, `Settings.connected.test.tsx`, `DeleteAccount.connected.test.tsx`, `MyWallet.connected.test.tsx` — расширить при появлении API.

---

## Data Contracts & Types (`/step3_data`)

### 1) Транспорт и префиксы URL

| Клиент | Значение |
|--------|----------|
| Axios `baseURL` | `${EXPO_PUBLIC_SATIB_SERVER_API_URL}/serverApi` (уже так) |
| Префикс методов users-service | **`/users`** (не `/serverApi/users`) |

Примеры: `GET /users/me`, `GET /users/me/balance`, `PUT /users/me`, `PUT /users/me/settings`, `GET|POST /users/requisites`, `DELETE /users/{id}`.

### 2) DTO: «me» (источник — `UserMeFullResponseDto` в Swagger)

В TypeScript завести **`users.types.ts`**, отражающий схему (можно **подмножество** полей для импорта в VM, расширять по мере UI):

- Идентичность и профиль: `id`, `phone`, `email`, `name`, `surname`, `patronymic`, `lang`, `role`, `type`, `country`, `street`, `city`, `state`, `zip`.
- Статусы: `isDeleted`, `isBlocked`, `isActive`, `createdAt`, `updatedAt`, `lastActiveAt`.
- Репутация (уже есть в DTO): `totalReviews`, `averageRating`, `ratingSum`, `responseRate`, … — для шапки профиля вместо `PROFILE_HEADER_DEFAULTS`.
- Вложенные: `avatars[]`, `NotificationSettings` (`email`, `sms`, `inApp`), `Requisites` (nullable), массивы `Favorite`, `AdViewHistory`, `ActivityHistory`, `WebPushSubscription`, объект `meta.counts` / `meta.limits`.

**Кэш / инвалидация (React Query):**

- Ключ **`['users','me']`** — результат `GET /users/me`.
- После **`PUT /users/me`**, **`PUT /users/me/settings`**, **`POST /users/requisites`** — `invalidateQueries({ queryKey: ['users','me'] })` (+ при необходимости отдельный ключ реквизитов).

### 3) DTO: баланс — `GET /users/me/balance`

Query (из Swagger): `select?`: `all` | `bonuses` | `balance` | `transactions`; плюс курсорная пагинация (`cursor`, `limit`, `direction`, `types`, `order`) для транзакций.

**Проблема:** в опубликованном OpenAPI **нет** `content` для ответа `200`, поэтому ниже — **промежуточный контракт клиента** (обязательна **верификация живым ответом** или обновление Swagger):

```ts
/** ВЕРИФИЦИРОВАТЬ по реальному JSON */
export type UserMeBalanceSelect = 'all' | 'bonuses' | 'balance' | 'transactions';

export type UserBalanceTransactionDto = {
  id: string;
  createdAt: string;
  type?: 'PENDING' | 'SUCCESS' | 'FAILED' | 'CANCELLED' | 'REFUNDED' | (string & {});
  amount?: string;
  // …уточнить поля
};

export type UserMeBalanceResponseDto = {
  /** Денежный баланс кошелька — уточнить имя поля (balance / walletBalance / …) и тип (string decimal vs number) */
  balance?: string | number;
  /** Бонусы — уточнить имя (bonus / bonusBalance / bonuses) */
  bonus?: string | number;
  transactions?: UserBalanceTransactionDto[];
  nextCursor?: string | null;
};
```

**Маппинг в UI (`WalletContext` / профиль):**

- Ввести чистую функцию **`mapBalanceDtoToWalletDisplay(dto): UserMeBalanceResponseDto → { walletBalance: number; bonusBalance: number }`** с парсингом decimal-string → integer minor units **или** number — **решить после примера API** (согласовать с отображением «сум» в `Profile` / `MyWallet`).

**React Query:**

- Ключ **`['users','me','balance', { select, cursor?, … }]`** (сериализовать только используемые params).
- Для строки профиля достаточно **`select: 'balance'`** или **`all`** (если один round-trip дешевле).
- **Единственный источник правды для отображаемых сумм:** компоненты читают **только** это query (или проки-through `WalletContext`, см. ниже).

**После top-up / промо в браузере:** событие успеха (`useExternalBrowserFlow` / аналог) → **`invalidateQueries(['users','me','balance'])`** (и при смене aggregate — `['users','me']`).

### 4) `WalletContext` и слои состояния

| Состояние | Источник |
|-----------|----------|
| `walletBalance`, `bonusBalance` (отображение) | **Только** данные из **`GET /users/me/balance`** (React Query + опционально sync в context). |
| `topUpAmount`, `selectedMethodId`, `estimatedTopUpBonus` | Локальный UI-state (как сейчас), без претензии на сервер. |
| `applyTopUpPayment` | После подтверждения оплаты **не** прибавлять локально баланс «вручную» как источник истины; **invalidate** balance query (краткий optimistic — см. § Edge Cases). |
| `applyPromotionPayment` | Аналогично: списание отражается после refetch или согласованного ответа промо-API + invalidate balance. |

**Рекомендуемая форма:** `WalletProvider` внутри вызывает **`useUserMeBalanceQuery()`** (или получает initial data через `queryClient.ensureQueryData` в эффекте — избегать дублирования подписок: один provider = один query). `useWallet()` возвращает server-driven балансы + прежние локальные поля/экшены.

### 5) Обновление профиля — `PUT /users/me`

Swagger: **`UpdateUserDto` пустой** — **блокер типобезопасности**.

**Промежуточный клиентский пакет (согласовать с бэкендом):** перечень полей, которые реально шлёт мобилка из `EditContacts` / `EditEmail`:

```ts
/** Черновик до публикации полной схемы UpdateUserDto */
export type UpdateUserPayload = Partial<{
  name: string;
  surname: string;
  patronymic: string | null;
  email: string | null;
  country: string | null;
  street: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  lang: 'uz' | 'ru' | 'en';
}>;
```

Маппинг **EditContacts** (UI → payload): `name` → `name`; «местоположение» → разнести по **`city` / `state` / `country`** по правилу продукта; телефон **read-only** в UI, если совпадает с `phone` из `GET /me` (смена номера — отдельный flow, вне scope если нет API).

### 6) Настройки — `PUT /users/me/settings`

`UpdateSettingsDto` в Swagger пустой. Два направления:

- **Минимум:** если бэкенд принимает только **`NotificationSettings`**-подобный объект — типизировать **`{ email?: boolean; sms?: boolean; inApp?: boolean }`** после подтверждения.
- **Гранулярный экран** `NotificationsSettings` (множество категорий): либо ждёт **notification-service** и отдельный DTO, либо расширение `UpdateSettingsDto` — **не кодировать фейковую стыковку** без контракта.

### 7) Реквизиты — `GET` / `POST /users/requisites`

Использовать **`UpsertUserRequisitesDto`** / **`UserRequisitesResponseDto`** из Swagger как канон.

**Маппинг полей UI → API:**

| UI (`RequisitesSettings`) | API |
|---------------------------|-----|
| `companyName` | `companyName` |
| `legalAddress` | `legalAddress` |
| `index` | `postalCode` |
| город/область (single field) | `region` |
| `egghul` | `ogrn` |
| `vatPayerChecked` | `vatPayer` |
| `inn` | `inn` |
| `contactPerson` | `contactPerson` |
| phone display | `phone` |
| `email` | `email` |

Ключи React Query: **`['users','requisites']`**; после POST — invalidate `['users','me']` и `['users','requisites']`.

**Ошибка 403** («Only business users»): View получает **`errorKey`** / сообщение из Connected, без raw stack.

### 8) Удаление аккаунта

Предпочтительно: **`DELETE /users/{id}`** с `id` из **`GET /users/me`**.  
Альтернатива **`DELETE /users`** + body: тип тела **не описан** в Swagger — получить спеку или отказаться до прояснения.

После успеха: **глобальный signOut** + очистка кэша queries `['users', ...]`.

### 9) Производительность и объём данных

- **`GET /users/me`** может возвращать большие массивы (избранное, истории). Для первой интеграции профиля: либо договориться с бэкендом о **`?fields=`** / lite-endpoint, либо принять полный ответ и **не прокидывать** тяжёлые массивы в zustand/context — только слайсы, нужные экранам.
- **Параллельно** на заходе в профиль: `GET /me` + `GET /me/balance?select=balance` через `useQueries` или один экранный hook — **бюджет:** не более 2 критичных запросов до first paint; показывать skeleton.

### 10) Storage / персистентность

- Токены — как сейчас (SecureStore / cookie); **не** кэшировать PII реквизитов в AsyncStorage на первом этапе.
- Кэш **React Query** — единственный долгоживущий кэш для `me`/`balance` в рамках сессии приложения.

---

## Edge Cases & Acceptance Criteria (`/step4_edge`)

### Сеть и HTTP

| Сценарий | Ожидаемое поведение |
|----------|---------------------|
| **Нет сети / таймаут** на `GET /users/me` или `/balance` | Понятный empty/error в Connected → View; skeleton не зависает бесконечно; повтор по pull-to-refresh или кнопке «Повторить» где уместно. |
| **401** после истечения сессии | Существующий пайплайн axios (refresh → retry); при финальном провале — `signOut` / `auth:unauthorized`, без утечки тела ответа в UI. |
| **403** на `GET/POST /users/requisites` | Сообщение уровня «доступно для бизнес-аккаунтов» (или `errorKey` → Lingui), без stack. |
| **404** реквизитов при GET | Нормальный пустой профиль формы (первичное заполнение), не crash. |
| **400 / 422** валидация на PUT/POST | Полевые ошибки только если бэкенд отдаёт структурированные коды по полям; иначе — одно toast/строка из Connected. |
| **5xx** | Generic fallback-текст + retry; лог с `status`, без PII. |

### Гонки и UX сохранения

| Сценарий | Критерий |
|----------|----------|
| **Двойной тап «Сохранить»** (контакты, email, реквизиты) | Одна in-flight мутация: кнопка disabled или idempotent повтор; нет дублирующих POST. |
| **Уход с экрана (back) во время сохранения** | Запрос не отменяется агрессивно без нужды; по завершении — без setState на размонтированный экран (guard / abort по `AbortController` опционально). |
| **Параллельно `GET /me` и `PUT /me`** | После успеха PUT — invalidate `['users','me']`; список полей в форме не перезатирается устаревшим ответом (порядок: success → refetch → merge или закрыть экран). |

### Баланс и Wallet

| Сценарий | Критерий |
|----------|----------|
| **Balance медленнее, чем `GET /me`** | Независимые query: шапка профиля может показать имя с `me`, суммы — placeholder/skeleton до прихода balance. |
| **Ошибка только balance** | Профиль отображается; в строках баланса — «—» или короткое сообщение об ошибке, не блокировать весь экран. |
| **Optimistic после top-up / промо** | По умолчанию **без** optimistic чисел на балансе; только `invalidateQueries` + loading skeleton. Если продукт потребует optimistic — отдельный подпункт: `setQueryData` + откат при ошибке refetch. |
| **Возврат из браузера top-up** | Уже есть flow `useExternalBrowserFlow` — после успеха **обязательно** инвалидировать `['users','me','balance']`; при таймауте — не подменять серверные суммы локальными. |
| **PaymentMethodModal / промо** | Используют актуальный баланс из того же query/cache; при устаревшем кэше — refetch перед submit критичных операций (опционально, зафиксировать в реализации). |

### Удаление аккаунта

| Сценарий | Критерий |
|----------|----------|
| **`id` недоступен** (me не загрузился) | Кнопка удаления disabled или объяснение «загрузка профиля»; не вызывать DELETE с пустым id. |
| **DELETE успех** | `signOut`, очистка RQ `['users', …]`, переход на welcome/auth без зависших экранов стека. |
| **DELETE ошибка** | Модалка/тост с человекочитаемым текстом; сессия не сбрасывается. |

### Объём данных `GET /me`

| Сценарий | Критерий |
|----------|----------|
| **Большие массивы** в ответе | Не рендерить и не хранить в context целиком; парсить только нужные поля для профиля (и при росте — запрос lite/partial у бэка). |
| **Частичный JSON / неизвестные поля** | Типы с `unknown`/`Record` для расширений; парсер не падает. |

### Наблюдаемость

- События: `users.me.load.start|success|error`, `users.balance.load.*`, `users.me.update.*`, `users.requisites.*`, `users.delete.*` с полями `durationMs`, `status`, **без** email/phone/inn/огрн в payload логов.
- **Не логировать** токены, cookies, полные реквизиты.

---

### Чек-лист приёмки (тесты)

**Unit (pure):**

- `mapBalanceDtoToWalletDisplay` (после фиксации DTO): NaN, пустые строки, decimal string.
- Маппинг реквизитов UI ↔ `UpsertUserRequisitesDto` (все поля, `vatPayer`).

**RNTL / integration (Connected):**

- Profile: успешный рендер при наличии `me` + balance; ошибка balance при успешном me.
- EditContacts / Requisites: двойной save не шлёт дважды (мок HTTP).
- Delete account: при отсутствии `id` — нет вызова DELETE.
- Wallet / MyWallet: после события success top-up — вызван invalidate (мок `queryClient`).

**Ручной / Maestro (по возможности):**

- Офлайн → сообщение на профиле.
- Возврат из браузера пополнения → обновлённые суммы с сервера.

---

## Open Questions (бэкенд / продукт)

- Подтвердить **реальное тело** `GET /users/me/balance` и имена полей → уточнить `UserMeBalanceResponseDto` и `mapBalanceDtoToWalletDisplay`.
- Опубликовать в Swagger **`UpdateUserDto`**, **`UpdateSettingsDto`**, тело **`DeleteByPhoneDto`** (или зафиксировать только `DELETE /users/{id}`).
- Продукт: **`NotificationsSettings`** — три флага из `GET /me` vs гранулярный список vs **notification-service** (backlog).

---

## Architecture Decisions (кратко)

**ADR:** `memory-bank/decisions/adr-20260326-users-service-profile-stack.md` (дополняет **ADR-20260326** wallet-context по источнику отображаемых балансов).

| # | Решение | Альтернатива | Почему |
|---|---------|---------------|--------|
| AD-1 | Один HTTP-класс `usersApi` + типы `users.types.ts`, пути **`/users/...`** | Отдельный baseURL с полным `/serverApi/users` | Совпадает с `axiosClient` и `notificationApi` |
| AD-2 | Кэш **React Query** для `me` / `balance` / `requisites` | Только Context без RQ | Инвалидация, dedupe, фокус-refetch, проще тесты |
| AD-3 | Отображаемые балансы **только** из **`GET /users/me/balance`** | Локальный `useState` в Wallet | Продуктовое требование |
| AD-4 | Удаление: **`DELETE /users/{id}`** с `id` из `GET /me` | `DELETE /users` + body | Body в Swagger пустой |
| AD-5 | `NotificationsSettings` гранулярный список **не** вешать на `PUT /me/settings` без контракта | Фейковая стыковка | Избежать скрытых 400 и рассинхрона |

---

## Execution Plan (Microtasks)

*Разбито по фазам; каждая задача: scope **mobile**, зависимости явные, DoD — проверяемо.*

### Phase 0 — навигация и блокеры контракта

| ID | Задача | Depends | DoD |
|----|--------|---------|-----|
| **M0.1** | Исправить `AppNavigator` `SettingsStack`: все экраны — **`ProfileStack.Screen`** | — | Нет `Stack.Screen` внутри `ProfileStack.Navigator`; переходы по ветке профиля без регрессий |
| **M0.2** | **Верифицировать** живым вызовом или актом бэка тела **`GET /users/me/balance`** и при необходимости **`UpdateUserDto`** | — | `users.types.ts` отражает реальные поля; задокументировать отличие от старого swagger в комментарии |

### Phase 1 — API слой (users-service)

| ID | Задача | Depends | DoD |
|----|--------|---------|-----|
| **M1.1** | `satib/api/users/users.types.ts` — DTO по OpenAPI + уточнения из M0.2 | M0.2 | Нет произвольного `any` на публичных контрактах |
| **M1.2** | `satib/api/users/usersApi.ts` — `getMe`, `updateMe`, `getMyBalance`, `getRequisites`, `upsertRequisites`, `deleteMe` (или `deleteUser`) | M1.1 | Логи с redaction; все методы через `createAuthenticatedAxiosClient` |
| **M1.3** | `satib/api/users/index.ts` — re-exports | M1.2 | Импорт из `@/api/users` |

### Phase 2 — React Query + чистые мапперы

| ID | Задача | Depends | DoD |
|----|--------|---------|-----|
| **M2.1** | `mapBalanceDtoToWalletDisplay` (+ unit-тесты edge: NaN, пустая строка) | M1.1 | Функция без React; Jest green |
| **M2.2** | `mapRequisitesVm` / `toUpsertRequisitesPayload` (UI ↔ DTO) + unit-тесты | M1.1 | Покрыт `egghul`→`ogrn`, `index`→`postalCode` |
| **M2.3** | Hooks: `useUserMeQuery`, `useUserMeBalanceQuery`, `useUserRequisitesQuery`, мутации `useUpdateMeMutation`, `useUpsertRequisitesMutation`, `useDeleteAccountMutation` | M1.2, M2.1 | Стабильные `queryKey`; после мутаций — `invalidate` по § Data Contracts |

### Phase 3 — WalletContext

| ID | Задача | Depends | DoD |
|----|--------|---------|-----|
| **M3.1** | Рефактор **`WalletProvider`**: `walletBalance`/`bonusBalance` из **`useUserMeBalanceQuery`** (или синхронизация из RQ в provider без второго запроса) | M2.3 | Профиль/MyWallet/модалка видят серверные суммы |
| **M3.2** | Убрать накопление баланса только локально в `applyTopUpPayment` / `applyPromotionPayment`; после успеха — **`invalidateQueries(['users','me','balance'])`** | M3.1 | Нет расхождения «локально +100500» без refetch |
| **M3.3** | Подключить invalidate в **`useExternalBrowserFlow`** success path (`MyWallet`) | M3.1 | После top-up — refetch balance |

### Phase 4 — Экраны (Connected)

| ID | Задача | Depends | DoD |
|----|--------|---------|-----|
| **M4.1** | **`Profile.connected`**: имя/рейтинг/отзывы из `useUserMeQuery`; финансы из balance query; loading/error по § Edge | M2.3 | Убраны `PROFILE_HEADER_DEFAULTS` как единственный источник |
| **M4.2** | **`EditContacts.connected`**: prefill из `me`, save → `updateMe`, in-flight guard | M2.3 | Двойной тап не дублирует PUT |
| **M4.3** | **`EditEmail.connected`**: prefill + `updateMe`; UX подтверждения почты без нарушения NFR | M2.3 | — |
| **M4.4** | **`RequisitesSettings.connected`**: GET/POST requisites, 403/404 UX, маппинг полей | M2.2, M2.3 | Соответствие § Edge |
| **M4.5** | **`DeleteAccount` + Settings модалка**: вызов DELETE с `id` из me; guard без id; success → signOut + clear RQ | M2.3 | Соответствие § Edge |
| **M4.6** | **`NotificationsSettings`**: минимум — зафиксировать **explicit** scope (только mock / только `NotificationSettings` из me / отложено) в коде + коммент RFC; без ложного PUT | — | Нет немых 400 от бэка |

### Phase 5 — Регрессия потребителей баланса

| ID | Задача | Depends | DoD |
|----|--------|---------|-----|
| **M5.1** | **`useAdvertisementActions`**: пороги промо от актуального баланса (RQ/Wallet) | M3.1 | Логика цен не сломана |
| **M5.2** | **`PaymentMethodModal.connected`**: суммы бонусов/кошелька с сервера | M3.1 | Cosmos/тесты не красные |

### Phase 6 — Качество

| ID | Задача | Depends | DoD |
|----|--------|---------|-----|
| **M6.1** | Обновить **`Profile.connected.test.tsx`**, таргетные тесты Settings/EditContacts/Requisites/DeleteAccount/MyWallet | M4.*, M5.* | `pnpm test` по затронутым путям green |
| **M6.2** | `ReadLints` / type-check по изменённым файлам | M6.1 | Без новых ошибок в scope |

---

## Definition of Done (эпик)

- Реализованы микротаски **M0–M6** или явно перенесены в Backlog с тегом и ссылкой на Open Questions.
- Баланс/бонусы в UI ветки профиля и зависимых flows — **только** из **`GET /users/me/balance`** (после M3).
- Соблюдены **§ Edge Cases** (сеть, гонки, delete, логирование).
- **Тесты:** unit на мапперы + RNTL на ключевые connected-сценарии из § Чек-лист приёмки.
- Документ этот RFC — актуален; при расхождении с бэком обновить **`users.types.ts`** и Open Questions.

---

## Следующие шаги пайплайна

1. ~~**`/sync_rfc`**~~ — выполнено 2026-03-26 (индекс `rfc.md`, `tasks.md`, ADR, `decisionLog`, `progress`, `activeContext`).
2. **`/build`** — реализация по фазам M0→M6 (микротаски в `memory-bank/tasks.md`).

---

### Sync patch (`/sync_rfc` 2026-03-26)

- **`memory-bank/rfc.md`:** индекс — запись `users-service-profile-stack-2026-03-26` (уже была); синхронизация статуса эпика с canonical RFC-файлом.
- **`memory-bank/tasks.md`:** в активную задачу перенесены чеклисты **M0.1–M6.2** из § Execution Plan.
- **ADR:** `memory-bank/decisions/adr-20260326-users-service-profile-stack.md` — фиксация AD-1…AD-5 и поправка к **ADR-20260326** (wallet): отображаемые балансы с `GET /users/me/balance`.
- **`memory-bank/decisionLog.md`**, **`memory-bank/progress.md`**, **`memory-bank/activeContext.md`:** запись о sync.

**R&D:** не создан отдельный файл — решения покрыты RFC + ADR; при углублённом споре по `NotificationSettings` возможен последующий `rnd-*`.

---

*Конец RFC implementation-ready.*
