# Backend handoff: FCM / APNs payload → mobile inbox (notifications)

**Task:** `notifications-global-state-push-ux-2026-04-03` (Phase **C1**)  
**Клиент:** нормализация в `satib/core/notifications/expoPushNormalize.ts` (allowlist полей в payload), staging в MMKV (`pushNotificationStaging`).  
**Статус:** согласовать с backend / push-шлюзом обязательные ключи в **`data`**.

---

## 1. Цель

Чтобы на **iOS (APNs)** и **Android (FCM)** приходил предсказуемый набор полей в **`data`** (или эквивалент Expo `content.data`), достаточный для:

- дедупликации и стадирования в очереди (`notificationId` / `id` / `eventId`);
- классификации типа (`type` / `kind` → в т.ч. `notification` для инбокса);
- опционально времени (`createdAt` / `created_at`).

**Не передавать** в `data`: токены, пароли, полный текст PII; превью на клиенте после `isSignedIn` — из локального пуша и/или feed.

---

## 2. Рекомендуемая таблица полей (`data`)

| Поле | Обязательность | Назначение |
|------|----------------|------------|
| `type` или `kind` | Рекомендуется | Логический тип; для инбокса ожидается значение вроде **`notification`** (см. `resolveLogicalType` в коде; дефолт клиента — `notification`). |
| `notificationId` или `id` или `eventId` | **Обязательно для инбокса** | Стабильный id сущности уведомления для дедупа и `POST /notification/{id}/read`. |
| `createdAt` или `created_at` | Опционально | Сортировка/диагностика. |
| `chatId` / `chat_id` | Условно | Для **`chat_message`**; иначе клиент использует sentinel non-chat id. |

Дополнительные ключи, которые клиент **пропускает в безопасный payload** (без произвольного дампа): см. `PAYLOAD_ALLOW` в `expoPushNormalize.ts` (`messageId`, `sourceType`, …).

---

## 3. Опционально: GET по id

Если в пуш/MMKV не хватает текста для превью, возможен **`GET /notification/{id}`** (или эквивалент в notification-service). На 2026-04-03 клиент **не обязан** для MVP модалки: превью из **feed RQ** + локальная очередь.

---

## 4. Ссылки

- RFC: `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md` (Data Contracts, Edge).  
- ADR моста: `memory-bank/decisions/adr-20260403-notifications-expo-push-bridge.md`.
